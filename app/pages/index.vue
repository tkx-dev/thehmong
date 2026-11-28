<script setup lang="ts">
// Temporary placeholder so the router and layout render. Replaced in Task 4.
const { t } = useI18n()
</script>

<template>
  <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <UiSectionHeading as="h1" :title="t('site.name')" :description="t('site.tagline')" />
  </div>
</template>
