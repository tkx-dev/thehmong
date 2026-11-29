<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-about-title" class="bg-brand-subtle">
    <div class="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24 lg:px-8">
      <svg
        class="mx-auto mb-8 size-10 text-brand"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M16 2 30 16 16 30 2 16Z" stroke="currentColor" stroke-width="2" />
        <path d="M16 9 23 16 16 23 9 16Z" stroke="currentColor" stroke-width="2" />
        <path d="M16 13.5 18.5 16 16 18.5 13.5 16Z" class="fill-accent" />
      </svg>
      <UiSectionHeading
        heading-id="home-about-title"
        align="center"
        :eyebrow="t('home.about.eyebrow')"
        :title="t('home.about.title')"
        :description="t('home.about.body')"
      />
      <div class="mt-10 flex justify-center">
        <UiButton to="/about" trailing-icon="lucide:arrow-right">
          {{ t('home.about.cta') }}
        </UiButton>
      </div>
    </div>
  </section>
</template>
