<script setup lang="ts">
const props = withDefaults(defineProps<{
  /** Internal route. When set, the whole card renders as one link. */
  to?: string
  /** Wrapper element when `to` is not set. */
  as?: 'article' | 'div' | 'li' | 'section'
  /** Apply the default inner padding to the body and footer. */
  padded?: boolean
}>(), {
  to: undefined,
  as: 'article',
  padded: true
})

const NuxtLinkLocale = resolveComponent('NuxtLinkLocale')
const root = computed(() => (props.to ? NuxtLinkLocale : props.as))
</script>

<template>
  <component
    :is="root"
    :to="to"
    :class="[
      'group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl bg-surface-muted text-foreground',
      to && 'transition-transform duration-500 ease-out-expo hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
    ]"
  >
    <div v-if="$slots.media" class="shrink-0">
      <slot name="media" />
    </div>
    <div :class="['flex flex-1 flex-col break-words', padded && 'p-7']">
      <slot />
    </div>
    <div v-if="$slots.footer" :class="[padded && 'px-7 pb-7']">
      <slot name="footer" />
    </div>
  </component>
</template>
