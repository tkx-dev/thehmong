export type NavKey =
  | 'history'
  | 'timeline'
  | 'culture'
  | 'people'
  | 'clans'
  | 'population'
  | 'places'
  | 'gallery'
  | 'about'

export interface TimelineEvent {
  slug: string
  title: string
  dateLabel: string
  year: number
  category: string
  summary: string
}

export interface PersonSummary {
  slug: string
  name: string
  field: string
  lifespan: string
  summary: string
}

export interface PopulationFigure {
  country: string
  countryCode: string
  estimate: number
  year: number
  source: string
}

export interface CultureTopic {
  slug: string
  category: string
  title: string
  summary: string
  /** Iconify name, e.g. `lucide:scroll-text` */
  icon: string
}

export interface DomainLink {
  key: NavKey
  to: string
  /** Iconify name, e.g. `lucide:scroll-text` */
  icon: string
  count: number
}

export interface HomeData {
  hero: { title: string, subtitle: string }
  intro: { body: string }
  domains: DomainLink[]
  events: TimelineEvent[]
  people: PersonSummary[]
  population: {
    globalEstimate: number
    year: number
    source: string
    figures: PopulationFigure[]
  }
  culture: CultureTopic[]
}
