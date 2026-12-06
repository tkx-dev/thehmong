<script setup lang="ts">
import type { HomeData } from '~/types/content'

defineProps<{ band: HomeData['band'] }>()

const { t } = useI18n()
</script>

<template>
  <!-- No visible heading, so the landmark is named with aria-label. -->
  <section
    :aria-label="t('home.band.label')"
    class="relative isolate flex min-h-[32rem] items-end overflow-hidden bg-surface-muted md:min-h-[36rem] lg:min-h-[44rem]"
  >
    <!-- Quote before the photo credit in reading order. -->
    <div class="relative z-10 mx-auto w-full max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8">
      <!-- Panel at 90% background: text keeps >= 6:1 over any pixel, both themes. -->
      <figure v-reveal class="max-w-xl rounded-3xl bg-background/90 p-8 backdrop-blur-xl sm:p-10">
        <blockquote>
          <p class="text-2xl leading-snug font-medium tracking-[-0.02em] text-pretty break-words text-foreground sm:text-3xl sm:leading-snug">
            {{ band.quote }}
          </p>
        </blockquote>
        <figcaption v-if="band.attribution" class="mt-5 text-base text-foreground">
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
