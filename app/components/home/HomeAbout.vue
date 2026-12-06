<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-about-title" class="relative isolate overflow-clip bg-background">
    <div class="mx-auto flex max-w-7xl items-center px-4 sm:px-6 lg:px-8" aria-hidden="true">
      <span class="h-px flex-1 bg-border" />
      <UiMotif name="seed-row" class="h-6 w-60 shrink-0 text-border" :stroke-width="1.5" />
      <span class="h-px flex-1 bg-border" />
    </div>
    <div
      class="pointer-events-none absolute inset-0 -z-10"
      style="background: radial-gradient(38rem 26rem at 50% 55%, var(--glow), transparent 70%)"
      aria-hidden="true"
    />
    <UiMotif
      name="star-flower"
      class="absolute inset-0 -z-10 m-auto size-[26rem] text-ornament sm:size-[34rem]"
      :stroke-width="0.6"
    />
    <div class="mx-auto max-w-3xl px-4 py-28 text-center sm:px-6 sm:py-40 lg:px-8">
      <UiSectionHeading
        heading-id="home-about-title"
        align="center"
        :eyebrow="t('home.about.eyebrow')"
        :title="t('home.about.title')"
        :description="t('home.about.body')"
      />
      <div v-reveal="150" class="mt-10 flex justify-center">
        <UiButton to="/about" trailing-icon="lucide:arrow-right">
          {{ t('home.about.cta') }}
        </UiButton>
      </div>
    </div>
  </section>
</template>
