<script setup lang="ts">
const { t } = useI18n()
const localeHead = useLocaleHead()

useHead(() => ({
  htmlAttrs: {
    lang: localeHead.value.htmlAttrs.lang,
    dir: localeHead.value.htmlAttrs.dir
  },
  link: localeHead.value.link,
  meta: localeHead.value.meta,
  titleTemplate: (title?: string) => (title ? `${title} · ${t('site.name')}` : t('site.name'))
}))

// Runs before first paint: marks JS as available so scroll-reveal start states
// (main.css) only hide content when the reveal directive can show it again.
useHead({
  script: [{ key: 'js-flag', innerHTML: 'document.documentElement.classList.add(\'js\')', tagPosition: 'head' }]
})
</script>

<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
