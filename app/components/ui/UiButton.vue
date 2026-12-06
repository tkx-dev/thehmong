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
  primary: 'px-6 bg-foreground text-background hover:bg-foreground/80',
  secondary: 'px-6 border border-foreground/15 text-foreground hover:border-foreground/45',
  ghost: 'px-0 text-brand underline-offset-4 hover:underline'
}

const classes = computed(() => [
  'group/btn inline-flex min-h-11 max-w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-center text-[0.9375rem] font-medium leading-snug tracking-[-0.01em]',
  'transition-[background-color,border-color,color,transform] duration-300 ease-out-expo active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100',
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
  'disabled:cursor-not-allowed disabled:opacity-60',
  variants[props.variant]
])
</script>

<template>
  <NuxtLinkLocale v-if="to" :to="to" :class="classes">
    <slot />
    <Icon v-if="trailingIcon" :name="trailingIcon" class="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
  </NuxtLinkLocale>
  <button v-else :type="type" :class="classes">
    <slot />
    <Icon v-if="trailingIcon" :name="trailingIcon" class="size-4 shrink-0 transition-transform duration-300 ease-out-expo group-hover/btn:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
  </button>
</template>
