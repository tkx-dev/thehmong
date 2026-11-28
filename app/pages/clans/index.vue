<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.clans'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.clans') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.clans')" />
</template>
