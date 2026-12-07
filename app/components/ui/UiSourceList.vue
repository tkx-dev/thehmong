<script setup lang="ts">
import type { SourceRef } from '~/types/content'

defineProps<{
  sources: Array<SourceRef & { n: number }>
  /** Prefix for each item's id, so in-text citations can link to `#<prefix><n>`. */
  idPrefix: string
}>()

const { t } = useI18n()
</script>

<template>
  <ol class="space-y-4 text-base leading-relaxed text-muted">
    <li
      v-for="source in sources"
      :id="`${idPrefix}${source.n}`"
      :key="source.id"
      class="grid scroll-mt-28 grid-cols-[2.25rem_1fr] rounded-lg target:bg-brand-subtle target:text-foreground"
    >
      <span class="font-medium text-foreground tabular-nums">{{ source.n }}.</span>
      <span class="min-w-0 break-words">
        <template v-if="source.author">{{ source.author }}. </template>
        <a
          v-if="source.url"
          :href="source.url"
          target="_blank"
          rel="noopener noreferrer"
          class="font-medium text-foreground underline decoration-border underline-offset-4 transition-colors duration-300 hover:text-brand hover:decoration-current focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        >
          <cite class="not-italic">{{ source.title }}</cite>
          <Icon name="lucide:arrow-up-right" class="ms-0.5 inline size-3.5 align-baseline" aria-hidden="true" />
          <span class="sr-only"> ({{ t('a11y.opensInNewTab') }})</span>
        </a>
        <cite v-else class="font-medium text-foreground not-italic">{{ source.title }}</cite>
        <template v-if="source.publisher">. {{ source.publisher }}</template><template v-if="source.year">, {{ source.year }}</template>.
      </span>
    </li>
  </ol>
</template>
