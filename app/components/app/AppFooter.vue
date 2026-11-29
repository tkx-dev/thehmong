<script setup lang="ts">
import type { NavKey } from '~/types/content'

const { t } = useI18n()
const year = new Date().getFullYear()

const byKey = (keys: NavKey[]) => navItems.filter(item => keys.includes(item.key))

const groups = computed(() => [
  { id: 'explore', items: byKey(['history', 'timeline', 'culture', 'people']).map(i => ({ label: t(`nav.${i.key}`), to: i.to })) },
  { id: 'communities', items: byKey(['clans', 'population', 'places']).map(i => ({ label: t(`nav.${i.key}`), to: i.to })) },
  {
    id: 'project',
    items: [
      ...byKey(['gallery', 'about']).map(i => ({ label: t(`nav.${i.key}`), to: i.to })),
      { label: t('nav.sources'), to: '/sources' },
      { label: t('nav.search'), to: '/search' }
    ]
  }
])
</script>

<template>
  <footer class="mt-24 border-t border-border bg-surface-muted">
    <div class="textile-stripe" aria-hidden="true" />
    <div class="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:px-8">
      <div class="max-w-md">
        <AppLogo />
        <p class="mt-4 text-foreground">
          {{ t('footer.mission') }}
        </p>
      </div>

      <nav :aria-label="t('footer.navLabel')" class="grid grid-cols-2 gap-8 sm:grid-cols-3">
        <div v-for="group in groups" :key="group.id">
          <h2 :id="`footer-${group.id}`" class="font-sans text-sm font-semibold tracking-wide text-foreground uppercase">
            {{ t(`footer.groups.${group.id}`) }}
          </h2>
          <ul class="mt-3 space-y-1" :aria-labelledby="`footer-${group.id}`">
            <li v-for="link in group.items" :key="link.to">
              <NuxtLinkLocale
                :to="link.to"
                class="inline-flex min-h-11 items-center rounded-sm text-foreground underline-offset-4 hover:text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted"
              >
                {{ link.label }}
              </NuxtLinkLocale>
            </li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="border-t border-border">
      <p class="mx-auto max-w-7xl px-4 py-6 text-sm text-muted sm:px-6 lg:px-8">
        {{ t('footer.copyright', { year, name: t('site.name') }) }}
      </p>
    </div>
  </footer>
</template>
