<script setup lang="ts">
withDefaults(defineProps<{
  eyebrow?: string
  title: string
  description?: string
  /** Heading level. Pages own the single h1, so sections default to h2. */
  as?: 'h1' | 'h2' | 'h3'
  align?: 'start' | 'center'
  /** id for the heading, so a <section aria-labelledby> can reference it. */
  headingId?: string
}>(), {
  eyebrow: undefined,
  description: undefined,
  as: 'h2',
  align: 'start',
  headingId: undefined
})
</script>

<template>
  <div
    v-reveal
    :class="[
      'flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between',
      align === 'center' && 'sm:flex-col sm:items-center text-center'
    ]"
  >
    <div :class="['max-w-3xl', align === 'center' && 'mx-auto']">
      <p v-if="eyebrow" class="mb-3 text-base font-medium text-muted">
        {{ eyebrow }}
      </p>
      <component
        :is="as"
        :id="headingId"
        class="text-4xl leading-[1.08] font-semibold text-balance text-foreground sm:text-5xl"
      >
        {{ title }}
      </component>
      <p v-if="description" class="mt-5 text-lg leading-relaxed text-pretty text-muted sm:text-xl">
        {{ description }}
      </p>
    </div>
    <div v-if="$slots.actions" class="shrink-0">
      <slot name="actions" />
    </div>
  </div>
</template>
