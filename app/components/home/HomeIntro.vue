<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ intro: HomeData['intro'] }>()

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-intro-title" class="border-y border-border bg-surface">
    <div class="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2 md:items-center lg:gap-16 lg:px-8">
      <div class="min-w-0">
        <p class="mb-3 text-sm font-semibold tracking-wider text-accent uppercase">
          {{ t('home.intro.eyebrow') }}
        </p>
        <h2
          id="home-intro-title"
          class="font-serif text-3xl leading-tight font-semibold text-balance text-foreground sm:text-4xl"
        >
          {{ t('home.intro.title') }}
        </h2>
        <p class="mt-8 max-w-prose border-s-2 border-accent ps-6 font-serif text-xl leading-relaxed text-pretty break-words text-foreground sm:text-2xl">
          {{ intro.body }}
        </p>
        <div class="mt-8 ps-6">
          <UiButton to="/history" variant="ghost" trailing-icon="lucide:arrow-right" class="-ms-5">
            {{ t('home.intro.cta') }}
          </UiButton>
        </div>
      </div>

      <!-- Textile source is 1400px wide: capped at the column width, never full-bleed. -->
      <UiFigure
        :image="intro.image"
        sizes="sm:100vw md:50vw lg:600px"
        img-class="rounded-lg border border-border"
      />
    </div>
  </section>
</template>
