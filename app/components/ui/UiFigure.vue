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
  /** Extra classes for the <img> (object-position etc.). */
  imgClass?: string
  /** Fill the positioned parent (absolute inset-0) and crop with object-cover. */
  fill?: boolean
}>(), {
  sizes: undefined,
  priority: false,
  ratio: undefined,
  imgClass: undefined,
  fill: false
})

const cropped = computed(() => props.fill || !!props.ratio)
</script>

<template>
  <div :class="['min-w-0', fill && 'absolute inset-0']">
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
  </div>
</template>
