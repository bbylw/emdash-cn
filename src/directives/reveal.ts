import type { Directive } from 'vue'

export const revealDirective: Directive<HTMLElement, number> = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value !== undefined) {
      el.style.setProperty('--i', String(binding.value))
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    observer.observe(el)
    ;(el as any).__revealObserver = observer
  },
  unmounted(el) {
    const observer = (el as any).__revealObserver as IntersectionObserver | undefined
    observer?.disconnect()
  },
}
