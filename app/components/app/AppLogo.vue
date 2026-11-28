<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <NuxtLinkLocale
    to="/"
    :aria-label="t('header.homeLink', { name: t('site.name') })"
    class="inline-flex min-h-11 items-center gap-2.5 rounded-md text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
  >
    <!-- Nested-diamond motif inspired by paj ntaub needlework. Decorative. -->
    <svg
      class="size-8 shrink-0 text-brand"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M16 2 30 16 16 30 2 16Z" stroke="currentColor" stroke-width="2" />
      <path d="M16 9 23 16 16 23 9 16Z" stroke="currentColor" stroke-width="2" />
      <path d="M16 13.5 18.5 16 16 18.5 13.5 16Z" class="fill-accent" />
    </svg>
    <span class="font-serif text-xl font-semibold tracking-tight">{{ t('site.name') }}</span>
  </NuxtLinkLocale>
</template>
