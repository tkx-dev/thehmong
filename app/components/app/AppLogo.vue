<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <NuxtLinkLocale
    to="/"
    :aria-label="t('header.homeLink', { name: t('site.name') })"
    class="inline-flex min-h-11 items-center gap-2.5 rounded-full text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
  >
    <!-- A single fine diamond, a quiet nod to paj ntaub needlework. Decorative. -->
    <svg
      class="size-6 shrink-0"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 2.5 21.5 12 12 21.5 2.5 12Z" stroke="currentColor" stroke-width="1.5" />
      <path d="M12 9.5 14.5 12 12 14.5 9.5 12Z" class="fill-brand" />
    </svg>
    <span class="text-[1.0625rem] font-semibold tracking-[-0.02em]">{{ t('site.name') }}</span>
  </NuxtLinkLocale>
</template>
