<script setup lang="ts">
import type { ImageAsset } from '~/types/content'

const props = withDefaults(defineProps<{
  image: ImageAsset
  /** Responsive `sizes` attribute, e.g. `sm:100vw lg:50vw`. */
  sizes?: string
  /** Above-the-fold image: eager, high fetch priority and preloaded. */
  priority?: boolean
  /** CSS aspect-ratio, e.g. `16/9`. Reserves space and crops with object-cover. */
  ratio?: string
  creditPosition?: 'below' | 'overlay'
  /** Extra classes for the <img> (object-position etc.). */
  imgClass?: string
}>(), {
  sizes: undefined,
  priority: false,
  ratio: undefined,
  creditPosition: 'below',
  imgClass: undefined
})

const linkClass = 'underline underline-offset-2 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm'
const overlay = computed(() => props.creditPosition === 'overlay')
</script>

<template>
  <figure :class="['min-w-0', overlay && 'relative']">
    <div :class="ratio ? 'overflow-hidden' : undefined" :style="ratio ? { aspectRatio: ratio } : undefined">
      <NuxtImg
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        format="webp"
        :sizes="sizes"
        densities="x1 x2"
        :loading="priority ? 'eager' : 'lazy'"
        :fetchpriority="priority ? 'high' : undefined"
        :preload="priority"
        :class="['block h-auto w-full', ratio && 'h-full object-cover', imgClass]"
      />
    </div>
    <figcaption
      :class="overlay
        ? 'absolute bottom-0 right-0 max-w-full break-words rounded-tl-md bg-background/80 px-2 py-1 text-xs text-foreground'
        : 'mt-2 break-words text-xs text-muted'"
    >
      <i18n-t keypath="media.photoCredit" tag="span">
        <template #credit>
          <a :href="image.sourceUrl" :class="linkClass">{{ image.credit }}</a>
        </template>
        <template #license>
          <a :href="image.licenseUrl" :class="linkClass">{{ image.license }}</a>
        </template>
      </i18n-t>
    </figcaption>
  </figure>
</template>
