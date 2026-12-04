import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import CutCard from '../components/CutCard'
import { useReveal } from '../hooks/useReveal'

// Map each service number to a Font Awesome icon
const SERVICE_ICONS = {
  '01': 'fa-clipboard-list',        // Procurement Advisory
  '02': 'fa-magnifying-glass-chart', // Strategic Sourcing
  '03': 'fa-file-signature',        // Tender Management
  '04': 'fa-handshake',             // Supplier Management
  '05': 'fa-sitemap',               // Policies & Processes
  '06': 'fa-file-contract',         // Contract Management
  '07': 'fa-shield-halved',         // Compliance, Audit & Investigations
  '08': 'fa-scale-balanced',        // Disputes, Claims & Expert Opinions
  '09': 'fa-truck-fast',            // Supply Chain Advisory
  '10': 'fa-graduation-cap',        // Training & Capacity Building
}

const GROUPS = [
  {
    id: 'advisory', label: 'Advisory & Sourcing',
    services: [
      { n: '01', title: 'Procurement Advisory', desc: 'We help organisations strengthen procurement practice, plan purchases and make informed decisions that support efficiency, compliance and value for money.' },
      { n: '02', title: 'Strategic Sourcing', desc: 'We help clients identify potential suppliers, compare options and select goods, works and services that meet their requirements.' },
      { n: '05', title: 'Policies & Processes', desc: 'We develop and improve procurement policies, manuals, workflows and documentation for consistent and accountable purchasing.' },
      { n: '09', title: 'Supply Chain Advisory', desc: 'We review supply chain processes and advise on purchasing, inventory planning, asset disposal and supplier coordination.' },
    ],
  },
  {
    id: 'tender', label: 'Tendering & Contracts',
    services: [
      { n: '03', title: 'Tender Management', desc: 'We prepare tender documents and evaluation criteria, support clarifications and tender opening, and review and evaluate bids, in line with the Act, the Regulations and PPRA standard tender documents.' },
      { n: '04', title: 'Supplier Management', desc: 'We help clients identify, assess and manage suppliers, supporting reliable delivery and stronger supplier relationships.' },
      { n: '06', title: 'Contract Management Support', desc: 'We support contract documentation and administration: variations, price adjustment, extensions of time, payment certification, close-out and final accounts.' },
    ],
  },
  {
    id: 'compliance', label: 'Compliance, Disputes & Training',
    services: [
      { n: '07', title: 'Compliance, Audit & Investigations', desc: 'We review procurement processes against the law, carry out procurement audits and compliance assessments, and investigate complaints and irregularities.' },
      { n: '08', title: 'Disputes, Claims & Expert Opinions', desc: 'We support requests for review, contract claims and arbitration with procurement analysis, professional opinions, witness statements and affidavits.' },
      { n: '10', title: 'Training & Capacity Building', desc: 'We train procurement teams, management and boards on procurement planning, tendering, evaluation, contract management and compliance.' },
    ],
  },
]

export default function Services() {
  const heroRef = useRef(null)
  const pageRef = useRef(null)

  useGSAP(() => {
    if (!heroRef.current) return
    const tl = gsap.timeline()
    tl.from('.hero-eyebrow', { y: 20, opacity: 0, duration: 0.5, ease: 'power2.out' })
      .from('.hero-headline', { y: 30, opacity: 0, duration: 0.8, ease: 'power3.out' }, '-=0.2')
      .from('.hero-sub', { y: 20, opacity: 0, duration: 0.6, ease: 'power2.out' }, '-=0.3')
  }, { scope: heroRef })

  useReveal(pageRef)

  return (
    <main ref={pageRef}>
      <Helmet><title>Services | Procurement Champion</title></Helmet>

      {/* HERO */}
      <section ref={heroRef} className="relative bg-navy text-white pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-0 bottom-0 right-0 w-full"
            style={{
              backgroundImage:
                'linear-gradient(90deg, transparent 55%, rgba(179,61,50,0.9) 55%, rgba(179,61,50,0.9) 62%, transparent 62%), ' +
                'linear-gradient(90deg, transparent 64%, rgba(244,246,250,0.06) 64%, rgba(244,246,250,0.06) 68%, transparent 68%)',
            }}
          />
        </div>
        <div className="relative w-full px-6 md:px-10 lg:px-14 z-10">
          <div className="max-w-3xl">
            <p className="hero-eyebrow text-gold text-xs md:text-sm uppercase tracking-[0.28em] font-semibold mb-6">Our services</p>
            <h1 className="hero-headline font-heading font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.05]">
              Practical support for better procurement.
            </h1>
            <p className="hero-sub mt-8 max-w-2xl text-lg md:text-xl text-white/75 leading-relaxed">
              Ten focused services that help you plan, tender, contract and defend with confidence — tailored to your organisation, your risks and Kenyan procurement law.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICE GROUPS */}
      {GROUPS.map((group, gi) => (
        <section key={group.id} id={group.id} className={`py-20 md:py-24 ${gi % 2 === 0 ? 'bg-light-grey' : 'bg-white'}`}>
          <div className="w-full px-6 md:px-10 lg:px-14">
            <div className="flex items-baseline gap-4 mb-10 reveal">
              <span className="text-xs font-bold text-brick tracking-widest">{String(gi + 1).padStart(2, '0')}</span>
              <span className="flex-1 h-px bg-navy/10" />
              <span className="text-xs uppercase tracking-widest text-navy/40 font-semibold">{group.label}</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-5 cards-equal">
              {group.services.map((s, i) => (
                <CutCard key={s.n} reveal revealDelay={i * 0.06} className="bg-white p-7" borderColor="rgba(32,43,77,0.10)">
                  <i
                    className={`fa-solid ${SERVICE_ICONS[s.n]} text-brick text-xl`}
                    aria-hidden="true"
                  />
                  <h3 className="font-heading font-bold text-lg text-navy mt-3">{s.title}</h3>
                  <p className="mt-3 text-navy/65 text-sm leading-relaxed">{s.desc}</p>
                  <Link to="/contact" className="inline-flex items-center gap-2 mt-5 text-brick text-sm font-semibold hover:gap-3 transition-all">
                    Enquire <span aria-hidden="true">→</span>
                  </Link>
                </CutCard>
              ))}
            </div>
          </div>
        </section>
      ))}

      {/* FINAL CTA */}
      <section className="relative bg-navy-deep text-white py-20 overflow-hidden">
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
          <div className="max-w-3xl">
            <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight reveal">Not sure what you need?</h2>
            <p className="mt-4 text-white/70 text-lg reveal">Tell us what you're working on. We'll help you scope the right engagement.</p>
            <div className="mt-8 flex flex-wrap gap-3 reveal">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-gold text-navy font-semibold px-6 py-3.5 rounded-lg hover:bg-gold-light transition-colors">Talk to us</Link>
              <a href="tel:+254712213017" className="inline-flex items-center gap-2 border border-white/30 text-white px-6 py-3.5 rounded-lg font-semibold hover:border-gold hover:text-gold transition-colors">+254 712 213 017</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}