import type { NavKey } from '~/types/content'

export interface NavItem {
  key: NavKey
  to: string
}

/** Primary content domains, in navigation order. Labels live at `nav.<key>`. */
export const navItems: NavItem[] = [
  { key: 'history', to: '/history' },
  { key: 'timeline', to: '/timeline' },
  { key: 'culture', to: '/culture' },
  { key: 'people', to: '/people' },
  { key: 'clans', to: '/clans' },
  { key: 'population', to: '/population' },
  { key: 'places', to: '/places' },
  { key: 'gallery', to: '/gallery' },
  { key: 'about', to: '/about' }
]
