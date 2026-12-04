import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useReveal(scopeRef) {
  useGSAP(() => {
    const scope = scopeRef.current
    if (!scope) return

    const els = gsap.utils.toArray('.reveal', scope)
    els.forEach((el) => {
      const delay = parseFloat(getComputedStyle(el).getPropertyValue('--reveal-delay')) || 0

      gsap.from(el, {
        x: -60,
        opacity: 0,
        duration: 0.8,
        delay,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
      })
    })

    ScrollTrigger.refresh()
  }, { scope: scopeRef })
}