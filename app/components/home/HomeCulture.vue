<script setup lang="ts">
import type { CultureTopic } from '~/types/content'

defineProps<{ culture: CultureTopic[] }>()

const { t } = useI18n()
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
          <UiCard :to="`/culture/${topic.slug}`">
            <template #media>
              <div class="textile-stripe" aria-hidden="true" />
            </template>
            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex size-12 items-center justify-center rounded-md bg-brand-subtle text-brand">
                <Icon :name="topic.icon" class="size-6" aria-hidden="true" />
              </span>
              <span class="rounded-full border border-border px-3 py-0.5 text-xs font-semibold tracking-wide text-muted uppercase">
                {{ topic.category }}
              </span>
            </div>
            <h3 class="mt-5 font-serif text-xl font-semibold text-foreground group-hover:text-brand">
              {{ topic.title }}
            </h3>
            <p class="mt-2 text-base text-pretty text-muted">
              {{ topic.summary }}
            </p>
          </UiCard>
        </li>
      </ul>
    </div>
  </section>
</template>
