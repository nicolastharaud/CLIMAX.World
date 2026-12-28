import { useEffect, useSyncExternalStore } from 'react'
import { isIframeHosted } from './iframeHostedMode'
import { requestFromParent } from './postMessageRpc'
import { enqueuePublishedMetric } from './publishedMetricsClient'
import { getXsrfToken, XSRF_HEADER_NAME } from './xsrfUtils'

/**
 * Read and switch the app's active resource environment.
 *
 * `environment` is fixed for the lifetime of a page load. A published app
 * without an explicit environment URL parameter uses 'production'.
 *
 * `environments` lists available destinations for rendering a picker. It starts
 * empty and populates asynchronously. Show `environment` as the current value
 * even when it is absent from the list. While the list is empty, keep the current
 * value visible, disable choosing, and show a short availability note. Published
 * discovery may be limited by the organization's plan to its default environment;
 * existing links can still run another environment.
 *
 * `setEnvironment(name)` requests an environment switch. Changing environments
 * restarts the app, discarding component state and re-running backend functions.
 * Published apps validate against discovered destinations. If discovery fails,
 * switching can proceed and resource calls can fail when the target lacks configuration.
 * Surface rejected switches to the user; do not automatically retry them. In an
 * iframe-hosted published app or editor preview, a successful switch can unload
 * the current runtime before the returned promise settles. Do not treat that
 * unsettled promise as a failure or add automatic timeout/retry UI.
 *
 * A newer published selection, including a same-environment no-op, supersedes
 * an older pending switch. Superseded published calls resolve without navigating.
 *
 * In the editor preview, `environment` reflects the sandbox's confirmed
 * environment. The toolbar defaults to the organization's default environment.
 * `environments` lists the editor's available destinations and updates when
 * availability changes. `setEnvironment` shares the toolbar's selection flow,
 * waiting for sandbox confirmation before restarting the preview.
 */
export function useEnvironment(): {
  environment: string
  environments: string[]
  setEnvironment: (environment: string) => Promise<void>
} {
  const environments = useSyncExternalStore(
    subscribeToEnvironments,
    getEnvironmentsSnapshot,
    getEnvironmentsSnapshot,
  )
  useEffect(() => {
    void loadEnvironments().catch(() => {})
  }, [])
  return {
    environment: getCurrentEnvironment(),
    environments,
    setEnvironment: (environment) => switchEnvironment(environment, getEnvironmentsSnapshot()),
  }
}

const __ENVIRONMENT_PARAM = '_environment'
const __DEFAULT_ENVIRONMENT = 'production'
const __IFRAME_HOSTED = isIframeHosted()
const __PUBLISHED = import.meta.env['VITE_PUBLISHED_MODE'] === 'true'
const __CURRENT_ENVIRONMENT =
  new URLSearchParams(window.location.search).get(__ENVIRONMENT_PARAM) || __DEFAULT_ENVIRONMENT

function recordSwitchOutcome(
  outcome: 'accepted' | 'accepted_unvalidated' | 'same_environment' | 'rejected_unknown' | 'superseded' | 'transport_error',
): void {
  enqueuePublishedMetric('increment', 'rr.published_fe.environment_switch', 1, { outcome })
}

async function fetchEnvironments(): Promise<string[]> {
  if (!__PUBLISHED) {
    if (window.parent === window) return []
    const reply = await requestFromParent<{ ok: boolean; environments: string[] }>('RR_PREVIEW_ENVIRONMENTS_REQUEST', {})
    return reply.environments
  }
  if (__IFRAME_HOSTED) {
    const reply = await requestFromParent<{ ok: boolean; environments: string[] }>('RR_ENVIRONMENTS_REQUEST', {})
    const environments = reply.environments ?? []
    if (environments.length === 0) {
      // Published organizations always have at least one environment. Unlike the cloud endpoint,
      // whose non-2xx response throws, the parent thunk represents a failed request as an empty
      // list. Treat that empty broker reply as failed discovery so both sides can retry later.
      throw new Error('Failed to fetch environments')
    }
    return environments
  }
  // Standalone cloud serving scopes this endpoint by the app session.
  const res = await fetch('/_/api/environments', {
    headers: { [XSRF_HEADER_NAME]: getXsrfToken() },
  })
  if (!res.ok) throw new Error('Failed to fetch environments')
  const data = await res.json()
  return data.environments ?? []
}

let __ENVIRONMENTS: string[] = []
let __ENVIRONMENTS_PROMISE: Promise<string[]> | null = null
let __ENVIRONMENT_SWITCH_REVISION = 0
const __ENVIRONMENT_LISTENERS = new Set<() => void>()
const __ENVIRONMENT_RETRY_DELAYS_MS = [1_000, 5_000, 15_000] as const
let __ENVIRONMENT_RETRY_INDEX = 0
let __ENVIRONMENT_RETRY_TIMER: ReturnType<typeof setTimeout> | null = null

function getEnvironmentsSnapshot(): string[] {
  return __ENVIRONMENTS
}

