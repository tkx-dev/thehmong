<script setup lang="ts">
defineProps<{
  title: string
  description?: string
}>()

const { t } = useI18n()
</script>

<template>
  <section class="relative isolate overflow-clip">
    <UiMotif
      name="snail"
      class="motif-drift absolute top-24 -right-40 -z-10 hidden size-[26rem] text-ornament md:block xl:right-[calc(50%-47rem)]"
    />
    <div class="mx-auto flex max-w-3xl flex-col items-start px-4 py-32 sm:px-6 sm:py-40 lg:px-8">
    <p class="mb-3 text-base font-medium text-muted motion-safe:animate-rise">
      {{ t('comingSoon.eyebrow') }}
    </p>
    <h1 class="text-5xl leading-[1.06] font-semibold text-balance text-foreground motion-safe:animate-rise motion-safe:[animation-delay:80ms] sm:text-6xl">
      {{ title }}
    </h1>
    <p class="mt-6 text-lg leading-relaxed text-muted motion-safe:animate-rise motion-safe:[animation-delay:160ms] sm:text-xl">
      {{ description ?? t('comingSoon.message') }}
    </p>
    <div class="mt-10 motion-safe:animate-rise motion-safe:[animation-delay:240ms]">
      <UiButton to="/" variant="secondary" trailing-icon="lucide:arrow-right">
        {{ t('comingSoon.back') }}
      </UiButton>
    </div>
    </div>
  </section>
</template>
