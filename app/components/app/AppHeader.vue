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

// The bar is flat at the top of the page and turns to frosted glass once scrolled.
const scrolled = ref(false)
function onScroll() {
  scrolled.value = window.scrollY > 8
}

onMounted(() => {
  document.addEventListener('keydown', onKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => {
  document.removeEventListener('keydown', onKeydown)
  window.removeEventListener('scroll', onScroll)
})

const focusRing = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
const iconButton = 'inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full px-2.5 text-sm text-muted transition-colors duration-300 hover:text-foreground aria-[current=page]:text-foreground'
</script>

<template>
  <header
    :class="[
      'sticky top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-500 ease-out-expo motion-reduce:transition-none',
      scrolled || open
        ? 'border-border/70 bg-background/80 backdrop-blur-xl backdrop-saturate-150'
        : 'border-transparent bg-background'
    ]"
  >
    <div class="mx-auto flex max-w-7xl items-center gap-4 px-4 py-1 sm:px-6 lg:px-8">
      <AppLogo class="shrink-0" />

      <nav :aria-label="t('header.primaryNav')" class="hidden min-w-0 flex-1 xl:block">
        <ul class="flex flex-wrap items-center justify-center gap-x-0.5">
          <li v-for="item in navItems" :key="item.key">
            <NuxtLinkLocale
              :to="item.to"
              :class="[
                'inline-flex min-h-11 items-center rounded-full px-3 text-sm text-muted transition-colors duration-300 hover:text-foreground',
                'aria-[current=page]:font-medium aria-[current=page]:text-foreground',
                focusRing
              ]"
            >
              {{ t(`nav.${item.key}`) }}
            </NuxtLinkLocale>
          </li>
        </ul>
      </nav>

      <div class="ml-auto flex shrink-0 items-center xl:ml-0">
        <NuxtLinkLocale to="/search" :class="[iconButton, focusRing]">
          <Icon name="lucide:search" class="size-[1.125rem]" aria-hidden="true" />
          <span class="sr-only sm:not-sr-only">{{ t('nav.search') }}</span>
        </NuxtLinkLocale>

        <AppThemeToggle />

        <button
          ref="menuButton"
          type="button"
          :aria-expanded="open"
          :aria-controls="menuId"
          :aria-label="open ? t('header.closeMenu') : t('header.openMenu')"
          :class="['inline-flex size-11 items-center justify-center rounded-full text-foreground xl:hidden', focusRing]"
          @click="open = !open"
        >
          <Icon :name="open ? 'lucide:x' : 'lucide:menu'" class="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition duration-500 ease-out-expo motion-reduce:transition-none"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition duration-200 ease-in motion-reduce:transition-none"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <nav
        v-show="open"
        :id="menuId"
        :aria-label="t('header.mobileNav')"
        class="max-h-[calc(100dvh-3.5rem)] overflow-y-auto border-t border-border/70 xl:hidden"
      >
        <ul class="mx-auto grid max-w-7xl px-4 pt-4 pb-10 sm:grid-cols-2 sm:gap-x-8 sm:px-6">
          <li v-for="item in navItems" :key="item.key">
            <NuxtLinkLocale
              :to="item.to"
              :class="[
                'flex min-h-12 items-center rounded-lg py-2 text-2xl font-semibold tracking-tight text-foreground/70 transition-colors duration-300 hover:text-foreground',
                'aria-[current=page]:text-foreground',
                focusRing
              ]"
              @click="close()"
            >
              {{ t(`nav.${item.key}`) }}
            </NuxtLinkLocale>
          </li>
        </ul>
      </nav>
    </Transition>
  </header>
</template>
