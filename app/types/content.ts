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

export interface ImageAsset {
  /** Public path or absolute URL. */
  src: string
  alt: string
  width: number
  height: number
  credit: string
  license: string
  /** Licence deed URL; when absent the licence name renders as plain text. */
  licenseUrl?: string
  sourceUrl: string
}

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
  image?: ImageAsset
}

export interface DomainLink {
  key: NavKey
  to: string
  /** Iconify name, e.g. `lucide:scroll-text` */
  icon: string
  count: number
  image?: ImageAsset
}

export interface HomeData {
  hero: { title: string, subtitle: string, image: ImageAsset }
  intro: { body: string, image: ImageAsset }
  band: { image: ImageAsset, quote: string, attribution?: string }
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
