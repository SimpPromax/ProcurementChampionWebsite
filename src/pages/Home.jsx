import { useRef, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CutCard from '../components/CutCard'
import { useReveal } from '../hooks/useReveal'

import medalSvg from '../assets/logo-full.svg'

gsap.registerPlugin(ScrollTrigger)

const TYPING_WORDS = ['Integrity', 'Professionalism', 'Continuous improvement', 'Value for Money', 'Compliance', 'Collaboration', 'Accountability']
const TYPING_CONFIG = { typingSpeed: 90, deletingSpeed: 55, pauseDuration: 1400 }

const SERVICES = [
  { n: '01', title: 'Procurement Advisory', desc: 'Plan purchases and make informed decisions that support efficiency, compliance and value for money.' },
  { n: '02', title: 'Strategic Sourcing', desc: 'Identify suppliers, compare options and select goods, works and services that meet your needs.' },
  { n: '03', title: 'Tender Management', desc: 'Tender documents, evaluation criteria, clarifications, bid opening and evaluation — PPADA-aligned.' },
  { n: '04', title: 'Supplier Management', desc: 'Assess, monitor and manage suppliers for reliable delivery and stronger relationships.' },
  { n: '05', title: 'Policies & Processes', desc: 'Procurement manuals, workflows and documentation for consistent, accountable purchasing.' },
  { n: '06', title: 'Contract Management Support', desc: 'Variations, price adjustment, extensions, payment certification, close-out and final accounts.' },
]

const STATS = [
  { value: '20+', label: 'Years of regulatory experience' },
  { value: '10', label: 'Focused procurement services' },
  { value: '2', label: 'Credentialed directors (MCIPS, CFE)' },
  { value: '100%', label: 'Tailored to your organisation' },
]

const CLIENTS = [
  'Government ministries, agencies & counties', 'Contractors, suppliers & service providers',
  'Small and medium-sized businesses', 'Schools, colleges & training institutions',
  'State corporations & public universities', 'Corporates & private companies',
  'Non-governmental organisations', 'Healthcare organisations',
]

const APPROACH = [
  { n: '01', title: 'Understand', desc: 'We listen to your needs and objectives.' },
  { n: '02', title: 'Assess', desc: 'We review your requirements, records and risks, and identify areas for improvement.' },
  { n: '03', title: 'Recommend', desc: 'We develop practical solutions suited to your organisation and the law.' },
  { n: '04', title: 'Support', desc: 'We help implement the agreed solution or assignment.' },
  { n: '05', title: 'Review', desc: 'We review results and recommend further improvements.' },
]

const useTypewriter = (words, { typingSpeed, deletingSpeed, pauseDuration }) => {
  const [displayText, setDisplayText] = useState('')
  const [idx, setIdx] = useState(0)
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    let t, mounted = true
    const tick = () => {
      if (!mounted) return
      const word = words[idx]
      if (typing) {
        if (displayText.length < word.length) {
          t = setTimeout(() => mounted && setDisplayText(word.slice(0, displayText.length + 1)), typingSpeed)
        } else {
          t = setTimeout(() => mounted && setTyping(false), pauseDuration)
        }
      } else {
        if (displayText.length > 0) {
          t = setTimeout(() => mounted && setDisplayText(word.slice(0, displayText.length - 1)), deletingSpeed)
        } else {
          setTyping(true)
          setIdx((p) => (p + 1) % words.length)
        }
      }
    }
    tick()
    return () => { mounted = false; clearTimeout(t) }
  }, [displayText, typing, idx, words, typingSpeed, deletingSpeed, pauseDuration])

  return displayText
}

