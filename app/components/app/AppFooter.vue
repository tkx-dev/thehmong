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
  <footer class="relative isolate overflow-clip bg-surface-muted">
    <UiMotif
      name="snail"
      class="absolute -right-24 -bottom-28 -z-10 hidden size-[24rem] text-ornament md:block"
    />
    <div class="mx-auto grid max-w-7xl gap-12 px-4 pt-16 pb-12 sm:px-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:px-8">
      <div class="max-w-md">
        <AppLogo />
        <p class="mt-4 text-sm leading-relaxed text-muted">
          {{ t('footer.mission') }}
        </p>
      </div>

      <nav :aria-label="t('footer.navLabel')" class="grid grid-cols-2 gap-8 sm:grid-cols-3">
        <div v-for="group in groups" :key="group.id">
          <h2 :id="`footer-${group.id}`" class="text-sm font-semibold text-foreground">
            {{ t(`footer.groups.${group.id}`) }}
          </h2>
          <ul class="mt-3" :aria-labelledby="`footer-${group.id}`">
            <li v-for="link in group.items" :key="link.to">
              <NuxtLinkLocale
                :to="link.to"
                class="inline-flex min-h-11 items-center rounded-sm text-sm text-muted transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted"
              >
                {{ link.label }}
              </NuxtLinkLocale>
            </li>
          </ul>
        </div>
      </nav>
    </div>
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <p class="border-t border-border py-6 text-xs text-muted">
        {{ t('footer.copyright', { year, name: t('site.name') }) }}
      </p>
    </div>
  </footer>
</template>
