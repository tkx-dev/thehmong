// DUMMY DATA: placeholder content standing in for the API response.
// Replace with real, sourced content from the API; never ship this as fact.
import type { HomeData } from '~/types/content'

const SOURCE = 'Placeholder source — replace with verified data'

export const homeMock = (): HomeData => ({
  hero: {
    title: 'Placeholder hero title',
    subtitle: 'Placeholder subtitle introducing the Hmong people, their history and culture.'
  },
  intro: {
    body: 'Placeholder introduction. This text is dummy content that will be replaced by respectful, sourced material from the API.'
  },
  domains: [
    { key: 'history', to: '/history', icon: 'lucide:scroll-text', count: 12 },
    { key: 'timeline', to: '/timeline', icon: 'lucide:git-commit-horizontal', count: 24 },
    { key: 'culture', to: '/culture', icon: 'lucide:landmark', count: 18 },
    { key: 'people', to: '/people', icon: 'lucide:users', count: 30 },
    { key: 'clans', to: '/clans', icon: 'lucide:network', count: 18 },
    { key: 'population', to: '/population', icon: 'lucide:chart-column', count: 6 },
    { key: 'places', to: '/places', icon: 'lucide:map-pin', count: 15 }
  ],
  events: [
    { slug: 'placeholder-event-a', title: 'Placeholder Event A', dateLabel: 'Placeholder era', year: 1000, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' },
    { slug: 'placeholder-event-b', title: 'Placeholder Event B', dateLabel: 'Placeholder era', year: 1500, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' },
    { slug: 'placeholder-event-c', title: 'Placeholder Event C', dateLabel: 'Placeholder era', year: 1800, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' },
    { slug: 'placeholder-event-d', title: 'Placeholder Event D', dateLabel: 'Placeholder era', year: 1975, category: 'Placeholder', summary: 'Dummy summary for a timeline event.' }
  ],
  people: [
    { slug: 'placeholder-person-a', name: 'Placeholder Person A', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' },
    { slug: 'placeholder-person-b', name: 'Placeholder Person B', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' },
    { slug: 'placeholder-person-c', name: 'Placeholder Person C', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' },
    { slug: 'placeholder-person-d', name: 'Placeholder Person D', field: 'Placeholder field', lifespan: '0000–0000', summary: 'Dummy profile summary.' }
  ],
  population: {
    globalEstimate: 4000000,
    year: 2020,
    source: SOURCE,
    figures: [
      { country: 'China', countryCode: 'CN', estimate: 3000000, year: 2020, source: SOURCE },
      { country: 'Laos', countryCode: 'LA', estimate: 600000, year: 2020, source: SOURCE },
      { country: 'Vietnam', countryCode: 'VN', estimate: 1000000, year: 2020, source: SOURCE },
      { country: 'United States', countryCode: 'US', estimate: 300000, year: 2020, source: SOURCE },
      { country: 'Thailand', countryCode: 'TH', estimate: 200000, year: 2020, source: SOURCE },
      { country: 'France', countryCode: 'FR', estimate: 20000, year: 2020, source: SOURCE }
    ]
  },
  culture: [
    { slug: 'placeholder-topic-a', category: 'Placeholder', title: 'Placeholder Topic A', summary: 'Dummy summary for a culture topic.', icon: 'lucide:shirt' },
    { slug: 'placeholder-topic-b', category: 'Placeholder', title: 'Placeholder Topic B', summary: 'Dummy summary for a culture topic.', icon: 'lucide:music' },
    { slug: 'placeholder-topic-c', category: 'Placeholder', title: 'Placeholder Topic C', summary: 'Dummy summary for a culture topic.', icon: 'lucide:utensils' },
    { slug: 'placeholder-topic-d', category: 'Placeholder', title: 'Placeholder Topic D', summary: 'Dummy summary for a culture topic.', icon: 'lucide:book-open' }
  ]
})
