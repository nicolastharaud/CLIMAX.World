const mq = window.matchMedia('(prefers-color-scheme: dark)')
const settings = import.meta.glob<{ mode?: unknown }>('./retool-color-mode.json', { eager: true, import: 'default' })
const lockSetting = settings['./retool-color-mode.json']?.mode
const lockedMode = lockSetting === 'light' || lockSetting === 'dark' ? lockSetting : null
// Read once and carried across hot updates, because the router strips these params from the URL.
const expectedParentOrigin: string =
  import.meta.hot?.data.expectedParentOrigin ??
  new URLSearchParams(window.location.search).get('retool-parent-origin') ??
  window.location.origin
// The editor's preview mode, kept while locked so unlocking goes back to it.
let editorMode: 'light' | 'dark' | 'system' = import.meta.hot?.data.editorMode ?? 'system'

if (!import.meta.env['VITE_PUBLISHED_MODE'] && import.meta.hot?.data.editorMode === undefined) {
  const urlTheme = new URLSearchParams(window.location.search).get('retool-theme')
  if (urlTheme === 'light' || urlTheme === 'dark') editorMode = urlTheme
}

const applyDarkMode = () => {
  const mode = lockedMode ?? editorMode
  const isDark = mode === 'dark' || (mode === 'system' && mq.matches)
  document.documentElement.classList.toggle('dark', isDark)
}
applyDarkMode()
mq.addEventListener('change', applyDarkMode)

const onMessage = (event: MessageEvent) => {
  if (event.source !== window.parent || event.origin !== expectedParentOrigin) return
  const data = event?.data
  if (!data || data.type !== 'retool-theme-change') return
  const next = data.theme
  if (next === 'light' || next === 'dark' || next === 'system') {
    editorMode = next
    applyDarkMode()
  }
}
if (!import.meta.env['VITE_PUBLISHED_MODE']) {
  window.addEventListener('message', onMessage)
}

// Accept lock changes here. Otherwise the update reaches index.tsx, which re-runs and calls createRoot twice.
if (import.meta.hot) {
  import.meta.hot.dispose((data) => {
    data.editorMode = editorMode
    data.expectedParentOrigin = expectedParentOrigin
    mq.removeEventListener('change', applyDarkMode)
    window.removeEventListener('message', onMessage)
  })
  import.meta.hot.accept()
}