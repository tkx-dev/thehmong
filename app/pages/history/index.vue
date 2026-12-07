<script setup lang="ts">
const { t } = useI18n()
const { data, error, refresh } = await useHistory()

useSeoMeta({
  title: () => t('history.seo.title'),
  description: () => t('history.seo.description'),
  ogTitle: () => `${t('history.seo.title')} · ${t('site.name')}`,
  ogDescription: () => t('history.seo.description')
})
</script>

<template>
  <div>
    <section aria-labelledby="history-title" class="relative isolate overflow-clip">
      <UiMotif
        name="snail"
        class="motif-drift absolute top-16 -right-40 -z-10 hidden size-[26rem] text-ornament md:block xl:right-[calc(50%-47rem)]"
      />
      <div class="mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 sm:pt-32 sm:pb-20 lg:px-8">
        <p class="mb-3 text-base font-medium text-muted motion-safe:animate-rise">
          {{ t('history.eyebrow') }}
        </p>
        <h1
          id="history-title"
          class="max-w-4xl text-5xl leading-[1.06] font-semibold text-balance text-foreground motion-safe:animate-rise motion-safe:[animation-delay:80ms] sm:text-6xl"
        >
          {{ t('history.title') }}
        </h1>
        <p
          v-if="data"
          class="mt-8 max-w-3xl text-xl leading-relaxed text-pretty text-muted motion-safe:animate-rise motion-safe:[animation-delay:160ms] sm:text-2xl sm:leading-relaxed"
        >
          {{ data.lead }}
        </p>
      </div>
    </section>

    <section
      v-if="data"
      aria-labelledby="history-chapters-title"
      class="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-32 lg:px-8"
    >
      <h2 id="history-chapters-title" class="sr-only">
        {{ t('history.chaptersTitle') }}
      </h2>
      <HistoryEraList :eras="data.eras" />
    </section>

    <div v-else-if="error" class="mx-auto max-w-3xl px-4 pb-24 sm:px-6 lg:px-8" role="alert">
      <h2 class="text-3xl font-semibold text-balance text-foreground">
        {{ t('history.status.errorTitle') }}
      </h2>
      <p class="mt-4 text-lg text-muted">
        {{ t('history.status.errorBody') }}
      </p>
      <div class="mt-8">
        <UiButton variant="secondary" @click="refresh()">
          {{ t('history.status.retry') }}
        </UiButton>
      </div>
    </div>

    <p v-else class="mx-auto max-w-7xl px-4 pb-24 text-muted sm:px-6 lg:px-8" role="status">
      {{ t('history.status.loading') }}
    </p>

    <section v-if="data" aria-labelledby="history-sources-title" class="bg-surface-muted">
      <div v-reveal class="mx-auto flex max-w-7xl flex-col gap-10 px-4 py-20 sm:px-6 sm:py-24 md:flex-row md:items-end md:justify-between lg:px-8">
        <div class="max-w-2xl">
          <h2 id="history-sources-title" class="text-3xl leading-tight font-semibold text-balance text-foreground sm:text-4xl">
            {{ t('history.sourcesBand.title') }}
          </h2>
          <p class="mt-4 text-lg leading-relaxed text-pretty text-muted">
            {{ t('history.sourcesBand.body') }}
          </p>
        </div>
        <div class="flex shrink-0 flex-wrap gap-3">
          <UiButton to="/timeline" variant="secondary" trailing-icon="lucide:arrow-right">
            {{ t('history.sourcesBand.timeline') }}
          </UiButton>
          <UiButton to="/sources" variant="secondary" trailing-icon="lucide:arrow-right">
            {{ t('history.sourcesBand.sources') }}
          </UiButton>
        </div>
      </div>
    </section>
  </div>
</template>
