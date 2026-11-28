import type { HomeData } from '~/types/content'
import { homeMock } from '~/mocks/home'

export function useHome() {
  return useAsyncData<HomeData>('home', () => useApi<HomeData>('/home', homeMock))
}
