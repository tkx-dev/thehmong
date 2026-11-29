<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.population'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.population') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.population')" />
</template>
