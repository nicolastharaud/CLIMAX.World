/**
 * Per-section color identity: hero background, drifting bubble color,
 * and the matching navbar active pill.
 */
export type SectionTheme = {
  /** Hero band background (hex). */
  heroBg: string
  /** Drifting bubble color (hex). */
  heroBubble: string
  /** Navbar active pill background. */
  navBg: string
  /** Navbar active pill text color. */
  navFg: string
}

export const DEFAULT_THEME: SectionTheme = {
  heroBg: '#000080',
  heroBubble: '#00E9FF',
  navBg: '#000080',
  navFg: '#FFFFFF',
}

export const SECTION_THEMES: Record<string, SectionTheme> = {
  '/': DEFAULT_THEME,
  '/contact': {
    heroBg: '#000080',
    heroBubble: '#00E9FF',
    navBg: '#000080',
    navFg: '#FFFFFF',
  },
  '/oligocene': {
    heroBg: '#00E9FF',
    heroBubble: '#000080',
    navBg: '#00E9FF',
    navFg: '#000000',
  },
  '/nicopal': {
    heroBg: '#3A86FF',
    heroBubble: '#00E9FF',
    navBg: '#3A86FF',
    navFg: '#FFFFFF',
  },
  '/sci-com': {
    heroBg: '#FFB703',
    heroBubble: '#D25A00',
    navBg: '#FFB703',
    navFg: '#000000',
  },
  '/author': {
    heroBg: '#FB8500',
    heroBubble: '#FFDC03',
    navBg: '#FB8500',
    navFg: '#000000',
  },
}

export function themeForPath(path: string): SectionTheme {
  return SECTION_THEMES[path] ?? DEFAULT_THEME
}
