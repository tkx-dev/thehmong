<script setup lang="ts">
const { t } = useI18n()
const route = useRoute()

const open = ref(false)
const menuButton = ref<HTMLButtonElement | null>(null)
const menuId = 'mobile-menu'

function close(returnFocus = false) {
  open.value = false
  if (returnFocus) menuButton.value?.focus()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) close(true)
}

watch(() => route.fullPath, () => close())

onMounted(() => document.addEventListener('keydown', onKeydown))
onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/85">
    <div class="textile-stripe" aria-hidden="true" />
    <div class="mx-auto flex max-w-7xl items-center gap-4 px-4 py-2 sm:px-6 lg:px-8">
      <AppLogo class="shrink-0" />

      <nav :aria-label="t('header.primaryNav')" class="hidden min-w-0 flex-1 xl:block">
        <ul class="flex flex-wrap items-center justify-center gap-x-1 gap-y-0">
          <li v-for="item in navItems" :key="item.key">
            <NuxtLinkLocale
              :to="item.to"
              :class="[
                'inline-flex min-h-11 items-center rounded-md px-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-surface-muted hover:text-brand',
                'aria-[current=page]:text-brand aria-[current=page]:underline aria-[current=page]:decoration-accent aria-[current=page]:decoration-2 aria-[current=page]:underline-offset-8',
                focusRing
              ]"
            >
              {{ t(`nav.${item.key}`) }}
            </NuxtLinkLocale>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex shrink-0 items-center gap-1 xl:ml-0">
        <NuxtLinkLocale
          to="/search"
          :class="['inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-md px-2.5 text-sm font-medium text-foreground transition-colors duration-150 hover:bg-surface-muted aria-[current=page]:text-brand', focusRing]"
        >
          <Icon name="lucide:search" class="size-5" aria-hidden="true" />
          <span class="sr-only sm:not-sr-only">{{ t('nav.search') }}</span>
        </NuxtLinkLocale>

        <ThemeToggle />

        <button
          ref="menuButton"
          type="button"
          :aria-expanded="open"
          :aria-controls="menuId"
          :aria-label="open ? t('header.closeMenu') : t('header.openMenu')"
          :class="['inline-flex size-11 items-center justify-center rounded-md text-foreground transition-colors duration-150 hover:bg-surface-muted xl:hidden', focusRing]"
          @click="open = !open"
        >
          <Icon :name="open ? 'lucide:x' : 'lucide:menu'" class="size-6" aria-hidden="true" />
        </button>
      </div>
    </div>

    <nav
      v-show="open"
      :id="menuId"
      :aria-label="t('header.mobileNav')"
      class="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-background xl:hidden"
    >
      <ul class="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:grid-cols-2 sm:px-6">
        <li v-for="item in navItems" :key="item.key">
          <NuxtLinkLocale
            :to="item.to"
            :class="[
              'flex min-h-12 items-center rounded-md border-l-2 border-transparent px-3 py-2 text-base font-medium text-foreground transition-colors duration-150 hover:bg-surface-muted',
              'aria-[current=page]:border-accent aria-[current=page]:bg-brand-subtle aria-[current=page]:text-brand',
              focusRing
            ]"
            @click="close()"
          >
            {{ t(`nav.${item.key}`) }}
          </NuxtLinkLocale>
        </li>
      </ul>
    </nav>
  </header>
</template>
