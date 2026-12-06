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

// Slow, subtle zoom on hover, disabled under reduced motion.
const zoom = 'transition-transform duration-[900ms] ease-out-expo group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100'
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
    class="relative transition-transform duration-500 ease-out-expo hover:-translate-y-1 motion-reduce:transition-none motion-reduce:hover:translate-y-0 has-[[data-card-link]:focus-visible]:ring-2 has-[[data-card-link]:focus-visible]:ring-ring has-[[data-card-link]:focus-visible]:ring-offset-2 has-[[data-card-link]:focus-visible]:ring-offset-background"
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
        class="flex items-center justify-center bg-border/60 text-muted"
        :style="{ aspectRatio: ratio }"
        aria-hidden="true"
      >
        <Icon v-if="icon" :name="icon" class="size-12 text-5xl" />
      </div>
    </template>

    <slot name="before" />
    <h3 class="text-xl font-semibold text-foreground">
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
