<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.history'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.history') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.history')" />
</template>
