import type { ArticleSection, SourceRef } from '~/types/content'

export interface NumberedSources {
  /** Citation number for each cited source id, 1-based. */
  numberOf: Record<string, number>
  /** Sources in citation order; sources listed but never cited come last. */
  ordered: Array<SourceRef & { n: number }>
}

/**
 * Numbers sources by the order they are first cited in the body, the usual
 * convention for numbered references. Cites to unknown ids are ignored.
 */
export function numberSources(sections: ArticleSection[], sources: SourceRef[]): NumberedSources {
  const byId = new Map(sources.map(s => [s.id, s]))
  const order: string[] = []

  for (const section of sections) {
    for (const paragraph of section.paragraphs) {
      for (const id of paragraph.cites ?? []) {
        if (byId.has(id) && !order.includes(id)) order.push(id)
      }
    }
  }
  for (const source of sources) {
    if (!order.includes(source.id)) order.push(source.id)
  }

  const numberOf: Record<string, number> = {}
  const ordered = order.map((id, index) => {
    numberOf[id] = index + 1
    return { ...byId.get(id)!, n: index + 1 }
  })
  return { numberOf, ordered }
}
