<script setup lang="ts">
const { t } = useI18n()
const { data, error, refresh } = await useHome()

// app.vue's titleTemplate appends the site name, so the title here omits it.
useSeoMeta({
  title: () => t('home.seo.title'),
  description: () => t('home.seo.description'),
  ogTitle: () => `${t('home.seo.title')} · ${t('site.name')}`,
  ogDescription: () => t('home.seo.description')
})
</script>

<template>
  <div v-if="data">
    <HomeHero :hero="data.hero" />
    <HomeIntro :intro="data.intro" />
    <HomeExplore :domains="data.domains" />
    <HomeTimeline :events="data.events" />
    <HomeBand :band="data.band" />
    <HomePeople :people="data.people" />
    <HomePopulation :population="data.population" />
    <HomeCulture :culture="data.culture" />
    <HomeAbout />
  </div>

  <div v-else-if="error" class="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8" role="alert">
    <h1 class="font-serif text-3xl font-semibold text-balance text-foreground sm:text-4xl">
      {{ t('home.status.errorTitle') }}
    </h1>
    <p class="mt-4 text-lg text-muted">
      {{ t('home.status.errorBody') }}
    </p>
    <div class="mt-8">
      <UiButton variant="secondary" @click="refresh()">
        {{ t('home.status.retry') }}
      </UiButton>
    </div>
  </div>

  <p v-else class="mx-auto max-w-7xl px-4 py-24 text-muted sm:px-6 lg:px-8" role="status">
    {{ t('home.status.loading') }}
  </p>
</template>
