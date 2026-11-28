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
          <UiCard :to="domain.to">
            <span class="inline-flex size-12 items-center justify-center rounded-md bg-brand-subtle text-brand">
              <Icon :name="domain.icon" class="size-6" aria-hidden="true" />
            </span>
            <h3 class="mt-5 font-serif text-xl font-semibold text-foreground group-hover:text-brand">
              {{ t(`nav.${domain.key}`) }}
            </h3>
            <p class="mt-2 text-base text-pretty text-muted">
              {{ t(`home.explore.domains.${domain.key}`) }}
            </p>
            <template #footer>
              <span class="flex items-center justify-between gap-3 text-sm font-medium text-muted">
                {{ t('home.explore.count', domain.count) }}
                <Icon name="lucide:arrow-right" class="size-4 shrink-0 text-brand" aria-hidden="true" />
              </span>
            </template>
          </UiCard>
        </li>
      </ul>
    </div>
  </section>
</template>
