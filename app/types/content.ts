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

/** A published reference that content can cite. */
export interface SourceRef {
  id: string
  title: string
  author?: string
  publisher?: string
  /** Free text so it can hold "2015", "c. 1990" or "n.d.". */
  year?: string
  url?: string
}

/** One paragraph of article body, with the ids of the sources it cites. */
export interface ArticleParagraph {
  text: string
  cites?: string[]
}

export interface ArticleSection {
  /** Stable anchor id, unique within the article. */
  id: string
  heading: string
  paragraphs: ArticleParagraph[]
}

export interface KeyFact {
  label: string
  value: string
}

/** An era of Hmong history as it appears in the /history overview. */
export interface HistoryEraSummary {
  slug: string
  /** 1-based chapter position, oldest first. */
  order: number
  title: string
  /** Human-readable period, e.g. "1961–1975" or "Before the 18th century". */
  period: string
  summary: string
  image?: ImageAsset
}

export interface HistoryOverview {
  lead: string
  eras: HistoryEraSummary[]
}

export interface HistoryArticle extends HistoryEraSummary {
  lead: string
  /** Optional editorial note shown before the body (contested or painful topics). */
  note?: string
  facts: KeyFact[]
  sections: ArticleSection[]
  sources: SourceRef[]
  /** ISO date of the last editorial update. */
  updatedAt: string
  /** Total number of chapters, for "Chapter n of m". */
  total: number
  prev?: { slug: string, title: string }
  next?: { slug: string, title: string }
}
