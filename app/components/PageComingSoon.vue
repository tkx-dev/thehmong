<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()

const { t } = useI18n()
</script>

<template>
  <section class="mx-auto flex max-w-3xl flex-col items-start px-4 py-24 sm:px-6 lg:px-8">
    <p class="mb-3 text-sm font-semibold tracking-wider text-accent uppercase">
      {{ t('comingSoon.eyebrow') }}
    </p>
    <h1 class="font-serif text-4xl font-semibold text-balance text-foreground sm:text-5xl">
      {{ title }}
    </h1>
    <p class="mt-6 text-lg text-muted">
      {{ description ?? t('comingSoon.message') }}
    </p>
    <div class="mt-10">
      <UiButton to="/" variant="secondary" trailing-icon="lucide:arrow-right">
        {{ t('comingSoon.back') }}
      </UiButton>
    </div>
  </section>
</template>
