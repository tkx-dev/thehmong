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
    <div class="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8">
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

      <ul class="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(topic, index) in culture" :key="topic.slug" v-reveal="(index % 4) * 80">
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
              <p class="mb-2 text-sm text-muted">
                {{ topic.category }}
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
