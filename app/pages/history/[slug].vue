<script setup lang="ts">
const route = useRoute()
const { t, locale } = useI18n()
const localePath = useLocalePath()
const { public: { siteUrl } } = useRuntimeConfig()

const slug = String(route.params.slug)
const { data: article, error } = await useHistoryArticle(slug)

if (error.value) {
  throw createError({
    statusCode: error.value.statusCode ?? 500,
    statusMessage: error.value.statusMessage,
    fatal: true
  })
}

const SOURCE_PREFIX = 'source-'
const numbered = computed(() =>
  article.value ? numberSources(article.value.sections, article.value.sources) : { numberOf: {}, ordered: [] }
)

const updatedLabel = computed(() => {
  if (!article.value) return ''
  // Format in UTC so server and client render the same day.
  return new Intl.DateTimeFormat(locale.value, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(article.value.updatedAt))
})

const breadcrumbs = computed(() => [
  { label: t('nav.home'), to: '/' },
  { label: t('nav.history'), to: '/history' },
  { label: article.value?.title ?? '' }
])

useSeoMeta({
  title: () => article.value?.title,
  description: () => article.value?.summary,
  ogTitle: () => article.value && `${article.value.title} · ${t('site.name')}`,
  ogDescription: () => article.value?.summary,
  ogType: 'article',
  ogImage: () => article.value?.image && new URL(article.value.image.src, siteUrl).href
})

const absolute = (path: string) => new URL(localePath(path), siteUrl).href

useHead(() => ({
  script: article.value
    ? [{
        key: 'ld-history-article',
        type: 'application/ld+json',
        innerHTML: JSON.stringify([
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            'headline': article.value.title,
            'description': article.value.summary,
            'inLanguage': locale.value,
            'dateModified': article.value.updatedAt,
            'mainEntityOfPage': absolute(`/history/${article.value.slug}`),
            'image': article.value.image ? [new URL(article.value.image.src, siteUrl).href] : undefined,
            'publisher': { '@type': 'Organization', 'name': t('site.name') },
            'citation': article.value.sources.map(s => s.url ?? s.title)
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            'itemListElement': [
              { '@type': 'ListItem', 'position': 1, 'name': t('nav.home'), 'item': absolute('/') },
              { '@type': 'ListItem', 'position': 2, 'name': t('nav.history'), 'item': absolute('/history') },
              { '@type': 'ListItem', 'position': 3, 'name': article.value.title }
            ]
          }
        ])
      }]
    : []
}))
</script>

