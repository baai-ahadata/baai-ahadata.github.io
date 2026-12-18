import { computed, ref, watch } from 'vue'

/**
 * Three-state theme: follow the system, or pin light / dark.
 *
 * `index.html` resolves the same choice inline before first paint, so there is
 * no flash; this module owns the live state and writes `<html data-theme>`.
 */
export type ThemeMode = 'system' | 'light' | 'dark'

const STORAGE_KEY = 'ahadata-theme'
const mode = ref<ThemeMode>('system')
const systemDark = ref(false)
const resolved = computed<'light' | 'dark'>(() =>
  mode.value === 'dark' || (mode.value === 'system' && systemDark.value) ? 'dark' : 'light',
)

let mq: MediaQueryList | null = null
let started = false

function apply() {
  if (typeof document === 'undefined') return
  const theme = resolved.value
  const root = document.documentElement
  root.dataset.theme = theme
  root.dataset.themeMode = mode.value
  root.style.colorScheme = theme
  const meta = document.querySelector('meta[name="theme-color"]')
  if (meta) {
    const home = root.dataset.page === 'home'
    const editorial = home || root.dataset.style === 'editorial'
    const light = home ? '#faf8f3' : editorial ? '#ffffff' : '#d3e8fa'
    const dark = editorial ? '#0c0d0e' : '#0b131b'
    meta.setAttribute('content', theme === 'dark' ? dark : light)
  }
}

function setMode(next: ThemeMode) {
  mode.value = next
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    /* private mode */
  }
  apply()
}

function toggle() {
  setMode(resolved.value === 'dark' ? 'light' : 'dark')
}

export function initTheme() {
  if (started) return
  started = true
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'light' || stored === 'dark' || stored === 'system') mode.value = stored
  } catch {
    /* ignore */
  }
  // `?theme=dark` is a previewable link and makes the two themes easy to review.
  const query = new URLSearchParams(location.search).get('theme')
  if (query === 'light' || query === 'dark') mode.value = query
  if (typeof window !== 'undefined' && window.matchMedia) {
    mq = window.matchMedia('(prefers-color-scheme: dark)')
    systemDark.value = mq.matches
    mq.addEventListener('change', (event) => {
      systemDark.value = event.matches
    })
  }
  watch([mode, systemDark], apply, { immediate: true })
}

export function useTheme() {
  return { mode, resolved, setMode, toggle }
}
