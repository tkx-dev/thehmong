<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ intro: HomeData['intro'] }>()

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-intro-title" class="border-y border-border bg-surface">
    <div class="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
      <div class="lg:col-span-4">
        <p class="mb-3 text-sm font-semibold tracking-wider text-accent uppercase">
          {{ t('home.intro.eyebrow') }}
        </p>
        <h2
          id="home-intro-title"
          class="font-serif text-3xl leading-tight font-semibold text-balance text-foreground sm:text-4xl"
        >
          {{ t('home.intro.title') }}
        </h2>
      </div>
      <div class="min-w-0 lg:col-span-8">
        <p class="max-w-prose border-s-2 border-accent ps-6 font-serif text-xl leading-relaxed text-pretty break-words text-foreground sm:text-2xl">
          {{ intro.body }}
        </p>
        <div class="mt-8 ps-6">
          <UiButton to="/history" variant="ghost" trailing-icon="lucide:arrow-right" class="-ms-5">
            {{ t('home.intro.cta') }}
          </UiButton>
        </div>
      </div>
    </div>
  </section>
</template>
