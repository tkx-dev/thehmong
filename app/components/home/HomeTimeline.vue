<script setup lang="ts">
import type { TimelineEvent } from '~/types/content'

defineProps<{ events: TimelineEvent[] }>()

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-timeline-title" class="bg-surface-muted">
    <div class="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
      <div class="lg:col-span-4">
        <UiSectionHeading
          heading-id="home-timeline-title"
          :eyebrow="t('home.timeline.eyebrow')"
          :title="t('home.timeline.title')"
          :description="t('home.timeline.description')"
        />
        <div class="mt-8">
          <UiButton to="/timeline" variant="secondary" trailing-icon="lucide:arrow-right">
            {{ t('home.timeline.viewAll') }}
          </UiButton>
        </div>
      </div>

      <ol class="min-w-0 border-s-2 border-border lg:col-span-8">
        <li v-for="event in events" :key="event.slug" class="relative pb-10 ps-8 last:pb-0 sm:ps-10">
          <span
            class="absolute -start-[9px] top-1.5 size-4 rotate-45 border-2 border-brand bg-surface-muted"
            aria-hidden="true"
          />
          <div class="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p class="font-serif text-2xl font-semibold text-foreground">
              {{ event.dateLabel }}
            </p>
            <span class="rounded-full border border-border px-3 py-0.5 text-xs font-semibold tracking-wide text-muted uppercase">
              <span class="sr-only">{{ t('home.timeline.category') }}: </span>{{ event.category }}
            </span>
          </div>
          <h3 class="mt-1 font-serif text-xl font-semibold text-foreground">
            <NuxtLinkLocale
              :to="`/timeline/${event.slug}`"
              class="-mx-1 inline-block rounded-sm px-1 py-2 underline-offset-4 transition-colors duration-150 hover:text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted motion-reduce:transition-none"
            >
              {{ event.title }}
            </NuxtLinkLocale>
          </h3>
          <p class="max-w-prose text-base text-pretty break-words text-muted">
            {{ event.summary }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
