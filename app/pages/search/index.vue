<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.search'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.search') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.search')" />
</template>
