<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.places'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.places') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.places')" />
</template>
