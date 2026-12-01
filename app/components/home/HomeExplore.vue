<script setup lang="ts">
import type { DomainLink } from '~/types/content'

defineProps<{ domains: DomainLink[] }>()

const { t } = useI18n()
</script>

<template>
  <section aria-labelledby="home-explore-title" class="bg-background">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <UiSectionHeading
        heading-id="home-explore-title"
        :eyebrow="t('home.explore.eyebrow')"
        :title="t('home.explore.title')"
        :description="t('home.explore.description')"
      />
      <ul class="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        <li v-for="domain in domains" :key="domain.key">
          <UiMediaCard
            :to="domain.to"
            :title="t(`nav.${domain.key}`)"
            :image="domain.image"
            :icon="domain.icon"
            ratio="3/2"
            sizes="639:100vw sm:50vw lg:33vw xl:320px"
          >
            <p class="mt-2 text-base text-pretty text-muted">
              {{ t(`home.explore.domains.${domain.key}`) }}
            </p>
            <template #footer>
              <span class="flex items-center justify-between gap-3 text-sm font-medium text-muted">
                {{ t('home.explore.count', domain.count) }}
                <Icon name="lucide:arrow-right" class="size-4 shrink-0 text-brand" aria-hidden="true" />
              </span>
            </template>
          </UiMediaCard>
        </li>
      </ul>
    </div>
  </section>
</template>
