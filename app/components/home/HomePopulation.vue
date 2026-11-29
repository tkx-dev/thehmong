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
  <section aria-labelledby="home-population-title" class="border-y border-border bg-surface">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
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

      <div class="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <!-- Global estimate -->
        <div class="min-w-0 lg:col-span-4">
          <div class="rounded-lg border border-border bg-brand-subtle p-6 sm:p-8">
            <p class="text-base font-medium text-foreground">
              {{ t('home.population.globalLabel') }}
            </p>
            <p class="mt-3 font-serif text-4xl font-semibold break-words text-foreground sm:text-5xl">
              {{ format(population.globalEstimate) }}
            </p>
            <p class="mt-4">
              <span class="inline-flex rounded-full border border-brand px-3 py-0.5 text-xs font-semibold tracking-wide text-brand uppercase">
                {{ t('home.population.estimate') }}
              </span>
            </p>
            <p class="mt-4 text-sm text-muted">
              {{ t('home.population.year', { year: population.year }) }}
            </p>
            <p class="mt-1 text-sm break-words text-muted">
              {{ t('home.population.source', { source: population.source }) }}
            </p>
          </div>
        </div>

        <!-- Per-country figures: values are always shown as text; bars are decorative. -->
        <div class="min-w-0 lg:col-span-8">
          <ul :aria-label="t('home.population.listLabel')" class="flex flex-col gap-7">
            <li v-for="row in rows" :key="row.countryCode">
              <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span class="font-serif text-lg font-semibold text-foreground">{{ row.country }}</span>
                <span class="flex flex-wrap items-center gap-2">
                  <span class="text-lg font-semibold text-foreground tabular-nums">{{ format(row.estimate) }}</span>
                  <span class="rounded-full border border-border px-2.5 py-0.5 text-xs font-semibold tracking-wide text-muted uppercase">
                    {{ t('home.population.estimate') }}
                  </span>
                </span>
              </div>
              <div class="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-surface-muted" aria-hidden="true">
                <div class="h-full rounded-full bg-brand" :style="{ width: row.width }" />
              </div>
              <p class="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                <span>{{ t('home.population.year', { year: row.year }) }}</span>
                <span class="break-words">{{ t('home.population.source', { source: row.source }) }}</span>
              </p>
            </li>
          </ul>
          <p class="mt-10 flex gap-3 text-sm text-pretty text-muted">
            <Icon name="lucide:info" class="mt-0.5 size-4 shrink-0" aria-hidden="true" />
            {{ t('home.population.note') }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
