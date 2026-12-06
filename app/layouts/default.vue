<template>
  <div class="flex min-h-dvh flex-col overflow-x-clip">
    <AppSkipLink />
    <AppHeader />
    <main id="main-content" tabindex="-1" class="flex-1 focus:outline-none">
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
