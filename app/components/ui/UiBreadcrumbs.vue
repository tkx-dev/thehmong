<script setup lang="ts">
export interface BreadcrumbItem {
  label: string
  /** Omit for the current page (always the last item). */
  to?: string
}

defineProps<{ items: BreadcrumbItem[] }>()

const { t } = useI18n()
</script>

<template>
  <nav :aria-label="t('a11y.breadcrumb')">
    <ol class="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted">
      <li v-for="(item, index) in items" :key="index" class="flex min-w-0 items-center gap-2">
        <Icon
          v-if="index > 0"
          name="lucide:chevron-right"
          class="size-3.5 shrink-0"
          aria-hidden="true"
        />
        <NuxtLinkLocale
          v-if="item.to"
          :to="item.to"
          class="-mx-1 rounded-sm px-1 py-1.5 underline-offset-4 transition-colors duration-300 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
        >
          {{ item.label }}
        </NuxtLinkLocale>
        <span v-else aria-current="page" class="truncate py-1.5 text-foreground">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
