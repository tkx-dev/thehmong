<script setup lang="ts">
import type { CultureTopic, ImageAsset } from '~/types/content'

defineProps<{ culture: CultureTopic[] }>()

const { t } = useI18n()

// Portrait sources (the lusheng) are cropped to landscape: keep the upper-middle
// part, where the pipes and wind chamber sit, rather than the plinth.
const objectPosition = (image?: ImageAsset) =>
  image && image.height > image.width ? 'object-[50%_40%]' : 'object-center'
</script>

<template>
  <section aria-labelledby="home-culture-title" class="bg-background">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <UiSectionHeading
        heading-id="home-culture-title"
        :eyebrow="t('home.culture.eyebrow')"
        :title="t('home.culture.title')"
        :description="t('home.culture.description')"
      >
        <template #actions>
          <UiButton to="/culture" variant="secondary" trailing-icon="lucide:arrow-right">
            {{ t('home.culture.viewAll') }}
          </UiButton>
        </template>
      </UiSectionHeading>

      <ul class="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        <li v-for="topic in culture" :key="topic.slug">
          <UiMediaCard
            :to="`/culture/${topic.slug}`"
            :title="topic.title"
            :image="topic.image"
            :icon="topic.icon"
            ratio="4/3"
            sizes="639:100vw sm:50vw lg:320px"
            :img-class="objectPosition(topic.image)"
          >
            <template #before>
              <p class="mb-3">
                <span class="inline-flex rounded-full border border-border px-3 py-0.5 text-xs font-semibold tracking-wide text-muted uppercase">
                  {{ topic.category }}
                </span>
              </p>
            </template>
            <p class="mt-2 text-base text-pretty text-muted">
              {{ topic.summary }}
            </p>
          </UiMediaCard>
        </li>
      </ul>
    </div>
  </section>
</template>
