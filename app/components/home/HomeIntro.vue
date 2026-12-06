<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ intro: HomeData['intro'] }>()

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-intro-title" class="bg-background">
    <div class="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 sm:py-32 md:grid-cols-2 md:items-center lg:gap-20 lg:px-8">
      <div v-reveal class="min-w-0">
        <p class="mb-3 text-base font-medium text-muted">
          {{ t('home.intro.eyebrow') }}
        </p>
        <h2
          id="home-intro-title"
          class="text-4xl leading-[1.08] font-semibold text-balance text-foreground sm:text-5xl"
        >
          {{ t('home.intro.title') }}
        </h2>
        <p class="mt-8 max-w-prose text-xl leading-relaxed text-pretty break-words text-muted sm:text-2xl sm:leading-relaxed">
          {{ intro.body }}
        </p>
        <div class="mt-8">
          <UiButton to="/history" variant="ghost" trailing-icon="lucide:arrow-right">
            {{ t('home.intro.cta') }}
          </UiButton>
        </div>
      </div>

      <!-- Textile source is 1400px wide: capped at the column width, never full-bleed. -->
      <div v-reveal="150" class="min-w-0">
        <UiFigure
          :image="intro.image"
          sizes="sm:100vw md:50vw lg:600px"
          img-class="rounded-3xl"
        />
      </div>
    </div>
  </section>
</template>
