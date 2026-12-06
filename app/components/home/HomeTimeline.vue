<script setup lang="ts">
import type { TimelineEvent } from '~/types/content'

defineProps<{ events: TimelineEvent[] }>()

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-timeline-title" class="bg-surface-muted">
    <div class="mx-auto grid max-w-7xl gap-14 px-4 py-24 sm:px-6 sm:py-32 lg:grid-cols-12 lg:gap-20 lg:px-8">
      <div class="lg:col-span-5">
        <div class="lg:sticky lg:top-28">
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
          <UiMotif name="waves" class="mt-20 hidden w-full max-w-sm text-ornament lg:block" :stroke-width="1.25" />
        </div>
      </div>

      <ol class="min-w-0 border-s border-border lg:col-span-7">
        <li
          v-for="(event, index) in events"
          :key="event.slug"
          v-reveal="index * 60"
          class="relative pb-12 ps-8 last:pb-0 sm:ps-10"
        >
          <span
            class="absolute -start-[4.5px] top-2.5 size-2 rounded-full bg-foreground"
            aria-hidden="true"
          />
          <p class="flex flex-wrap items-center gap-x-2 text-sm text-muted">
            <span class="font-medium text-foreground tabular-nums">{{ event.dateLabel }}</span>
            <span aria-hidden="true">·</span>
            <span><span class="sr-only">{{ t('home.timeline.category') }}: </span>{{ event.category }}</span>
          </p>
          <h3 class="mt-1 text-2xl font-semibold text-foreground">
            <NuxtLinkLocale
              :to="`/timeline/${event.slug}`"
              class="-mx-1 inline-block rounded-sm px-1 py-1.5 underline-offset-4 transition-colors duration-300 hover:text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-surface-muted motion-reduce:transition-none"
            >
              {{ event.title }}
            </NuxtLinkLocale>
          </h3>
          <p class="mt-1 max-w-prose text-base text-pretty break-words text-muted">
            {{ event.summary }}
          </p>
        </li>
      </ol>
    </div>
  </section>
</template>