function subscribeToEnvironments(listener: () => void): () => void {
  __ENVIRONMENT_LISTENERS.add(listener)
  return () => __ENVIRONMENT_LISTENERS.delete(listener)
}

function publishEnvironments(environments: string[]): void {
  __ENVIRONMENTS = environments
  if (__ENVIRONMENT_RETRY_TIMER !== null) {
    clearTimeout(__ENVIRONMENT_RETRY_TIMER)
    __ENVIRONMENT_RETRY_TIMER = null
  }
  __ENVIRONMENT_RETRY_INDEX = 0
  __ENVIRONMENT_LISTENERS.forEach((listener) => listener())
}

// The editor can change eligibility while this runtime stays mounted. Listen for
// its authoritative snapshots throughout the module's lifetime, including periods
// when no picker is mounted. The initial RPC covers updates sent before startup.
if (!__PUBLISHED && window.parent !== window) {
  const parentOrigin = new URLSearchParams(window.location.search).get('retool-parent-origin') ?? window.location.origin
  window.addEventListener('message', (event: MessageEvent) => {
    if (event.source !== window.parent || event.origin !== parentOrigin) return
    const data = event.data
    if (data?.type !== 'RR_PREVIEW_ENVIRONMENTS_CHANGED' || !Array.isArray(data.environments) ||
        !data.environments.every((name: unknown) => typeof name === 'string')) return
    // Replacing the cached promise also makes an older in-flight RPC obsolete.
    __ENVIRONMENTS_PROMISE = Promise.resolve(data.environments)
    publishEnvironments(data.environments)
  })
}

function scheduleEnvironmentRetry(): void {
  if (__ENVIRONMENT_RETRY_TIMER !== null || __ENVIRONMENT_RETRY_INDEX >= __ENVIRONMENT_RETRY_DELAYS_MS.length) {
    return
  }
  const delay = __ENVIRONMENT_RETRY_DELAYS_MS[__ENVIRONMENT_RETRY_INDEX]
  __ENVIRONMENT_RETRY_INDEX += 1
  __ENVIRONMENT_RETRY_TIMER = setTimeout(() => {
    __ENVIRONMENT_RETRY_TIMER = null
    void loadEnvironments().catch(() => {})
  }, delay)
}

function loadEnvironments(): Promise<string[]> {
  if (__ENVIRONMENTS_PROMISE !== null) {
    return __ENVIRONMENTS_PROMISE
  }
  const request: Promise<string[]> = fetchEnvironments()
    .then((environments) => {
      if (__ENVIRONMENTS_PROMISE === request) {
        publishEnvironments(environments)
      }
      return __ENVIRONMENTS
    })
    .catch((error) => {
      if (__ENVIRONMENTS_PROMISE !== request) return __ENVIRONMENTS
      // Do not permanently cache a transient discovery failure. Schedule one shared, bounded
      // retry sequence so a mounted picker can recover without another consumer action.
      __ENVIRONMENTS_PROMISE = null
      scheduleEnvironmentRetry()
      throw error
    })
  __ENVIRONMENTS_PROMISE = request
  return request
}

/**
 * The app's active environment name: the `_environment` URL param,
 * falling back to 'production'.
 */
export function getCurrentEnvironment(): string {
  return __CURRENT_ENVIRONMENT
}

async function switchEnvironment(environment: string, knownEnvironments: string[]): Promise<void> {
  if (!__PUBLISHED) {
    if (window.parent === window) throw new Error('Environment switching requires an embedded editor preview.')
    await requestFromParent('RR_PREVIEW_SET_ENVIRONMENT', { environment })
    return
  }
  if (__IFRAME_HOSTED) {
    // The parent broker owns validation and the remount. This awaits only long
    // enough to surface a rejection for an unknown environment; on success the
    // parent tears down this iframe and the promise never settles.
    await requestFromParent('RR_SET_ENVIRONMENT', { environment })
    return
  }
  // Even a no-op supersedes an older selection waiting for discovery.
  const switchRevision = ++__ENVIRONMENT_SWITCH_REVISION
  if (environment === __CURRENT_ENVIRONMENT) {
    recordSwitchOutcome('same_environment')
    return
  }
  let environments: string[] | null = knownEnvironments
  if (environments.length === 0) {
    try {
      environments = await loadEnvironments()
    } catch {
      // Preserve best-effort switching after a failed request. A successful empty
      // list stays authoritative; validation errors must never enter this fallback.
      environments = null
    }
  }
  if (switchRevision !== __ENVIRONMENT_SWITCH_REVISION) {
    recordSwitchOutcome('superseded')
    return
  }
  if (environments !== null && !environments.includes(environment)) {
    recordSwitchOutcome('rejected_unknown')
    throw new Error('Unknown environment: ' + environment)
  }
  try {
    const url = new URL(window.location.href)
    url.searchParams.set(__ENVIRONMENT_PARAM, environment)
    recordSwitchOutcome(environments === null ? 'accepted_unvalidated' : 'accepted')
    window.location.href = url.toString()
  } catch (error) {
    recordSwitchOutcome('transport_error')
    throw error
  }
}