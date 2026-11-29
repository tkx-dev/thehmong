<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.gallery'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.gallery') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.gallery')" />
</template>
