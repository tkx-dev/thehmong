<script setup lang="ts">
const colorMode = useColorMode()
const { t } = useI18n()

const isDark = computed(() => colorMode.value === 'dark')
const label = computed(() => (isDark.value ? t('theme.switchToLight') : t('theme.switchToDark')))

function toggle() {
  colorMode.preference = isDark.value ? 'light' : 'dark'
}
</script>

<template>
  <ClientOnly>
    <button
      type="button"
      :aria-label="label"
      :title="label"
      class="inline-flex size-11 items-center justify-center rounded-md text-foreground transition-colors duration-150 hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      @click="toggle"
    >
      <Icon :name="isDark ? 'lucide:sun' : 'lucide:moon'" class="size-5" aria-hidden="true" />
    </button>
    <template #fallback>
      <span class="inline-block size-11" aria-hidden="true" />
    </template>
  </ClientOnly>
</template>
