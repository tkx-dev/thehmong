<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.about'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.about') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.about')" />
</template>
