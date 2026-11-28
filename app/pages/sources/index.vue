<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.sources'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.sources') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.sources')" />
</template>