<template>
  <article v-if="article" aria-labelledby="article-title">
    <header class="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
      <UiBreadcrumbs :items="breadcrumbs" />

      <div class="mt-12 max-w-4xl sm:mt-16">
        <p class="flex flex-wrap items-baseline gap-x-3 text-base text-muted motion-safe:animate-rise">
          <span class="font-medium text-foreground">{{ t('history.article.chapterOf', { n: article.order, total: article.total }) }}</span>
          <span aria-hidden="true">·</span>
          <span>{{ article.period }}</span>
        </p>
        <h1
          id="article-title"
          class="mt-3 text-5xl leading-[1.06] font-semibold text-balance text-foreground motion-safe:animate-rise motion-safe:[animation-delay:80ms] sm:text-6xl"
        >
          {{ article.title }}
        </h1>
        <p class="mt-8 max-w-3xl text-xl leading-relaxed text-pretty text-muted motion-safe:animate-rise motion-safe:[animation-delay:160ms] sm:text-2xl sm:leading-relaxed">
          {{ article.lead }}
        </p>
      </div>

      <UiFigure
        v-if="article.image"
        :image="article.image"
        ratio="16/9"
        priority
        sizes="sm:100vw xl:1216px"
        class="mt-14 overflow-hidden rounded-3xl motion-safe:animate-settle sm:mt-20"
      />
    </header>

    <div class="mx-auto grid max-w-7xl gap-14 px-4 py-20 sm:px-6 sm:py-24 lg:grid-cols-12 lg:gap-16 lg:px-8">
      <!-- On large screens the aside sits on the right; on small screens it comes first. -->
      <aside class="min-w-0 lg:order-last lg:col-span-4 lg:col-start-9">
        <div class="space-y-10 lg:sticky lg:top-28">
          <section v-if="article.facts.length" aria-labelledby="article-facts-title" class="rounded-3xl bg-surface-muted p-7">
            <h2 id="article-facts-title" class="text-base font-semibold text-foreground">
              {{ t('history.article.facts') }}
            </h2>
            <dl class="mt-5 space-y-4">
              <div v-for="fact in article.facts" :key="fact.label">
                <dt class="text-sm text-muted">
                  {{ fact.label }}
                </dt>
                <dd class="mt-0.5 text-base font-medium text-pretty text-foreground">
                  {{ fact.value }}
                </dd>
              </div>
            </dl>
          </section>

          <nav :aria-label="t('history.article.contents')" class="hidden lg:block">
            <p class="text-base font-semibold text-foreground">
              {{ t('history.article.contents') }}
            </p>
            <ul class="mt-4 space-y-1 border-s border-border">
              <li v-for="section in article.sections" :key="section.id">
                <a
                  :href="`#${section.id}`"
                  class="-ms-px block border-s border-transparent py-1.5 ps-4 text-[0.9375rem] text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {{ section.heading }}
                </a>
              </li>
              <li>
                <a
                  href="#article-sources-title"
                  class="-ms-px block border-s border-transparent py-1.5 ps-4 text-[0.9375rem] text-muted transition-colors duration-300 hover:border-foreground hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
                >
                  {{ t('history.article.sources') }}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </aside>

      <div class="min-w-0 lg:col-span-7">
        <div
          v-if="article.note"
          class="mb-16 flex gap-4 rounded-3xl border border-border p-6 sm:p-7"
          role="note"
          :aria-label="t('history.article.noteLabel')"
        >
          <Icon name="lucide:info" class="mt-1 size-5 shrink-0 text-muted" aria-hidden="true" />
          <p class="text-base leading-relaxed text-pretty text-muted">
            {{ article.note }}
          </p>
        </div>

        <HistoryArticleBody
          :sections="article.sections"
          :number-of="numbered.numberOf"
          :source-id-prefix="SOURCE_PREFIX"
        />

        <section aria-labelledby="article-sources-title" class="mt-20 border-t border-border pt-12">
          <h2 id="article-sources-title" class="scroll-mt-28 text-2xl font-semibold text-foreground">
            {{ t('history.article.sources') }}
          </h2>
          <p class="mt-3 mb-8 text-base text-muted">
            {{ t('history.article.sourcesIntro') }}
          </p>
          <UiSourceList :sources="numbered.ordered" :id-prefix="SOURCE_PREFIX" />
          <p class="mt-10 text-sm text-muted">
            {{ t('history.article.updated', { date: updatedLabel }) }}
          </p>
        </section>
      </div>
    </div>

    <nav
      :aria-label="t('history.article.chapterNav')"
      class="mx-auto max-w-7xl px-4 pb-24 sm:px-6 sm:pb-32 lg:px-8"
    >
      <ul class="grid gap-4 sm:grid-cols-2">
        <li class="min-w-0">
          <NuxtLinkLocale
            v-if="article.prev"
            :to="`/history/${article.prev.slug}`"
            class="group flex h-full flex-col rounded-3xl bg-surface-muted p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span class="inline-flex items-center gap-1.5 text-sm text-muted">
              <Icon name="lucide:arrow-left" class="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              {{ t('history.article.prev') }}
            </span>
            <span class="mt-2 text-xl font-semibold text-balance text-foreground">{{ article.prev.title }}</span>
          </NuxtLinkLocale>
          <NuxtLinkLocale
            v-else
            to="/history"
            class="group flex h-full flex-col rounded-3xl bg-surface-muted p-7 transition-transform duration-500 ease-out-expo hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span class="inline-flex items-center gap-1.5 text-sm text-muted">
              <Icon name="lucide:arrow-left" class="size-4 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
              {{ t('nav.history') }}
            </span>
            <span class="mt-2 text-xl font-semibold text-balance text-foreground">{{ t('history.article.allChapters') }}</span>
          </NuxtLinkLocale>
        </li>
        <li class="min-w-0">
          <NuxtLinkLocale
            :to="article.next ? `/history/${article.next.slug}` : '/history'"
            class="group flex h-full flex-col items-end rounded-3xl bg-surface-muted p-7 text-end transition-transform duration-500 ease-out-expo hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <span class="inline-flex items-center gap-1.5 text-sm text-muted">
              {{ article.next ? t('history.article.next') : t('nav.history') }}
              <Icon name="lucide:arrow-right" class="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden="true" />
            </span>
            <span class="mt-2 text-xl font-semibold text-balance text-foreground">
              {{ article.next ? article.next.title : t('history.article.allChapters') }}
            </span>
          </NuxtLinkLocale>
        </li>
      </ul>
    </nav>
  </article>
</template>
