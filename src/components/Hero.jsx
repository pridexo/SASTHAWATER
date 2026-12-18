import { ArrowRight, PhoneCall } from 'lucide-react'

export default function Hero({ onNavigate }) {
  return (
    <section className="relative min-h-[85vh] sm:min-h-[90vh] w-full overflow-hidden bg-[#1C1F22] text-white flex items-center">
      {/* Full-width, full-height background video cropped on the logo tank on the right */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/images/hero_water_plant.webp"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover object-[78%_center] md:object-right brightness-[1.12] contrast-[1.12] saturate-[1.12]"
      >
        <source src="/videos/hero-tank.mp4" type="video/mp4" />
      </video>

      {/* Left-focused dark gradient overlay so text stays readable while keeping tank & water crystal clear */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#1C1F22]/85 via-[#1C1F22]/38 via-38% to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#1C1F22]/45 via-[#1C1F22]/15 to-[#1C1F22]/35 md:hidden"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8 py-24 sm:py-32">
        <div className="max-w-3xl mx-auto md:mx-0 text-center md:text-left space-y-6">
          <p
            className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.22em] text-white/95 animate-hero-up"
            style={{ animationDelay: '0ms' }}
          >
            Treat · Recover · Reuse
          </p>

          <h1
            className="font-sans text-[40px] sm:text-6xl lg:text-[76px] font-bold tracking-[-0.03em] leading-[1.02] text-white animate-hero-up"
            style={{ animationDelay: '90ms' }}
          >
            Every drop,{' '}
            <span className="text-[#22D3EE]">reclaimed.</span>
          </h1>

          <div
            className="flex flex-wrap items-center justify-center md:justify-start gap-3.5 pt-2 animate-hero-up"
            style={{ animationDelay: '180ms' }}
          >
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] shadow-md hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="tel:+919843608688"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-white/12 hover:bg-[#0891B2] border border-[#0891B2]/70 backdrop-blur-xs shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* Wave divider transitioning cleanly from hero video into #FFFFFF with no straight seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px left-0 right-0 w-full overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 80"
          preserveAspectRatio="none"
          className="block w-full h-14 sm:h-20"
        >
          <path
            d="M0,40 C260,78 520,8 760,40 C1020,72 1260,12 1440,42 L1440,80 L0,80 Z"
            fill="#0891B2"
            fillOpacity="0.25"
          />
          <path
            d="M0,52 C320,18 640,82 960,46 C1180,22 1340,64 1440,52 L1440,80 L0,80 Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>
    </section>
  )
}
