<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ hero: HomeData['hero'] }>()

const { t } = useI18n()
</script>

<template>
  <section
    aria-labelledby="home-hero-title"
    class="relative isolate flex min-h-[70svh] items-center overflow-hidden bg-background md:min-h-[60svh] lg:min-h-[36rem]"
  >
    <!-- Content first in the DOM so the h1 and CTAs are read and focused before the photo credit. -->
    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 pt-16 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
      <div class="min-w-0 lg:w-1/2">
        <p class="mb-5 flex items-center gap-3 text-sm font-semibold tracking-wider text-foreground uppercase">
          <span class="h-0.5 w-8 shrink-0 bg-accent" aria-hidden="true" />
          {{ t('home.hero.eyebrow') }}
        </p>
        <h1
          id="home-hero-title"
          class="font-serif text-4xl leading-tight font-semibold text-balance break-words text-foreground sm:text-5xl lg:text-6xl"
        >
          {{ hero.title }}
        </h1>
        <p class="mt-6 max-w-2xl text-lg text-pretty text-foreground sm:text-xl">
          {{ hero.subtitle }}
        </p>
        <div class="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <UiButton to="/history" trailing-icon="lucide:arrow-right">
            {{ t('home.hero.primaryCta') }}
          </UiButton>
          <UiButton to="/timeline" variant="secondary">
            {{ t('home.hero.secondaryCta') }}
          </UiButton>
        </div>
      </div>
    </div>

    <UiFigure
      :image="hero.image"
      fill
      priority
      sizes="sm:100vw md:100vw lg:100vw xl:100vw"
      credit-position="overlay"
    />

    <!--
      Token scrim. Every hero text colour is text-foreground, and the scrim keeps at
      least 75% background opacity under the text column (>= 8:1 even over pure
      black or white pixels, in both themes). On lg the gradient only fades out
      past 55% of the width, beyond the text column.
    -->
    <div
      class="pointer-events-none absolute inset-0 bg-background/75 lg:bg-transparent lg:bg-linear-to-r lg:from-background/90 lg:via-background/75 lg:via-55% lg:to-background/0"
      aria-hidden="true"
    />
  </section>
</template>
