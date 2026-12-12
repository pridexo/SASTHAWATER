import { ArrowRight } from 'lucide-react'

export default function Hero({ onNavigate }) {
  return (
    <section className="relative w-full min-h-[540px] sm:min-h-[620px] lg:min-h-[700px] flex flex-col justify-center overflow-hidden bg-[#061B4B]">
      <div className="absolute inset-0">
        <video
          src="/videos/hero.mp4"
          poster="/images/hero-emblem-refined.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          aria-label="Industrial wastewater flowing through filtration membranes into clean recovered water with Sastha Water Technology emblem"
          className="w-full h-full object-cover object-center block"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#061B4B]/70 via-[#061B4B]/55 to-[#061B4B]/80 lg:bg-gradient-to-r lg:from-[#061B4B]/88 lg:via-[#061B4B]/55 lg:to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl w-full mx-auto px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
        <div className="max-w-2xl space-y-5 text-left">
          <h1
            className="font-display text-[clamp(2.15rem,7vw,4.125rem)] font-bold uppercase tracking-[-0.025em] leading-[1.06] animate-hero-up"
            style={{ animationDelay: '90ms' }}
          >
            <span className="text-white block">We transform</span>
            <span className="relative inline-block text-[#7BD957] mt-1">
              possibilities.
            </span>
          </h1>

          <p
            className="text-base sm:text-[18px] font-normal tracking-[-0.01em] leading-[1.55] text-white/88 max-w-lg animate-hero-up"
            style={{ animationDelay: '160ms' }}
          >
            Helping industries treat wastewater, recover process water, and build reliable reuse loops across India.
          </p>

          <div
            className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4 animate-hero-up"
            style={{ animationDelay: '230ms' }}
          >
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F7FAFD] text-[#092668] text-sm font-semibold shadow-md hover:shadow-lg transition-all"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/solutions"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/solutions')
              }}
              className="inline-flex items-center px-5 py-3 rounded-full border border-white/30 bg-white/10 backdrop-blur-md hover:bg-white/20 shadow-sm hover:shadow-md text-sm font-medium text-white transition-all"
            >
              Browse solutions
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
