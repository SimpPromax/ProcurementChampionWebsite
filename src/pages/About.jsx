import { Helmet } from 'react-helmet-async'
import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import CutCard from '../components/CutCard'
import { useReveal } from '../hooks/useReveal'

const VALUES = [
  { title: 'Integrity', desc: 'Honesty, transparency and ethical conduct in every assignment.' },
  { title: 'Professionalism', desc: 'Care, competence and respect in the way we work.' },
  { title: 'Accountability', desc: 'Responsibility and clear, well-documented processes.' },
  { title: 'Value for money', desc: 'Quality, cost, reliability and long-term value.' },
  { title: 'Collaboration', desc: 'Listening and working closely with clients and partners.' },
  { title: 'Confidentiality', desc: 'Client information is protected and used only for the assignment.' },
  { title: 'Continuous improvement', desc: 'Finding better ways to strengthen procurement practice.' },
]

const APPROACH = [
  { n: '01', title: 'Understand', desc: 'We listen to your needs and objectives.' },
  { n: '02', title: 'Assess', desc: 'We review your requirements, records and risks, and identify areas for improvement.' },
  { n: '03', title: 'Recommend', desc: 'We develop practical solutions suited to your organisation and the law.' },
  { n: '04', title: 'Support', desc: 'We help implement the agreed solution or assignment.' },
  { n: '05', title: 'Review', desc: 'We review results and recommend further improvements.' },
]

const WHY_US = [
  { n: '01', title: 'Regulatory insight', desc: "Our team brings first-hand experience of how Kenya's procurement regulator applies the law." },
  { n: '02', title: 'Practical solutions', desc: 'Clear, achievable advice suited to your organisation.' },
  { n: '03', title: 'Client-focused service', desc: 'We listen to your needs and tailor our support to your goals.' },
  { n: '04', title: 'Commitment to value', desc: 'We consider quality, cost, reliability and long-term value.' },
  { n: '05', title: 'Ethical and confidential', desc: 'We champion fair, transparent procurement and protect your information.' },
  { n: '06', title: 'Flexible support', desc: 'For single assignments, disputes and wider procurement reform.' },
]

const LEADERS = [
  {
    name: 'Peter Mugo Wangai',
    creds: 'MCIPS, CFE',
    role: 'Director & Lead Consultant',
    bio: "Procurement and supply chain professional with more than twenty years' experience in public procurement regulation, compliance monitoring, procurement audits, investigations and contract management. At the Public Procurement Regulatory Authority and its predecessor, the Public Procurement Oversight Authority (2007 to 2025), he served as Principal Compliance Officer, Acting Manager, Compliance, Deputy Director, Pre-Bid Process Compliance, and Regional Offices Coordinator. Earlier he was a Procurement Officer at the National Treasury. He took part in drafting the Public Procurement and Disposal Act, 2005 and its 2006 Regulations, and served on the technical committee for the MAP II assessment of Kenya's public procurement system.",
    qualifications: 'Master of Procurement and Logistics (JKUAT); BA Economics and Geography (University of Nairobi); Graduate Diploma in Purchasing and Supply (CIPS). Member of CIPS (MCIPS); Certified Fraud Examiner (CFE); member of the Kenya Institute of Supplies Management.',
  },
  {
    name: 'Towett Kipkoech Evans',
    creds: '',
    role: 'Managing Director',
    bio: 'Procurement and supply chain professional with experience in public procurement, administrative review processes, tendering and contract monitoring. At the Public Procurement Regulatory Authority (2022 to 2023), as an intern and then Assistant Officer, Procurement, he handled requests for review before the Public Procurement Administrative Review Board, case management and updates to the Public Procurement Information Portal. As Property Management Officer at Enginfil Company Limited (2023 to 2026) he prepared tender and quotation documents, evaluated suppliers and monitored service contracts.',
    qualifications: 'Logistics and Supply Chain Management, Jaramogi Oginga Odinga University of Science and Technology. Member of the Kenya Institute of Supplies Management. Proficient in e-GP Kenya, IFMIS, SAP and Oracle.',
  },
]

