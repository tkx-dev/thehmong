import type { Directive } from 'vue'

/**
 * `v-reveal` / `v-reveal="delayMs"`: fades and lifts an element in the first
 * time it scrolls into view. The start state lives in main.css and only applies
 * with `.js` on <html> and no reduced-motion preference.
 */
export default defineNuxtPlugin((nuxtApp) => {
  let observer: IntersectionObserver | undefined

  function getObserver() {
    observer ??= new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.setAttribute('data-revealed', '')
        observer?.unobserve(entry.target)
      }
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 })
    return observer
  }

  const reveal: Directive<HTMLElement, number | undefined> = {
    getSSRProps: () => ({ 'data-reveal': '' }),
    mounted(el, binding) {
      el.setAttribute('data-reveal', '')
      if (binding.value) el.style.setProperty('--reveal-delay', `${Math.min(binding.value, 600)}ms`)
      if (!('IntersectionObserver' in window)) {
        el.setAttribute('data-revealed', '')
        return
      }
      getObserver().observe(el)
    },
    beforeUnmount(el) {
      observer?.unobserve(el)
    }
  }

  nuxtApp.vueApp.directive('reveal', reveal)
})
