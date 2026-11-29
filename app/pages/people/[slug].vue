<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.people'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.people') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.people')" />
</template>