export default function About() {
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
      <Helmet><title>About | Procurement Champion</title></Helmet>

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
            <p className="hero-eyebrow text-gold text-xs md:text-sm uppercase tracking-[0.28em] font-semibold mb-6">About us</p>
            <h1 className="hero-headline font-heading font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.05]">Championing better procurement decisions.</h1>
            <p className="hero-sub mt-8 max-w-2xl text-lg md:text-xl text-white/75 leading-relaxed">
              A Kenyan firm helping organisations strengthen procurement processes, make informed purchasing decisions and achieve value for money.
            </p>
          </div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="bg-light-grey py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5 reveal">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Our purpose</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy leading-tight">
              To simplify procurement and help our clients obtain the right goods, works and services.
            </h2>
            <span className="accent-line mt-6" aria-hidden="true" />
          </div>
          <div className="md:col-span-7">
            <CutCard reveal className="bg-white p-8" borderColor="rgba(32,43,77,0.10)">
              <h3 className="font-heading font-bold text-xl text-navy mb-4">Who we are</h3>
              <p className="text-navy/70 leading-relaxed">
                Procurement Champion Consulting Limited is led by procurement professionals with more than twenty years' experience in public procurement regulation, compliance monitoring and contract management — including senior roles at the Public Procurement Regulatory Authority. We understand the Public Procurement and Asset Disposal Act, 2015, its Regulations and the way procuring entities, bidders and contractors actually apply them.
              </p>
              <p className="mt-4 text-navy/70 leading-relaxed">
                We support public entities, contractors, suppliers and businesses with sourcing, tender preparation and evaluation, contract administration, compliance reviews, claims and disputes, and training. Our approach is practical and tailored to each client's needs.
              </p>
            </CutCard>
          </div>
        </div>
      </section>

      {/* VISION / MISSION */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14 grid md:grid-cols-2 gap-6 cards-equal">
          <div className="rounded-2xl bg-navy text-white p-10 reveal">
            <p className="text-gold text-xs font-semibold uppercase tracking-[0.28em] mb-4">Vision</p>
            <p className="text-2xl leading-relaxed">To be a trusted procurement and supply chain consultancy, recognised for championing value, professionalism and sustainable business success.</p>
          </div>
          <div className="rounded-2xl bg-brick text-white p-10 reveal">
            <p className="text-white/70 text-xs font-semibold uppercase tracking-[0.28em] mb-4">Mission</p>
            <p className="text-2xl leading-relaxed">To help organisations make informed procurement decisions through practical advisory services, efficient processes, sound compliance and strong supplier relationships.</p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="relative bg-light-grey py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-[0.04]" aria-hidden="true">
          <div
            className="absolute top-0 bottom-0 right-0 w-2/3"
            style={{
              backgroundImage:
                'linear-gradient(115deg, transparent 55%, rgba(32,43,77,1) 55%, rgba(32,43,77,1) 68%, transparent 68%), ' +
                'linear-gradient(115deg, transparent 69%, rgba(179,61,50,1) 69%, rgba(179,61,50,1) 76%, transparent 76%)',
            }}
          />
        </div>
        <div className="relative w-full px-6 md:px-10 lg:px-14 z-10">
          <div className="max-w-2xl mb-10 reveal">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Core values</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy">Seven principles that shape every assignment.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 cards-equal">
            {VALUES.map((v, i) => (
              <CutCard key={v.title} size="sm" reveal revealDelay={i * 0.05} className="bg-white p-7" borderColor="rgba(32,43,77,0.10)">
                <h3 className="font-heading font-bold text-lg text-navy">{v.title}</h3>
                <p className="mt-2 text-navy/60 text-sm leading-relaxed">{v.desc}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* OUR APPROACH */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl mb-10 reveal">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Our approach</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy">A clear, five-step way of working.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5 cards-equal">
            {APPROACH.map((a, i) => (
              <CutCard key={a.n} size="sm" reveal revealDelay={i * 0.05} className="bg-white p-6" borderColor="rgba(32,43,77,0.10)">
                <span className="w-10 h-10 rounded-full bg-navy text-white font-heading font-bold flex items-center justify-center text-sm">{a.n}</span>
                <h3 className="font-heading font-bold text-lg text-navy mt-4">{a.title}</h3>
                <p className="mt-2 text-navy/60 text-sm leading-relaxed">{a.desc}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-light-grey py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl mb-10 reveal">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Why choose us</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy">Six reasons clients work with us.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 cards-equal">
            {WHY_US.map((w, i) => (
              <CutCard key={w.n} size="sm" reveal revealDelay={i * 0.05} className="bg-white p-7" borderColor="rgba(32,43,77,0.10)">
                <span className="text-xs font-bold text-brick tracking-widest">{w.n}</span>
                <h3 className="font-heading font-bold text-lg text-navy mt-2">{w.title}</h3>
                <p className="mt-2 text-navy/60 text-sm leading-relaxed">{w.desc}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl mb-10 reveal">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Leadership</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy">Led by people who helped write the rules.</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6 cards-equal">
            {LEADERS.map((p, i) => (
              <CutCard key={p.name} reveal revealDelay={i * 0.08} className="bg-light-grey p-8" borderColor="rgba(32,43,77,0.10)">
                <h3 className="font-heading font-bold text-xl text-navy">{p.name}</h3>
                <p className="text-brick text-sm font-semibold mt-0.5">{p.role}{p.creds && ` · ${p.creds}`}</p>
                <p className="mt-4 text-navy/70 text-sm leading-relaxed">{p.bio}</p>
                <p className="mt-4 text-navy/60 text-xs leading-relaxed"><span className="font-semibold text-navy/80">Qualifications:</span> {p.qualifications}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* SELECTED CLIENTS */}
      <section className="bg-light-grey py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl mb-10 reveal">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Selected clients</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy">A selection of the organisations we have supported.</h2>
            <p className="mt-4 text-navy/60 text-sm">Client details are shared only with each client's consent.</p>
          </div>
          <CutCard reveal className="bg-white p-8" borderColor="rgba(32,43,77,0.10)">
            <h3 className="font-heading font-bold text-xl text-navy">Tulsi Construction Limited</h3>
            <p className="text-brick text-sm font-semibold mt-0.5">Building, civil and general contractor, Nairobi</p>
            <p className="mt-4 text-navy/70 text-sm leading-relaxed">
              Procurement and contract administration advisory on a public building contract: review of the contract and project record, professional opinion, risk assessment and support to the client's legal team.
            </p>
          </CutCard>
          <p className="mt-6 text-navy/50 text-sm reveal">Further client references are available on request.</p>
        </div>
      </section>

      {/* REGULATORY KNOW-HOW */}
      <section className="bg-white py-20 md:py-28">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <div className="max-w-2xl mb-10 reveal">
            <p className="text-brick text-xs font-semibold uppercase tracking-[0.28em] mb-4">Our regulatory know-how</p>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-navy">Grounded in Kenya's procurement framework.</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 cards-equal">
            {[
              ['Public Procurement and Asset Disposal Act, 2015', 'and the Public Procurement and Asset Disposal Regulations, 2020'],
              ['PPRA standard tender documents', 'for goods, works and services'],
              ['Electronic procurement', 'e-GP Kenya and the Public Procurement Information Portal'],
              ['Review and disputes', 'requests for review before the Review Board, contract claims and arbitration'],
              ['Asset disposal', 'planning, valuation-based disposal methods and records'],
            ].map(([title, desc], i) => (
              <CutCard key={title} size="sm" reveal revealDelay={i * 0.05} className="bg-white p-6" borderColor="rgba(32,43,77,0.10)">
                <h3 className="font-heading font-bold text-base text-navy">{title}</h3>
                <p className="mt-2 text-navy/60 text-sm leading-relaxed">{desc}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>

      {/* AT A GLANCE */}
      <section className="bg-navy-deep text-white py-20">
        <div className="w-full px-6 md:px-10 lg:px-14">
          <h2 className="font-heading font-bold text-2xl mb-8 reveal">At a glance</h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 text-sm cards-equal">
            {[
              ['Registered name', 'Procurement Champion Consulting Limited'],
              ['Company number', 'PVT-OD1KZ8YM'],
              ['Incorporated', '8 October 2025'],
              ['KRA PIN', 'P052477802G'],
              ['Tax compliance', 'Valid to 15 October 2027'],
              ['Office', 'Agip House, Haile Selassie Avenue, Nairobi'],
            ].map(([l, v], i) => (
              <CutCard key={l} size="sm" reveal revealDelay={i * 0.05} className="bg-white/5 p-4" borderColor="rgba(255,255,255,0.15)">
                <p className="text-xs uppercase tracking-widest text-gold font-semibold">{l}</p>
                <p className="mt-1 text-white/80">{v}</p>
              </CutCard>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}