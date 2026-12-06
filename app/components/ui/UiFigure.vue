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
  /** Fill the positioned parent (absolute inset-0) and crop with object-cover. */
  fill?: boolean
}>(), {
  sizes: undefined,
  priority: false,
  ratio: undefined,
  creditPosition: 'below',
  imgClass: undefined,
  fill: false
})

// Hover keeps the caption's own colour and thickens the underline: text-brand
// drops below 4.5:1 on the translucent overlay over a worst-case photo.
const linkClass = 'underline underline-offset-2 hover:decoration-2 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background rounded-sm'
const overlay = computed(() => props.creditPosition === 'overlay')
const cropped = computed(() => props.fill || !!props.ratio)
</script>

<template>
  <figure :class="['min-w-0', fill ? 'absolute inset-0' : overlay && 'relative']">
    <div
      :class="[cropped && 'overflow-hidden', fill && 'h-full']"
      :style="ratio && !fill ? { aspectRatio: ratio } : undefined"
    >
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
        :preload="priority ? { fetchPriority: 'high' } : false"
        :class="['block w-full', cropped ? 'h-full object-cover' : 'h-auto', imgClass]"
      />
    </div>
    <figcaption
      :class="overlay
        ? 'absolute right-2 bottom-2 z-10 max-w-[calc(100%-1rem)] break-words rounded-md bg-background/90 px-2 py-0.5 text-xs leading-snug text-foreground backdrop-blur-md'
        : 'relative z-10 mt-2 break-words text-xs text-muted'"
    >
      <i18n-t keypath="media.photoCredit" tag="span">
        <template #credit>
          <a :href="image.sourceUrl" :class="linkClass">{{ image.credit }}</a>
        </template>
        <template #license>
          <a v-if="image.licenseUrl" :href="image.licenseUrl" :class="linkClass">{{ image.license }}</a>
          <template v-else>
            {{ image.license }}
          </template>
        </template>
      </i18n-t>
    </figcaption>
  </figure>
</template>
