<script setup lang="ts">
const props = withDefaults(defineProps<{
  /** Internal route (locale prefix added automatically). Renders a link when set. */
  to?: string
  variant?: 'primary' | 'secondary' | 'ghost'
  /** Native button type when rendered as <button>. */
  type?: 'button' | 'submit' | 'reset'
  /** Optional Iconify name shown after the label, e.g. `lucide:arrow-right`. */
  trailingIcon?: string
}>(), {
  to: undefined,
  variant: 'primary',
  type: 'button',
  trailingIcon: undefined
})

const variants: Record<NonNullable<typeof props.variant>, string> = {
  primary: 'bg-brand text-brand-foreground hover:bg-brand/90',
  secondary: 'border border-border bg-surface text-foreground hover:border-brand hover:text-brand',
  ghost: 'text-brand hover:bg-brand-subtle'
}

const classes = computed(() => [
  'inline-flex min-h-11 max-w-full items-center justify-center gap-2 rounded-md px-5 py-2.5 text-center text-base font-medium leading-snug',
  'transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  'disabled:cursor-not-allowed disabled:opacity-60',
  variants[props.variant]
])
</script>

<template>
  <NuxtLinkLocale v-if="to" :to="to" :class="classes">
    <slot />
    <Icon v-if="trailingIcon" :name="trailingIcon" class="size-4 shrink-0" aria-hidden="true" />
  </NuxtLinkLocale>
  <button v-else :type="type" :class="classes">
    <slot />
    <Icon v-if="trailingIcon" :name="trailingIcon" class="size-4 shrink-0" aria-hidden="true" />
  </button>
</template>
