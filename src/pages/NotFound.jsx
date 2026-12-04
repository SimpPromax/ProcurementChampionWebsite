import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <>
      <Helmet><title>Page not found | Procurement Champion</title></Helmet>

      <section className="relative min-h-[75vh] bg-light-grey flex items-center overflow-hidden">
        {/* Ribbon Motif */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div
            className="absolute top-0 bottom-0 right-0 w-2/5"
            style={{
              backgroundImage:
                'linear-gradient(115deg, transparent 55%, rgba(32,43,77,0.9) 55%, rgba(32,43,77,0.9) 68%, transparent 68%), ' +
                'linear-gradient(115deg, transparent 69%, rgba(179,61,50,0.9) 69%, rgba(179,61,50,0.9) 76%, transparent 76%)',
            }}
          />
        </div>

        <div className="relative w-full px-6 md:px-10 lg:px-14 z-10">
          <div className="max-w-xl">
            <p className="text-brick text-xs uppercase tracking-[0.28em] font-semibold mb-4">Error 404</p>
            <h1 className="font-heading font-bold text-6xl md:text-8xl text-navy leading-none">
              4<span className="text-brick">0</span>4
            </h1>
            <span className="accent-line mt-6" aria-hidden="true" />
            <h2 className="mt-6 font-heading font-bold text-2xl md:text-3xl text-navy">
              We couldn't find that page.
            </h2>
            <p className="mt-3 text-navy/60 leading-relaxed">
              The link may be out of date, or the page may have moved.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/" className="inline-flex items-center gap-2 bg-brick text-white px-6 py-3 rounded-lg font-semibold hover:bg-brick-light transition-colors">
                Back to home
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 border border-navy/20 text-navy px-6 py-3 rounded-lg font-semibold hover:border-brick hover:text-brick transition-colors">
                Browse services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}