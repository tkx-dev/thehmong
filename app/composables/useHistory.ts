import type { HistoryArticle, HistoryOverview } from '~/types/content'
import { historyArticleMock, historyOverviewMock } from '~/mocks/history'

/** The /history overview: intro and the list of eras, oldest first. */
export function useHistory() {
  return useAsyncData<HistoryOverview>('history', () =>
    useApi<HistoryOverview>('/history', historyOverviewMock)
  )
}

/** One history article by slug. Rejects with a 404 when the slug is unknown. */
export function useHistoryArticle(slug: string) {
  return useAsyncData<HistoryArticle>(`history-${slug}`, async () => {
    const article = await useApi<HistoryArticle | null>(
      `/history/${encodeURIComponent(slug)}`,
      () => historyArticleMock(slug)
    )
    if (!article) throw createError({ statusCode: 404, statusMessage: 'History article not found' })
    return article
  })
}
