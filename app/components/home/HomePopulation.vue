<script setup lang="ts">
import type { HomeData } from '~/types/content'

const props = defineProps<{ population: HomeData['population'] }>()

const { t, locale } = useI18n()

const formatter = computed(() => new Intl.NumberFormat(locale.value))
const format = (value: number) => formatter.value.format(value)

const rows = computed(() => {
  const figures = [...props.population.figures].sort((a, b) => b.estimate - a.estimate)
  const max = Math.max(...figures.map(f => f.estimate), 1)
  return figures.map(f => ({ ...f, width: `${Math.max((f.estimate / max) * 100, 1)}%` }))
})
</script>

<template>
  <section aria-labelledby="home-population-title" class="relative isolate overflow-clip bg-surface-muted">
    <UiMotif
      name="elephant-foot"
      class="motif-drift absolute -bottom-12 -left-16 -z-10 hidden size-[22rem] text-ornament lg:block"
    />
    <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
      <UiSectionHeading
        heading-id="home-population-title"
        :eyebrow="t('home.population.eyebrow')"
        :title="t('home.population.title')"
        :description="t('home.population.description')"
      >
        <template #actions>
          <UiButton to="/population" variant="secondary" trailing-icon="lucide:arrow-right">
            {{ t('home.population.viewAll') }}
          </UiButton>
        </template>
      </UiSectionHeading>

      <div class="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-20">
        <!-- Global estimate -->
        <div v-reveal class="min-w-0 lg:col-span-4">
          <p class="text-base text-muted">
            {{ t('home.population.globalLabel') }}
          </p>
          <p class="mt-2 text-6xl font-semibold tracking-[-0.04em] break-words text-foreground tabular-nums sm:text-7xl">
            {{ format(population.globalEstimate) }}
          </p>
          <p class="mt-4 text-sm font-medium text-brand">
            {{ t('home.population.estimate') }}
          </p>
          <p class="mt-3 text-sm text-muted">
            {{ t('home.population.year', { year: population.year }) }}
          </p>
          <p class="mt-1 text-sm break-words text-muted">
            {{ t('home.population.source', { source: population.source }) }}
          </p>
        </div>

        <!-- Per-country figures: values are always shown as text; bars are decorative. -->
        <div class="min-w-0 lg:col-span-8">
          <ul :aria-label="t('home.population.listLabel')" class="flex flex-col gap-9">
            <li v-for="(row, index) in rows" :key="row.countryCode" v-reveal="index * 70">
              <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span class="text-lg font-medium text-foreground">{{ row.country }}</span>
                <span class="flex flex-wrap items-baseline gap-2">
                  <span class="text-lg font-semibold text-foreground tabular-nums">{{ format(row.estimate) }}</span>
                  <span class="text-xs text-muted">{{ t('home.population.estimate') }}</span>
                </span>
              </div>
              <div class="mt-3 h-1 w-full overflow-hidden rounded-full bg-border" aria-hidden="true">
                <div class="reveal-bar h-full rounded-full bg-brand" :style="{ width: row.width }" />
              </div>
              <p class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                <span>{{ t('home.population.year', { year: row.year }) }}</span>
                <span class="break-words">{{ t('home.population.source', { source: row.source }) }}</span>
              </p>
            </li>
          </ul>
          <p class="mt-12 flex gap-3 text-sm text-pretty text-muted">
            <Icon name="lucide:info" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {{ t('home.population.note') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
