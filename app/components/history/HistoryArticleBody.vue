<script setup lang="ts">
import type { ArticleSection } from '~/types/content'

defineProps<{
  sections: ArticleSection[]
  /** Citation number per source id, from `numberSources`. */
  numberOf: Record<string, number>
  /** Id prefix of the reference list items. */
  sourceIdPrefix: string
}>()

const { t } = useI18n()
</script>

<template>
  <div class="space-y-16">
    <section
      v-for="section in sections"
      :key="section.id"
      :aria-labelledby="section.id"
    >
      <h2
        :id="section.id"
        class="scroll-mt-28 text-3xl leading-tight font-semibold text-balance text-foreground"
      >
        {{ section.heading }}
      </h2>
      <p
        v-for="(paragraph, index) in section.paragraphs"
        :key="index"
        class="mt-6 text-lg leading-[1.75] text-pretty break-words text-foreground"
      >
        {{ paragraph.text }}<template v-for="id in paragraph.cites ?? []" :key="id">
          <sup v-if="numberOf[id]" class="ms-1 text-xs leading-none font-medium">
            <a
              :href="`#${sourceIdPrefix}${numberOf[id]}`"
              :aria-label="t('history.article.citation', { n: numberOf[id] })"
              class="inline-block rounded-sm px-0.5 py-1 text-brand tabular-nums hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >[{{ numberOf[id] }}]</a>
          </sup>
        </template>
      </p>
    </section>
  </div>
</template>
