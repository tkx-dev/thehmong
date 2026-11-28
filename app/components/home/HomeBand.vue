<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ band: HomeData['band'] }>()

const { t } = useI18n()
</script>

<template>
  <!-- No visible heading, so the landmark is named with aria-label. -->
  <section
    :aria-label="t('home.band.label')"
    class="relative isolate flex min-h-[26rem] items-center overflow-hidden bg-surface-muted md:min-h-[28rem] lg:min-h-[32rem]"
  >
    <!-- Quote before the photo credit in reading order. -->
    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 pt-12 pb-16 sm:px-6 lg:px-8">
      <!-- Solid-enough panel (background at 90%): text keeps >= 13:1 over any pixel, both themes. -->
      <figure class="max-w-xl rounded-lg border border-border bg-background/90 p-6 sm:p-8">
        <div class="textile-stripe mb-6 w-16" aria-hidden="true" />
        <blockquote>
          <p class="font-serif text-2xl leading-snug text-pretty break-words text-foreground sm:text-3xl">
            {{ band.quote }}
          </p>
        </blockquote>
        <figcaption v-if="band.attribution" class="mt-4 text-base text-foreground">
          {{ t('home.band.attribution', { name: band.attribution }) }}
        </figcaption>
      </figure>
    </div>

    <UiFigure
      :image="band.image"
      fill
      sizes="sm:100vw md:100vw lg:100vw xl:100vw"
      credit-position="overlay"
    />
  </section>
</template>
