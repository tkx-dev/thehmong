<script setup lang="ts">
import type { HistoryEraSummary } from '~/types/content'

defineProps<{ eras: HistoryEraSummary[] }>()

const { t } = useI18n()

const pad = (n: number) => String(n).padStart(2, '0')
</script>

<template>
  <ol class="border-b border-border">
    <li
      v-for="(era, index) in eras"
      :key="era.slug"
      v-reveal="index * 40"
      class="group relative grid gap-8 border-t border-border py-12 sm:py-16 md:grid-cols-12 md:items-center md:gap-12 has-[[data-era-link]:focus-visible]:ring-2 has-[[data-era-link]:focus-visible]:ring-ring has-[[data-era-link]:focus-visible]:ring-offset-4 has-[[data-era-link]:focus-visible]:ring-offset-background"
    >
      <div class="min-w-0 md:col-span-5">
        <UiFigure
          v-if="era.image"
          :image="era.image"
          ratio="3/2"
          sizes="sm:100vw md:40vw lg:480px"
          class="overflow-hidden rounded-3xl"
          img-class="transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <div
          v-else
          class="flex aspect-[3/2] items-center justify-center rounded-3xl bg-surface-muted text-muted"
          aria-hidden="true"
        >
          <Icon name="lucide:scroll-text" class="size-12" />
        </div>
      </div>

      <div class="min-w-0 md:col-span-7">
        <p class="flex flex-wrap items-baseline gap-x-3 text-sm text-muted">
          <span class="font-medium text-foreground tabular-nums">{{ t('history.chapterNumber', { n: pad(era.order) }) }}</span>
          <span aria-hidden="true">·</span>
          <span>{{ era.period }}</span>
        </p>
        <h3 class="mt-3 text-3xl leading-tight font-semibold text-balance text-foreground sm:text-4xl">
          <!-- The title link's ::after stretches over the whole row. -->
          <NuxtLinkLocale
            :to="`/history/${era.slug}`"
            data-era-link
            class="after:absolute after:inset-0 focus-visible:outline-none"
          >
            {{ era.title }}
          </NuxtLinkLocale>
        </h3>
        <p class="mt-4 max-w-prose text-lg leading-relaxed text-pretty break-words text-muted">
          {{ era.summary }}
        </p>
        <p class="mt-6 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-brand" aria-hidden="true">
          {{ t('history.readChapter') }}
          <Icon
            name="lucide:arrow-right"
            class="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-1 motion-reduce:transition-none"
          />
        </p>
      </div>
    </li>
  </ol>
</template>
