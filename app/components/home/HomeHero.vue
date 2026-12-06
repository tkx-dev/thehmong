<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ hero: HomeData['hero'] }>()

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-hero-title" class="relative isolate overflow-clip bg-background">
    <div class="pointer-events-none absolute inset-x-0 top-0 -z-10 hidden h-[34rem] lg:block" aria-hidden="true">
      <UiMotif name="snail" class="motif-drift absolute top-14 -left-24 size-[22rem] text-ornament xl:left-[calc(50%-46rem)]" />
      <UiMotif name="star-flower" class="motif-drift absolute top-28 -right-20 size-[19rem] text-ornament xl:right-[calc(50%-44rem)]" />
    </div>
    <!-- Content first in the DOM so the h1 and CTAs are read and focused before the photo credit. -->
    <div class="mx-auto max-w-5xl px-4 pt-16 pb-12 text-center sm:px-6 sm:pt-24 sm:pb-16 lg:px-8 lg:pt-28">
      <p class="text-base font-medium text-muted motion-safe:animate-rise sm:text-lg">
        {{ t('home.hero.eyebrow') }}
      </p>
      <h1
        id="home-hero-title"
        class="mt-4 text-4xl leading-[1.06] font-semibold text-balance break-words text-foreground motion-safe:animate-rise motion-safe:[animation-delay:80ms] sm:text-6xl lg:text-7xl"
      >
        {{ hero.title }}
      </h1>
      <p class="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted motion-safe:animate-rise motion-safe:[animation-delay:160ms] sm:text-xl">
        {{ hero.subtitle }}
      </p>
      <div class="mt-10 flex flex-col items-center justify-center gap-3 motion-safe:animate-rise motion-safe:[animation-delay:240ms] sm:flex-row sm:flex-wrap">
        <UiButton to="/history" trailing-icon="lucide:arrow-right">
          {{ t('home.hero.primaryCta') }}
        </UiButton>
        <UiButton to="/timeline" variant="secondary">
          {{ t('home.hero.secondaryCta') }}
        </UiButton>
      </div>
    </div>

    <!-- The photo eases in by scale only (no fade), so it still paints early for LCP. -->
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="relative isolate aspect-[4/5] overflow-hidden rounded-[2rem] bg-surface-muted sm:aspect-[16/9] lg:aspect-[21/9]">
        <UiFigure
          :image="hero.image"
          fill
          priority
          sizes="sm:100vw md:100vw lg:100vw xl:1280px"
          credit-position="overlay"
          img-class="motion-safe:animate-settle"
        />
      </div>
    </div>
  </section>
</template>
