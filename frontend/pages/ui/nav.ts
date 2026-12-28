export type NavLink = {
  to: string
  label: string
}

export const NAV_LINKS: NavLink[] = [
  { to: '/', label: 'Home' },
  { to: '/oligocene', label: 'Oligocene' },
  { to: '/nicopal', label: 'Nicopal' },
  { to: '/sci-com', label: 'Sci. Com.' },
  { to: '/author', label: 'Author' },
  { to: '/contact', label: 'Contact' },
]

export const SITE_NAME = 'CLIMAX World'
