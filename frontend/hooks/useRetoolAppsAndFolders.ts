import { useCallback, useState } from 'react'
import { isIframeHosted } from './iframeHostedMode'
import { requestFromParent } from './postMessageRpc'
import { getXsrfToken, XSRF_HEADER_NAME } from './xsrfUtils'

export type RetoolApp = {
  id: string
  name: string
  description: string | null
  shortlink: string | null
  folderId: number | null
  protected: boolean
  isMobilePage: boolean
  isModule: boolean
  synced: boolean
  updatedAt: string
  createdAt: string
  accessLevel: string
}

export type RetoolFolder = {
  id: number
  name: string
  folderType: string
  isSystemFolder: boolean
  parentFolderId: number | null
  updatedAt: string
  createdAt: string
  accessLevel: string
}

export type RetoolAppsAndFolders = { apps: RetoolApp[]; folders: RetoolFolder[] }
const IFRAME_HOSTED = isIframeHosted()
const PUBLISHED = import.meta.env['VITE_PUBLISHED_MODE'] === 'true'

async function fetchAppsAndFolders(): Promise<RetoolAppsAndFolders> {
  if (IFRAME_HOSTED) {
    const reply = await requestFromParent<{ ok: boolean; data: RetoolAppsAndFolders }>('RR_APPS_AND_FOLDERS_REQUEST', {})
    return reply.data
  }
  const url = PUBLISHED ? '/_/api/apps-and-folders' : `${import.meta.env['BASE_URL']}retool-api/apps-and-folders`
  const response = await fetch(url, PUBLISHED ? { headers: { [XSRF_HEADER_NAME]: getXsrfToken() } } : {})
  if (!response.ok) throw new Error('Failed to load apps and folders (HTTP ' + response.status + ')')
  return response.json()
}

/** Doesn't fetch on mount, so call load(). On failure, load() resolves undefined and sets error instead of throwing. */
export function useRetoolAppsAndFolders(): {
  data: RetoolAppsAndFolders | undefined
  loading: boolean
  error: Error | null
  load: () => Promise<RetoolAppsAndFolders | undefined>
} {
  const [data, setData] = useState<RetoolAppsAndFolders>()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await fetchAppsAndFolders()
      setData(result)
      return result
    } catch (cause) {
      const err = cause instanceof Error ? cause : new Error(String(cause))
      setError(err)
      return undefined
    } finally {
      setLoading(false)
    }
  }, [])
  return { data, loading, error, load }
}