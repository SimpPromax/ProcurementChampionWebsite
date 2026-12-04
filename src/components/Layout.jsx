import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { ReactLenis, useLenis } from 'lenis/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './Header'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger)

/**
 * Bridges Lenis smooth-scroll frames with GSAP ScrollTrigger.
 * Must be inside <ReactLenis> for useLenis() to resolve.
 */
function ScrollConfiguration() {
  const lenis = useLenis()

  useEffect(() => {
    if (!lenis) return

    // Critical for pinned scrub sections — prevents GSAP from
    // "catching up" after dropped frames
    gsap.ticker.lagSmoothing(0)

    lenis.on('scroll', ScrollTrigger.update)

    return () => {
      lenis.off('scroll', ScrollTrigger.update)
    }
  }, [lenis])

  return null
}

export default function Layout() {
  return (
    <ReactLenis
      root
      options={{
        duration: 2.5,
        ease: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        autoRaf: true,
      }}
    >
      <ScrollConfiguration />
      <ScrollToTop />

      <div className="min-h-screen flex flex-col bg-soft-cream-50 text-deep-navy-800">
        {/* Accessibility skip link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-professional-green-500 text-white px-4 py-2 rounded-lg z-[100]"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          <Outlet />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  )
}