<script setup lang="ts">
const { t } = useI18n()

useSeoMeta({
  title: () => t('nav.culture'),
  description: () => t('seo.comingSoonDescription', { section: t('nav.culture') })
})
</script>

<template>
  <PageComingSoon :title="t('nav.culture')" />
</template>