export default function Home() {
  const heroRef = useRef(null)
  const pageRef = useRef(null)
  const displayText = useTypewriter(TYPING_WORDS, TYPING_CONFIG)

  useGSAP(() => {
    if (!heroRef.current) return
    const tl = gsap.timeline()
    tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' })
      .from('.hero-headline', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.2')
      .from('.hero-sub', { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
      .from('.hero-cta', { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' }, '-=0.2')
      .from('.hero-medal', { scale: 0.8, opacity: 0, rotation: -15, duration: 1.2, ease: 'elastic.out(1, 0.6)' }, 0)
  }, { scope: heroRef })

  useGSAP(() => {
    if (!heroRef.current) return
    gsap.to('.hero-medal-float', { y: -20, duration: 3.5, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 1.5 })
  }, { scope: heroRef })

  useReveal(pageRef)

  return (
    <main ref={pageRef}>
      <Helmet>
        <title>Procurement Champion Consulting Limited | Kenya</title>
        <meta name="description" content="Procurement advisory, compliance and contract support for public entities, contractors and businesses in Kenya." />
      </Helmet>

{/* HERO */}
<section ref={heroRef} className="relative min-h-screen flex items-center bg-navy text-white overflow-hidden">
  <div className="relative z-10 w-full px-6 md:px-10 lg:px-14 py-24">
    <div className="relative z-10 w-full md:w-[65%] lg:w-[68%]">
      <p className="hero-eyebrow text-gold text-xs md:text-sm uppercase tracking-[0.28em] font-semibold mb-6">
        Procurement Champion Consulting Limited
      </p>
      <h1 className="hero-headline font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
        Championing{' '}
        <span className="text-gold inline-block">
          {displayText}
          <span className="animate-pulse">|</span>
        </span>
        <br />
        in public procurement.
      </h1>
      <p className="hero-sub mt-8 max-w-2xl text-lg md:text-xl text-white/75 leading-relaxed">
        Practical procurement. Better value. Stronger results. Advisory,
        compliance and contract support for public entities, contractors
        and businesses in Kenya.
      </p>

      {/* CTA: stacked full-width on mobile, side-by-side on sm+ */}
      <div className="hero-cta mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-3">
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto bg-brick text-white px-7 py-4 sm:py-3.5 rounded-lg font-semibold hover:bg-brick-light active:scale-[0.98] transition-all"
        >
          Book a Consultation <span aria-hidden="true">→</span>
        </Link>
        <Link
          to="/services"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto border border-white/30 text-white px-7 py-4 sm:py-3.5 rounded-lg font-semibold hover:border-gold hover:text-gold active:scale-[0.98] transition-all"
        >
          Explore Services
        </Link>
      </div>
    </div>
  </div>

  {/* LOGO — absolute at all sizes; behind text on mobile, spaced on the right on desktop */}
  <div
    className="
      absolute z-0 pointer-events-none
      right-0 top-1/2 -translate-y-1/2 translate-x-1/4
      md:translate-x-0
      opacity-20 md:opacity-90
    "
    aria-hidden="true"
  >
    <div className="hero-medal-float">
      <img
        src={medalSvg}
        alt=""
        className="hero-medal h-auto drop-shadow-2xl
                   w-[220px] sm:w-[280px]
                   md:w-[340px] lg:w-[420px] xl:w-[500px]"
      />
    </div>
  </div>

  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" aria-hidden="true" />
</section>

      {/* INTRO */}
      <section className="bg-light-grey py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="grid md:grid-cols-12 gap-10 md:gap-16">
            <div className="md:col-span-5 reveal">
              <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">About the firm</p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-navy leading-tight">
                A Kenyan firm led by people who helped write the rules.
              </h2>
              <span className="accent-line mt-6" aria-hidden="true" />
            </div>
            <div className="md:col-span-7 reveal">
              <div className="space-y-5 text-navy/75 leading-relaxed text-lg">
                <p>Procurement Champion Consulting Limited helps organisations strengthen their procurement processes, make informed purchasing decisions and achieve value for money.</p>
                <p>We are led by procurement professionals with more than twenty years' experience in public procurement regulation, compliance monitoring and contract management — including senior roles at the Public Procurement Regulatory Authority.</p>
                <p>We support public entities, contractors, suppliers and businesses with sourcing, tender preparation and evaluation, contract administration, compliance reviews, claims and disputes, and training.</p>
              </div>
              <Link to="/about" className="inline-flex items-center gap-2 mt-8 text-brick font-semibold hover:gap-3 transition-all">
                More about us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
            <div className="reveal max-w-2xl">
              <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Services</p>
              <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-navy leading-tight">
                Practical support for better procurement.
              </h2>
            </div>
            <div className="reveal">
              <Link to="/services" className="inline-flex items-center gap-2 text-brick font-semibold hover:gap-3 transition-all">
                View all 10 services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((s, i) => (
              <CutCard key={s.n} size="sm" reveal revealDelay={i * 0.05} className="group bg-light-grey p-7" borderColor="rgba(32,43,77,0.10)">
                <div className="flex items-center justify-between mb-5">
                  <span className="w-10 h-10 rounded-full bg-navy text-white font-heading font-bold flex items-center justify-center text-sm group-hover:bg-brick transition-colors">{s.n}</span>
                  <span className="text-xs uppercase tracking-widest text-navy/40 font-semibold">Service</span>
                </div>
                <h3 className="font-heading font-bold text-lg text-navy">{s.title}</h3>
                <p className="mt-3 text-sm text-navy/65 leading-relaxed">{s.desc}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="relative bg-navy text-white py-20 md:py-24 overflow-hidden">
        <div className="absolute right-0 top-0 opacity-[0.03] pointer-events-none">
          <img src={medalSvg} alt="" className="w-[500px] h-auto translate-x-1/4 -translate-y-1/4" />
        </div>
        <div className="relative w-full px-6 md:px-10 lg:px-14 z-10">
          <div className="reveal max-w-2xl mb-12">
            <p className="text-gold text-xs font-semibold uppercase tracking-[0.28em] mb-4">At a glance</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight">Our work in numbers.</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10">
            {STATS.map((s, i) => (
              <div key={s.label} className="reveal" style={{ '--reveal-delay': `${i * 0.06}s` }}>
                <p className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-gold leading-none">{s.value}</p>
                <p className="mt-3 text-sm md:text-base text-white/70 leading-snug">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CLIENTS */}
      <section className="bg-light-grey py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="reveal max-w-2xl mb-12">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Who we serve</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-navy leading-tight">Trusted across Kenya's public and private sectors.</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CLIENTS.map((c, i) => (
              <CutCard key={c} size="sm" reveal revealDelay={i * 0.04} className="bg-white px-5 py-4 text-sm font-medium text-navy/80" borderColor="rgba(32,43,77,0.10)">
                {c}
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="reveal max-w-2xl mb-12">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Our approach</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-navy leading-tight">How we work with you.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {APPROACH.map((a, i) => (
              <CutCard key={a.n} size="sm" reveal revealDelay={i * 0.05} className="bg-light-grey p-6" borderColor="rgba(32,43,77,0.10)">
                <span className="w-10 h-10 rounded-full bg-navy text-white font-heading font-bold flex items-center justify-center text-sm">{a.n}</span>
                <h3 className="font-heading font-bold text-lg text-navy mt-4">{a.title}</h3>
                <p className="mt-2 text-navy/60 text-sm leading-relaxed">{a.desc}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* QUOTE */}
      <section className="relative bg-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-0 bottom-0 right-0 w-2/5"
            style={{
              backgroundImage:
                'linear-gradient(115deg, transparent 55%, rgba(32,43,77,0.92) 55%, rgba(32,43,77,0.92) 68%, transparent 68%), ' +
                'linear-gradient(115deg, transparent 69%, rgba(179,61,50,0.92) 69%, rgba(179,61,50,0.92) 76%, transparent 76%)',
            }}
          />
        </div>
        <div className="relative w-full px-6 md:px-10 lg:px-14 z-10">
          <div className="max-w-2xl">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4 reveal">Our commitment</p>
            <blockquote className="reveal">
              <p className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-navy leading-snug">
                "Procurement should support an organisation's objectives, promote accountability and contribute to lasting value."
              </p>
              <footer className="mt-6 text-sm text-navy/60">— Procurement Champion Consulting Limited</footer>
            </blockquote>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="bg-navy-deep text-white py-20 md:py-24 relative overflow-hidden">
        <div className="relative w-full px-6 md:px-10 lg:px-14">
          <div className="max-w-3xl">
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl leading-tight reveal">Let's work together.</h2>
            <p className="mt-5 text-lg text-white/70 max-w-2xl reveal">Whether you need procurement advice, support with a tender, a compliance review, or help with a contract claim or dispute — we're ready.</p>
            <div className="mt-9 flex flex-wrap gap-3 reveal">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-navy font-semibold px-7 py-3.5 rounded-lg hover:bg-gold-light transition-colors">Book a Consultation</Link>
              <a href="tel:+254712213017" className="inline-flex items-center gap-2 border border-white/30 text-white px-7 py-3.5 rounded-lg font-semibold hover:border-gold hover:text-gold transition-colors">+254 712 213 017</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}