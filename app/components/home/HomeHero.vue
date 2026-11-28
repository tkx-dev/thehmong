<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ hero: HomeData['hero'] }>()

const { t } = useI18n()
const patternId = useId()
</script>

<template>
  <section aria-labelledby="home-hero-title" class="relative bg-background">
    <div class="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:items-center lg:gap-16 lg:px-8 lg:py-28">
      <div class="min-w-0 lg:col-span-7">
        <p class="mb-5 text-sm font-semibold tracking-wider text-accent uppercase">
          {{ t('home.hero.eyebrow') }}
        </p>
        <h1
          id="home-hero-title"
          class="font-serif text-4xl leading-tight font-semibold text-balance break-words text-foreground sm:text-5xl lg:text-6xl"
        >
          {{ hero.title }}
        </h1>
        <p class="mt-6 max-w-2xl text-lg text-pretty text-muted sm:text-xl">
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

      <!-- Decorative panel: nested diamonds and triangle borders inspired by paj ntaub needlework. -->
      <div class="lg:col-span-5" aria-hidden="true">
        <div class="mx-auto w-full max-w-sm overflow-hidden rounded-lg border border-border bg-surface lg:max-w-none">
          <div class="textile-stripe" />
          <svg
            class="block aspect-[4/3] w-full text-brand sm:aspect-square"
            viewBox="0 0 240 240"
            preserveAspectRatio="xMidYMid slice"
            focusable="false"
          >
            <defs>
              <pattern :id="patternId" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M20 2 38 20 20 38 2 20Z" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
                <path d="M20 10 30 20 20 30 10 20Z" fill="none" stroke="currentColor" stroke-width="1.5" />
                <path d="M20 16.5 23.5 20 20 23.5 16.5 20Z" class="fill-accent" />
                <path d="M0 0 4 4 0 8ZM40 0 36 4 40 8ZM0 32 4 36 0 40ZM40 32 36 36 40 40Z" fill="currentColor" opacity="0.4" />
              </pattern>
            </defs>
            <rect width="240" height="240" :fill="`url(#${patternId})`" />
          </svg>
          <div class="textile-stripe" />
        </div>
      </div>
    </div>
  </section>
</template>
