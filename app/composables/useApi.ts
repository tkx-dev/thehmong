/**
 * Single entry point for API access. Returns mock data when `apiMock` is on
 * (no network call), otherwise fetches from `apiBase` with the active locale.
 */
export function useApi<T>(path: string, mock: () => T): Promise<T> {
  // Read context-dependent values synchronously, before any await.
  const { public: { apiBase, apiMock } } = useRuntimeConfig()
  const locale = useNuxtApp().$i18n.locale.value

  if (apiMock) return Promise.resolve(mock())
  return $fetch<T>(path, { baseURL: apiBase, query: { locale } })
}
