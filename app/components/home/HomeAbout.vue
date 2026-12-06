<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-about-title" class="bg-background">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="border-t border-border" />
    </div>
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
