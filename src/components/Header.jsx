
import { useEffect, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import gsap from 'gsap'
import medalIcon from '../assets/logo-full.svg'

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  const headerRef = useRef(null)
  const drawerRef = useRef(null)
  const overlayRef = useRef(null)

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)

    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Header entrance animation
  useEffect(() => {
    if (!headerRef.current) return

    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        clearProps: 'all',
      })
    })

    return () => ctx.revert()
  }, [])

  // Mobile drawer animation
  useEffect(() => {
    const drawer = drawerRef.current
    const overlay = overlayRef.current

    if (!drawer || !overlay) return

    const ctx = gsap.context(() => {
      if (mobileOpen) {
        gsap.set([drawer, overlay], {
          visibility: 'visible',
        })

        gsap.set(drawer, {
          pointerEvents: 'auto',
        })

        gsap.set(overlay, {
          pointerEvents: 'auto',
        })

        gsap.to(drawer, {
          x: 0,
          opacity: 1,
          duration: 0.35,
          ease: 'power3.out',
        })

        gsap.to(overlay, {
          opacity: 1,
          duration: 0.3,
          ease: 'power2.out',
        })
      } else {
        gsap.to(drawer, {
          x: '110%',
          opacity: 0,
          duration: 0.28,
          ease: 'power3.in',
          onComplete: () => {
            gsap.set(drawer, {
              visibility: 'hidden',
              pointerEvents: 'none',
            })
          },
        })

        gsap.to(overlay, {
          opacity: 0,
          duration: 0.25,
          ease: 'power2.in',
          onComplete: () => {
            gsap.set(overlay, {
              visibility: 'hidden',
              pointerEvents: 'none',
            })
          },
        })
      }
    })

    return () => ctx.revert()
  }, [mobileOpen])

  // Close menu when Escape is pressed
  useEffect(() => {
    if (!mobileOpen) return

    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [mobileOpen])

  // Prevent background scrolling while menu is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''

    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Close menu after navigating
  const closeMenu = () => setMobileOpen(false)

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-navy/5'
          : 'bg-transparent'
      }`}
    >

      {/* Ribbon Motif */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 bottom-0 right-0 w-[55%] md:w-[45%]"
          style={{
            backgroundImage:
              'linear-gradient(115deg, transparent 52%, #B33D32 52%, #B33D32 62%, transparent 62%), ' +
              'linear-gradient(115deg, transparent 64%, #202B4D 64%, #202B4D 78%, transparent 78%)',
          }}
        />
      </div>

      {/* Header Content */}
      <div className="relative w-full px-6 md:px-10 lg:px-14 z-50">
        <div className="flex items-center justify-between h-16 md:h-20">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-3 relative z-50"
          >
            <img
              src={medalIcon}
              alt="Procurement Champion Logo"
              className="w-9 h-9 md:w-11 md:h-11 object-contain shrink-0"
            />

            <span className="font-heading font-bold leading-tight hidden sm:block">
              <span
                className={`block text-sm md:text-base transition-colors ${
                  scrolled ? 'text-navy' : 'text-light-grey'
                }`}
              >
                Procurement{' '}
                <span className={scrolled ? 'text-brick' : 'text-gold'}>
                  Champion
                </span>
              </span>

              <span
                className={`block text-[10px] tracking-[0.22em] font-semibold mt-0.5 transition-colors ${
                  scrolled ? 'text-navy/60' : 'text-light-grey/70'
                }`}
              >
                CONSULTING LIMITED
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 ml-12 relative z-20"
            aria-label="Primary"
          >
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                    isActive
                      ? scrolled
                        ? 'text-brick'
                        : 'text-gold'
                      : scrolled
                        ? 'text-navy/75 hover:text-navy hover:bg-navy/5'
                        : 'text-light-grey/80 hover:text-light-grey hover:bg-white/10'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}

                    {isActive && (
                      <span
                        className={`absolute left-4 right-4 -bottom-0.5 h-0.5 ${
                          scrolled ? 'bg-brick' : 'bg-gold'
                        }`}
                      />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center ml-auto relative z-20">
            <Link
              to="/contact"
              className={`inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors shadow-sm ${
                scrolled
                  ? 'bg-brick text-white hover:bg-brick-light'
                  : 'bg-gold text-navy hover:bg-gold-light'
              }`}
            >
              Talk to us
            </Link>
          </div>

          {/* Hamburger - Controls Mobile and Tablet Menu */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-drawer"
            className={`lg:hidden relative z-[60] w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-lg transition ${
              scrolled
                ? 'hover:bg-navy/5'
                : 'hover:bg-white/10'
            }`}
          >
            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${
                scrolled ? 'bg-navy' : 'bg-light-grey'
              } ${
                mobileOpen ? 'translate-y-2 rotate-45' : ''
              }`}
            />

            <span
              className={`block h-0.5 w-6 transition-all duration-200 ${
                scrolled ? 'bg-navy' : 'bg-light-grey'
              } ${
                mobileOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />

            <span
              className={`block h-0.5 w-6 transition-all duration-300 ${
                scrolled ? 'bg-navy' : 'bg-light-grey'
              } ${
                mobileOpen ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>

        </div>
      </div>

      {/* Background Overlay */}
      <div
        ref={overlayRef}
        onClick={closeMenu}
        aria-hidden="true"
        className="lg:hidden fixed inset-0 bg-black/50 backdrop-blur-sm z-30"
        style={{
          visibility: 'hidden',
          opacity: 0,
          pointerEvents: 'none',
        }}
      />

      {/* Mobile and Tablet Popup */}
      <aside
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal={mobileOpen}
        aria-label="Mobile navigation"
        className="lg:hidden fixed top-16 md:top-20 right-3 md:right-6 w-[85%] sm:w-[75%] md:w-[55%] max-w-[380px] bg-[#0B0F1A] text-light-grey shadow-2xl rounded-xl z-40 flex flex-col overflow-hidden"
        style={{
          visibility: 'hidden',
          opacity: 0,
          transform: 'translateX(110%)',
          pointerEvents: 'none',
        }}
      >

        {/* Drawer Header */}

{/* Drawer Header */}
<div className="flex items-center px-5 h-14 border-b border-white/10 shrink-0">
  <span className="text-[11px] tracking-[0.22em] font-semibold text-light-grey/60">
    MENU
  </span>
</div>


        {/* Navigation Links */}
        <nav
          className="px-3 py-3 flex flex-col gap-1"
          aria-label="Mobile"
        >
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              onClick={closeMenu}
              className={({ isActive }) =>
                `px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-brick/15 text-brick-light'
                    : 'text-light-grey/80 hover:text-white hover:bg-white/10'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* CTA */}
        <div className="px-4 pb-4 pt-2 border-t border-white/10">
          <Link
            to="/contact"
            onClick={closeMenu}
            className="block text-center bg-brick text-white text-sm font-semibold px-4 py-3 rounded-lg hover:bg-brick-light transition"
          >
            Talk to us
          </Link>
        </div>

      </aside>

    </header>
  )
}
