import { Link } from 'react-router-dom'
import medalIcon from '../assets/logo-full.svg'

const QUICK_LINKS = [
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Contact', to: '/contact' },
]

const SERVICE_LINKS = [
  { label: 'Procurement Advisory', to: '/services#advisory' },
  { label: 'Tender Management', to: '/services#tender' },
  { label: 'Compliance & Audit', to: '/services#compliance' },
  { label: 'Contract Management', to: '/services#contract' },
  { label: 'Disputes & Claims', to: '/services#disputes' },
  { label: 'Training', to: '/services#training' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-navy-deep text-light-grey/80 overflow-hidden">
      {/* Ribbon Motif (bottom right for depth) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div
          className="absolute bottom-0 right-0 w-[60%] h-[150%] opacity-10"
          style={{
            backgroundImage:
              'linear-gradient(115deg, transparent 50%, #B33D32 50%, #B33D32 60%, transparent 60%), ' +
              'linear-gradient(115deg, transparent 62%, #F4F6FA 62%, #F4F6FA 74%, transparent 74%)',
            transform: 'translateX(20%) translateY(20%)',
          }}
        />
      </div>

      <div className="relative w-full px-6 md:px-10 lg:px-14 z-10">
        <div className="grid gap-10 md:grid-cols-12 py-14 md:py-20">
          {/* Brand Section */}
          <div className="md:col-span-4 text-center md:text-left">
            <Link to="/" className="flex items-center justify-center md:justify-start gap-3 mb-5">
              <img
                src={medalIcon}
                alt="Procurement Champion Logo"
                className="w-10 h-10 md:w-12 md:h-12 object-contain shrink-0"
              />
              <span className="font-heading font-bold leading-tight text-left">
                <span className="block text-base md:text-lg text-white">
                  Procurement <span className="text-brick-light">Champion</span>
                </span>
                <span className="block text-[11px] tracking-[0.22em] text-light-grey/60 font-semibold mt-0.5">
                  CONSULTING LIMITED
                </span>
              </span>
            </Link>

            <p className="text-sm text-light-grey/60 leading-relaxed max-w-sm mx-auto md:mx-0">
              Practical procurement. Better value. Stronger results. Advisory, compliance and contract support for public entities, contractors and businesses in Kenya.
            </p>

            <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-2">
              {['MCIPS', 'CFE', 'KISM', 'Ex-PPRA'].map((tag) => (
                <span key={tag} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-light-grey/80">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Link columns: 2-up on mobile with centered content, 3-col on desktop */}
          <div className="md:col-span-8 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 md:gap-x-8 justify-items-center md:justify-items-start">
            {/* Quick Links */}
            <div className="text-center md:text-left">
              <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-gold mb-4">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                {QUICK_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-light-grey/60 hover:text-gold transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="text-center md:text-left">
              <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-gold mb-4">Services</h4>
              <ul className="space-y-2.5 text-sm">
                {SERVICE_LINKS.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-light-grey/60 hover:text-gold transition-colors">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Get in Touch — centered when alone on mobile, single column on desktop */}
            <div className="col-span-2 md:col-span-1 text-center md:text-left">
              <h4 className="text-xs font-bold uppercase tracking-[0.22em] text-gold mb-4">Get in Touch</h4>
              <ul className="space-y-3 text-sm text-light-grey/60">
                <li>Agip House, Haile Selassie Avenue, Nairobi</li>
                <li>
                  <a href="tel:+254712213017" className="hover:text-gold">+254 712 213 017</a> /{' '}
                  <a href="tel:+254720793024" className="hover:text-gold">+254 720 793 024</a>
                </li>
                <li>
                  <a href="mailto:info@procurementchamps.co.ke" className="hover:text-gold break-all">
                    info@procurementchamps.co.ke
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-5 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-light-grey/40 text-center md:text-left">
          <p>© {year} Procurement Champion Consulting Limited.</p>
          <p className="flex flex-wrap justify-center md:justify-start items-center gap-x-3 gap-y-1">
            <span>Company No. PVT-OD1KZ8YM</span>
            <span>·</span>
            <span>KRA PIN P052477802G</span>
          </p>
        </div>
      </div>
    </footer>
  )
}