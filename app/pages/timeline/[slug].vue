<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.timeline'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.timeline') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.timeline')" />
</template>
