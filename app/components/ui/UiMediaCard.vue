<script setup lang="ts">
import type { ImageAsset } from '~/types/content'

withDefaults(defineProps<{
  /** Internal route. Only the title is a real link; it is stretched over the card. */
  to: string
  title: string
  image?: ImageAsset
  /** Iconify name shown in a token panel when there is no image. */
  icon?: string
  /** Cover aspect ratio, shared by the image and the fallback panel. */
  ratio?: string
  sizes?: string
  imgClass?: string
}>(), {
  image: undefined,
  icon: undefined,
  ratio: '3/2',
  sizes: undefined,
  imgClass: undefined
})

// Subtle zoom on hover, disabled under reduced motion.
const zoom = 'transition-transform duration-200 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
</script>

<template>
  <!--
    The card is not one big <a>: the photo credit holds its own links, and links
    cannot nest. The title link's ::after covers the card, and the credit sits
    above it (z-10) so it stays clickable. The card shows the focus ring when the
    title link is focused.
  -->
  <UiCard
    as="article"
    :padded="true"
    class="relative transition-colors duration-150 hover:border-brand motion-reduce:transition-none has-[[data-card-link]:focus-visible]:ring-2 has-[[data-card-link]:focus-visible]:ring-ring has-[[data-card-link]:focus-visible]:ring-offset-2 has-[[data-card-link]:focus-visible]:ring-offset-background"
  >
    <template #media>
      <UiFigure
        v-if="image"
        :image="image"
        :ratio="ratio"
        :sizes="sizes"
        credit-position="overlay"
        :img-class="[zoom, imgClass].filter(Boolean).join(' ')"
      />
      <div
        v-else
        class="flex items-center justify-center bg-brand-subtle text-brand"
        :style="{ aspectRatio: ratio }"
        aria-hidden="true"
      >
        <Icon v-if="icon" :name="icon" class="size-12 text-5xl" />
      </div>
      <div class="textile-stripe" aria-hidden="true" />
    </template>

    <slot name="before" />
    <h3 class="font-serif text-xl font-semibold text-foreground group-hover:text-brand">
      <NuxtLinkLocale
        :to="to"
        data-card-link
        class="after:absolute after:inset-0 focus-visible:outline-none"
      >
        {{ title }}
      </NuxtLinkLocale>
    </h3>
    <slot />

    <template v-if="$slots.footer" #footer>
      <slot name="footer" />
    </template>
  </UiCard>
</template>
