import { useState, useCallback, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import CutCard from '../components/CutCard'
import { useReveal } from '../hooks/useReveal'

const SERVICES = ['Procurement Advisory', 'Strategic Sourcing', 'Tender Management', 'Supplier Management', 'Policies & Processes', 'Contract Management Support', 'Compliance, Audit & Investigations', 'Disputes, Claims & Expert Opinions', 'Supply Chain Advisory', 'Training & Capacity Building']
const initialForm = { name: '', email: '', phone: '', org: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState(null)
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

  const validate = useCallback(() => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Please share a brief'
    return e
  }, [form])

  const handleChange = (ev) => {
    const { name, value } = ev.target
    setForm((p) => ({ ...p, [name]: value }))
    setErrors((p) => {
      if (!p[name]) return p
      const next = { ...p }
      delete next[name]
      return next
    })
  }

  const handleSubmit = async (ev) => {
    ev.preventDefault()
    const v = validate()
    if (Object.keys(v).length) { setErrors(v); return }
    setSubmitting(true)
    setStatus(null)
    try {
      await new Promise((r) => setTimeout(r, 1200))
      setStatus({ type: 'success', message: 'Message sent. We will be in touch shortly.' })
      setForm(initialForm)
      setErrors({})
    } catch {
      setStatus({ type: 'error', message: 'Could not send. Please try again or call us.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main ref={pageRef}>
      <Helmet><title>Contact | Procurement Champion</title></Helmet>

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
            <p className="hero-eyebrow text-gold text-xs md:text-sm uppercase tracking-[0.28em] font-semibold mb-6">Contact</p>
            <h1 className="hero-headline font-heading font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.05]">Let's work together.</h1>
            <p className="hero-sub mt-8 max-w-2xl text-lg md:text-xl text-white/75 leading-relaxed">
              Advice, a tender, a compliance review, a contract claim — tell us what you need and we'll respond with a practical next step.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-light-grey py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          {/* ONE outer card wrapping both columns */}
          <CutCard
            reveal
            className="bg-white p-8 md:p-10"
            borderColor="rgba(32,43,77,0.10)"
          >
            <div className="grid lg:grid-cols-5 gap-10 items-stretch">
              {/* ── LEFT: contact info (no inner cards, just divided rows) ── */}
              <div className="lg:col-span-2 flex flex-col divide-y divide-navy/10">
                <div className="pb-5">
                  <p className="text-xs uppercase tracking-widest text-brick font-semibold mb-2">Office</p>
                  <p className="text-navy/75 text-sm leading-relaxed">
                    Agip House, Haile Selassie Avenue<br />
                    P.O. Box 45262-00100 GPO, Nairobi
                  </p>
                </div>

                <div className="py-5">
                  <p className="text-xs uppercase tracking-widest text-brick font-semibold mb-2">Phone</p>
                  <p className="text-navy/75 text-sm">
                    <a href="tel:+254712213017" className="hover:text-brick">+254 712 213 017</a><br />
                    <a href="tel:+254720793024" className="hover:text-brick">+254 720 793 024</a>
                  </p>
                </div>

                <div className="py-5">
                  <p className="text-xs uppercase tracking-widest text-brick font-semibold mb-2">Email</p>
                  <p className="text-navy/75 text-sm break-all">
                    <a href="mailto:info@procurementchamps.co.ke" className="hover:text-brick">
                      info@procurementchamps.co.ke
                    </a>
                  </p>
                </div>

                <div className="pt-5">
                  <p className="text-xs uppercase tracking-widest text-brick font-semibold mb-2">References</p>
                  <p className="text-navy/75 text-sm leading-relaxed">
                    Further client references are available on request.
                  </p>
                </div>
              </div>

              {/* ── RIGHT: the form (plain div, not its own card) ── */}
              <div className="lg:col-span-3 lg:border-l lg:border-navy/10 lg:pl-10">
                <h2 className="font-heading font-bold text-2xl text-navy mb-2">Send us a message</h2>
                <p className="text-sm text-navy/50 mb-6">Fields marked * are required.</p>

                {status && (
                  <div
                    role="alert"
                    aria-live="polite"
                    className={`mb-5 p-4 rounded-xl text-sm ${
                      status.type === 'success'
                        ? 'bg-green-50 text-green-700 border border-green-200'
                        : 'bg-red-50 text-red-700 border border-red-200'
                    }`}
                  >
                    {status.message}
                  </div>
                )}

                <form onSubmit={handleSubmit} noValidate>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-navy/80 mb-1.5">Full Name *</label>
                      <input
                        id="name" name="name" value={form.name} onChange={handleChange} disabled={submitting}
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'name-error' : undefined}
                        className={`w-full px-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-brick focus:border-transparent ${
                          errors.name ? 'border-red-500 bg-red-50' : 'border-navy/15'
                        }`}
                      />
                      {errors.name && <p id="name-error" className="mt-1 text-sm text-red-600">{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-navy/80 mb-1.5">Email *</label>
                      <input
                        id="email" name="email" type="email" value={form.email} onChange={handleChange} disabled={submitting}
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={`w-full px-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-brick focus:border-transparent ${
                          errors.email ? 'border-red-500 bg-red-50' : 'border-navy/15'
                        }`}
                      />
                      {errors.email && <p id="email-error" className="mt-1 text-sm text-red-600">{errors.email}</p>}
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-medium text-navy/80 mb-1.5">Phone</label>
                      <input
                        id="phone" name="phone" value={form.phone} onChange={handleChange} disabled={submitting}
                        className="w-full px-4 py-2.5 rounded-lg border border-navy/15 focus:ring-2 focus:ring-brick focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label htmlFor="org" className="block text-sm font-medium text-navy/80 mb-1.5">Organisation</label>
                      <input
                        id="org" name="org" value={form.org} onChange={handleChange} disabled={submitting}
                        className="w-full px-4 py-2.5 rounded-lg border border-navy/15 focus:ring-2 focus:ring-brick focus:border-transparent"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="service" className="block text-sm font-medium text-navy/80 mb-1.5">Service of interest</label>
                      <select
                        id="service" name="service" value={form.service} onChange={handleChange} disabled={submitting}
                        className="w-full px-4 py-2.5 rounded-lg border border-navy/15 focus:ring-2 focus:ring-brick focus:border-transparent bg-white"
                      >
                        <option value="">Select a service (optional)</option>
                        {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label htmlFor="message" className="block text-sm font-medium text-navy/80 mb-1.5">How can we help? *</label>
                      <textarea
                        id="message" name="message" rows={5} value={form.message} onChange={handleChange} disabled={submitting}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? 'message-error' : undefined}
                        className={`w-full px-4 py-2.5 rounded-lg border focus:ring-2 focus:ring-brick focus:border-transparent ${
                          errors.message ? 'border-red-500 bg-red-50' : 'border-navy/15'
                        }`}
                      />
                      {errors.message && <p id="message-error" className="mt-1 text-sm text-red-600">{errors.message}</p>}
                    </div>
                  </div>

                  <button
                    type="submit" disabled={submitting}
                    className={`mt-6 inline-flex items-center gap-2 bg-brick text-white px-6 py-3 rounded-lg font-semibold transition-all ${
                      submitting ? 'opacity-70 cursor-not-allowed' : 'hover:bg-brick-light'
                    }`}
                  >
                    {submitting ? 'Sending…' : 'Send message'}
                  </button>
                </form>
              </div>
            </div>
          </CutCard>
        </div>
      </section>
    </main>
  )
}