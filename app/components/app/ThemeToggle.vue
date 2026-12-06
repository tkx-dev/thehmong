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
      class="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors duration-300 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      @click="toggle"
    >
      <Transition
        mode="out-in"
        enter-active-class="transition duration-300 ease-out-expo motion-reduce:transition-none"
        enter-from-class="opacity-0 -rotate-90 scale-75"
        leave-active-class="transition duration-150 ease-in motion-reduce:transition-none"
        leave-to-class="opacity-0 rotate-90 scale-75"
      >
        <Icon :key="isDark ? 'sun' : 'moon'" :name="isDark ? 'lucide:sun' : 'lucide:moon'" class="size-[1.125rem]" aria-hidden="true" />
      </Transition>
    </button>
    <template #fallback>
      <span class="inline-block size-11" aria-hidden="true" />
    </template>
  </ClientOnly>
</template>
