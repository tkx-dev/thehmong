<script setup lang="ts">
import type { PersonSummary } from '~/types/content'

defineProps<{ people: PersonSummary[] }>()

const { t } = useI18n()

function initials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean)
  const first = words[0]?.[0] ?? ''
  const last = words.length > 1 ? words[words.length - 1]?.[0] ?? '' : ''
  return (first + last).toLocaleUpperCase()
}
</script>

<template>
  <section aria-labelledby="home-people-title" class="bg-background">
    <div class="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <UiSectionHeading
        heading-id="home-people-title"
        :eyebrow="t('home.people.eyebrow')"
        :title="t('home.people.title')"
        :description="t('home.people.description')"
      >
        <template #actions>
          <UiButton to="/people" variant="secondary" trailing-icon="lucide:arrow-right">
            {{ t('home.people.viewAll') }}
          </UiButton>
        </template>
      </UiSectionHeading>

      <ul class="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
        <li v-for="person in people" :key="person.slug">
          <UiCard :to="`/people/${person.slug}`">
            <span
              class="inline-flex size-16 items-center justify-center rounded-full bg-brand-subtle font-serif text-xl font-semibold text-brand"
              aria-hidden="true"
            >
              {{ initials(person.name) }}
            </span>
            <h3 class="mt-5 font-serif text-xl font-semibold text-foreground group-hover:text-brand">
              {{ person.name }}
            </h3>
            <p class="mt-1 text-sm font-semibold text-accent">
              {{ person.field }}
            </p>
            <p class="mt-1 text-sm text-muted">
              <span class="sr-only">{{ t('home.people.lifespan') }}: </span>{{ person.lifespan }}
            </p>
            <p class="mt-4 text-base text-pretty text-muted">
              {{ person.summary }}
            </p>
          </UiCard>
        </li>
      </ul>
    </div>
  </section>
</template>
