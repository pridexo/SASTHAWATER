import { useState, useEffect, useRef } from 'react'
import { ArrowRight, ArrowUpRight, CalendarCheck2, ClipboardCheck, Factory, PhoneCall } from 'lucide-react'
import {
  ARCHITECTURE_PILLARS,
  FEATURED_SYSTEM_SLUGS,
  MARQUEE_SECTORS,
  SERVICES,
  SOLUTIONS,
} from '../data/siteData'

function AnimatedCounter({ target, suffix = '+' }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true
          const duration = 1100
          const start = performance.now()
          const step = (now) => {
            const p = Math.min(1, (now - start) / duration)
            const eased = 1 - Math.pow(1 - p, 3)
            setCount(Math.round(eased * target))
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
          io.disconnect()
        }
      },
      { threshold: 0.25 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [target])

  return (
    <span ref={ref} className="tabular-nums">
      {count}
      {suffix}
    </span>
  )
}

export function IntroMetricsSection() {
  const metrics = [
    {
      target: 100,
      suffix: '+',
      title: 'Plants commissioned',
      desc: 'Industrial ETP, RO & ZLD recovery installations across India',
      icon: ClipboardCheck,
    },
    {
      target: 10,
      suffix: '+',
      title: 'Industries & clients',
      desc: 'Textile dyeing, food, engineering, agriculture & utilities',
      icon: Factory,
    },
    {
      target: 12,
      suffix: '+',
      title: 'Years of experience',
      desc: 'Field engineering, plant supply & lifecycle support',
      icon: CalendarCheck2,
    },
  ]

  return (
    <section className="relative pt-16 sm:pt-20 lg:pt-24 pb-24 sm:pb-28 bg-[#1C1F22] text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              Treat · Recover · Reuse
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] leading-[1.12] text-white">
              Industrial water engineering{' '}
              <span className="text-[#0891B2]">built for reuse.</span>
            </h2>
            <p className="text-[16px] font-normal tracking-[-0.01em] leading-[1.65] text-white/80">
              Operating from Coimbatore &amp; Tiruppur, Tamil Nadu alongside Sri Sastha Traders, we treat industrial effluent into clean water for{' '}
              <span className="text-white font-semibold">agricultural and plant reuse</span>—delivering{' '}
              <span className="font-mono text-[0.92em] text-[#0891B2]">ETP</span>,{' '}
              <span className="font-mono text-[0.92em] text-[#0891B2]">STP</span>,{' '}
              <span className="font-mono text-[0.92em] text-[#0891B2]">RO</span>, and{' '}
              <span className="font-mono text-[0.92em] text-[#0891B2]">ZLD</span> skids, sludge dewatering systems, and treatment chemicals across India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <span className="h-[2px] w-8 bg-[#16A34A]" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-white">
                Treatment shaped around your operations.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {metrics.map((m) => {
                const Icon = m.icon
                return (
                  <div
                    key={m.title}
                    className="group bg-white/6 backdrop-blur-xs border border-white/12 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:border-[#0891B2] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between min-h-[195px]"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.11em] text-[#0891B2] leading-snug">
                        {m.title}
                      </p>
                      <span className="w-9 h-9 rounded-full bg-[#0891B2]/15 border border-[#0891B2]/30 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#0891B2]" strokeWidth={1.75} />
                      </span>
                    </div>

                    <p className="font-sans text-4xl sm:text-[2.65rem] font-extrabold tracking-[-0.025em] text-white leading-none my-4">
                      <AnimatedCounter target={m.target} suffix={m.suffix} />
                    </p>

                    <p className="text-xs leading-relaxed text-white/75">{m.desc}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Wave divider into #E6F6F8 */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" fill="#E6F6F8" />
        </svg>
      </div>
    </section>
  )
}

export function ApplicationsMarquee() {
  return (
    <section
      aria-label="Industrial applications supported"
      className="py-10 bg-[#F7FAFD] border-b border-[#DCE5EE] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#516278]">
          INDUSTRIAL SECTORS &amp; APPLICATIONS SUPPORTED
        </p>
      </div>

      <div className="relative flex overflow-hidden">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#F7FAFD] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#F7FAFD] to-transparent" />

        <div className="flex shrink-0 items-center gap-12 animate-[marquee_48s_linear_infinite] marquee-track whitespace-nowrap">
          {[...MARQUEE_SECTORS, ...MARQUEE_SECTORS].map((sector, idx) => (
            <div key={`${sector}-${idx}`} className="flex items-center gap-12">
              <span className="font-sans text-base sm:text-lg font-normal tracking-[-0.01em] text-[#516278]">
                {sector}
              </span>
              <span className="text-[#DCE5EE] text-base" aria-hidden="true">
                /
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function rollAngles(n, max, seeded = false) {
  return Array.from({ length: n }, (_, i) => {
    const r = seeded ? (((Math.sin((i + 1) * 12.9898) * 43758.5453) % 1) + 1) % 1 : Math.random()
    return (r * 2 - 1) * max
  })
}

export function ClientOrbitSection() {
  const clientLogos = [
    { src: '/clients/client-01.webp', alt: 'Client partner 1' },
    { src: '/clients/client-02.webp', alt: 'Client partner 2' },
    { src: '/clients/client-03.webp', alt: 'Client partner 3' },
    { src: '/clients/client-04.webp', alt: 'Client partner 4' },
    { src: '/clients/client-05.webp', alt: 'Client partner 5' },
    { src: '/clients/client-06.webp', alt: 'Client partner 6' },
    { src: '/clients/client-07.webp', alt: 'Client partner 7' },
    { src: '/clients/client-08.webp', alt: 'Client partner 8' },
    { src: '/clients/client-09.webp', alt: 'Client partner 9' },
    { src: '/clients/client-10.webp', alt: 'Client partner 10' },
    { src: '/clients/client-11.webp', alt: 'Client partner 11' },
    { src: '/clients/client-12.webp', alt: 'Client partner 12' },
    { src: '/clients/client-13.webp', alt: 'Client partner 13' },
    { src: '/clients/client-14.webp', alt: 'Client partner 14' },
    { src: '/clients/client-15.webp', alt: 'Client partner 15' },
  ]

  return (
    <section
      aria-label="Client logos slider"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 bg-[#E6F6F8] text-[#111111] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10 sm:mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
            OUR CLIENTS &amp; PARTNERS
          </p>
          <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#111111]">
            At the centre of cleaner operations.
          </h2>
          <p className="text-sm text-[#334155]">
            Trusted by industrial plants across Tamil Nadu and India for reliable water treatment and reuse.
          </p>
        </div>
      </div>

      {/* Continuous Client Logos Slider */}
      <div className="relative flex overflow-hidden py-2">
        <div className="pointer-events-none absolute left-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#E6F6F8] to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 bottom-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#E6F6F8] to-transparent" />

        <div className="flex shrink-0 items-center gap-5 animate-[marquee_38s_linear_infinite] marquee-track px-3">
          {[...clientLogos, ...clientLogos].map((logo, idx) => (
            <div
              key={`${logo.src}-${idx}`}
              className="w-40 h-24 sm:w-44 sm:h-28 shrink-0 rounded-2xl bg-white border border-black/5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex items-center justify-center p-4"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                loading="lazy"
                draggable={false}
                className="w-full h-full object-contain pointer-events-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Wave divider into #FFFFFF */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" fill="#FFFFFF" />
        </svg>
      </div>
    </section>
  )
}

export function ArchitecturePillarsSection({ onNavigate }) {
  return (
    <section
      aria-label="Industrial water recycling"
      className="relative w-full overflow-hidden bg-gradient-to-br from-[#E0F7FA] via-[#F0FAFB] to-[#ECFEFF] text-[#0F2A33] border-b border-[#CBEBF2]"
    >
      <img
        src="/images/water-recycling-banner.jpg"
        loading="lazy"
        onError={(e) => {
          e.currentTarget.src = '/images/treatment_etp_clarifier.webp'
        }}
        alt="Industrial wastewater treatment clarifier basin"
        className="absolute inset-0 w-full h-full object-cover object-center opacity-15"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-20 lg:py-24 flex flex-col justify-between gap-12 lg:gap-16">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-xl space-y-5">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#0891B2]">
              INDUSTRIAL WATER RECYCLING
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.02em] leading-[1.1] text-[#0F2A33]">
              Treat wastewater.
              <br />
              Put water back to work.
            </h2>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#334155] max-w-lg">
              <p>
                Every water recovery architecture is sized around raw water testing, reuse water chemistry targets, and reliable solids dewatering alongside leftover sludge, salts, and concentrated waste.
              </p>
              <p>
                Water tests and the requirements of the next use guide the design — clear water alone does not tell us whether it is suitable for plant or agricultural reuse.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="/solutions"
                onClick={(e) => {
                  e.preventDefault()
                  if (onNavigate) onNavigate('/solutions')
                }}
                className="inline-flex min-h-[44px] items-center gap-2.5 px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
              >
                <span>Explore treatment solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end gap-1.5 border-l-2 border-[#0891B2] pl-4 py-1 self-start bg-white/80 backdrop-blur-xs rounded-r-xl pr-4 shadow-xs">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#0F2A33]">
              RECOVER
            </span>
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#0891B2]">
              REUSE
            </span>
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#16A34A]">
              TREAT
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          {ARCHITECTURE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.step}
              className="bg-white/95 border border-[#CBEBF2] rounded-2xl p-6 space-y-2.5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#0891B2]">
                {pillar.step}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] text-[#0F2A33]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#334155]">
                {idx === 0 ? (
                  <>
                    Balance flow surges and remove color, suspended solids, oils, and biological organics through{' '}
                    <span className="font-mono text-[0.92em] text-[#0891B2]">ETP</span> and{' '}
                    <span className="font-mono text-[0.92em] text-[#0891B2]">MBR</span> stages.
                  </>
                ) : idx === 2 ? (
                  <>
                    Route verified soft water back to production while compacting sludge with filter presses and drying salts via{' '}
                    <span className="font-mono text-[0.92em] text-[#0891B2]">ATFD</span>.
                  </>
                ) : (
                  pillar.description
                )}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CoreSystemsSection({ onNavigate }) {
  const [hoveredItem, setHoveredItem] = useState(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })

  const featured = FEATURED_SYSTEM_SLUGS.map((slug) =>
    SOLUTIONS.find((s) => s.slug === slug)
  ).filter(Boolean)

  return (
    <section
      aria-label="Featured water treatment systems"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 bg-white text-[#111111] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              CORE TREATMENT SYSTEMS
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-[-0.02em] leading-[1.1] text-[#111111]">
              Water treatment solutions.{' '}
              <span className="text-[#0891B2]">Built around your plant.</span>
            </h2>
          </div>

          <a
            href="/solutions"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/solutions')
            }}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#0891B2] hover:text-[#16A34A] transition-colors self-start lg:self-auto"
          >
            <span>View all 9 solutions (including ZLD &amp; UF)</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div
          className="relative divide-y divide-black/10 border-y border-black/10"
          onMouseLeave={() => setHoveredItem(null)}
          onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
        >
          {featured.map((item) => {
            const isDimmed = hoveredItem && hoveredItem.slug !== item.slug
            return (
              <a
                key={item.slug}
                href={`/solutions/${item.slug}`}
                onMouseEnter={() => setHoveredItem(item)}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/solutions/${item.slug}`)
                }}
                className={`group flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-5 transition-opacity duration-200 ${
                  isDimmed ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <div className="flex items-center gap-4 sm:gap-10 min-w-0">
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#0891B2] w-12 sm:w-16 shrink-0">
                    {item.code}
                  </span>
                  <div className="sm:h-[1.35em] sm:overflow-hidden text-base sm:text-2xl md:text-[clamp(1.5rem,2.6vw,2.25rem)] font-sans font-bold tracking-[-0.02em] leading-[1.3] sm:leading-[1.35]">
                    <div className="sm:transition-transform sm:duration-300 sm:group-hover:-translate-y-1/2">
                      <p className="text-[#111111] sm:truncate">{item.name}</p>
                      <p className="hidden sm:block text-[#0891B2] truncate">{item.name}</p>
                    </div>
                  </div>
                </div>

                <span className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-black/10 bg-[#E6F6F8] shadow-xs group-hover:bg-[#0891B2] group-hover:border-[#0891B2] group-hover:text-white text-[#111111] flex items-center justify-center transition-colors shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </a>
            )
          })}

          <a
            href="/multi-disc-screw-press"
            onMouseEnter={() =>
              setHoveredItem({
                slug: 'screw-press',
                image: '/images/multi-disc-screw-press.jpg',
              })
            }
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/multi-disc-screw-press')
            }}
            className={`group flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-5 transition-opacity duration-200 ${
              hoveredItem && hoveredItem.slug !== 'screw-press' ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <div className="flex items-center gap-4 sm:gap-10 min-w-0">
              <span className="font-mono text-xs sm:text-sm font-semibold text-[#16A34A] w-12 sm:w-16 shrink-0">
                SSDW
              </span>
              <div className="sm:h-[1.35em] sm:overflow-hidden text-base sm:text-2xl md:text-[clamp(1.5rem,2.6vw,2.25rem)] font-sans font-bold tracking-[-0.02em] leading-[1.3] sm:leading-[1.35]">
                <div className="sm:transition-transform sm:duration-300 sm:group-hover:-translate-y-1/2">
                  <p className="text-[#111111] sm:truncate">Sludge Dewatering Machine</p>
                  <p className="hidden sm:block text-[#16A34A] truncate">Sludge Dewatering Machine</p>
                </div>
              </div>
            </div>

            <span className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-[#16A34A]/30 bg-[#ECFDF5] shadow-xs group-hover:bg-[#16A34A] group-hover:border-[#16A34A] group-hover:text-white text-[#16A34A] flex items-center justify-center transition-colors shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>

          <a
            href="/dissolved-air-flotation"
            onMouseEnter={() =>
              setHoveredItem({
                slug: 'daf',
                image: '/images/dissolved-air-flotation.jpg',
              })
            }
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/dissolved-air-flotation')
            }}
            className={`group flex items-center justify-between gap-4 sm:gap-6 py-4 sm:py-5 transition-opacity duration-200 ${
              hoveredItem && hoveredItem.slug !== 'daf' ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <div className="flex items-center gap-4 sm:gap-10 min-w-0">
              <span className="font-mono text-xs sm:text-sm font-semibold text-[#0891B2] w-12 sm:w-16 shrink-0">
                DAF
              </span>
              <div className="sm:h-[1.35em] sm:overflow-hidden text-base sm:text-2xl md:text-[clamp(1.5rem,2.6vw,2.25rem)] font-sans font-bold tracking-[-0.02em] leading-[1.3] sm:leading-[1.35]">
                <div className="sm:transition-transform sm:duration-300 sm:group-hover:-translate-y-1/2">
                  <p className="text-[#111111] sm:truncate">Dissolved Air Flotation</p>
                  <p className="hidden sm:block text-[#0891B2] truncate">Dissolved Air Flotation</p>
                </div>
              </div>
            </div>

            <span className="w-10 h-10 sm:w-9 sm:h-9 rounded-full border border-black/10 bg-[#E6F6F8] shadow-xs group-hover:bg-[#0891B2] group-hover:border-[#0891B2] group-hover:text-white text-[#111111] flex items-center justify-center transition-colors shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>

          {hoveredItem && (
            <div
              aria-hidden="true"
              className="hidden lg:block fixed z-30 pointer-events-none w-[300px] h-[400px] rounded-3xl overflow-hidden border border-black/10 bg-white shadow-2xl transition-opacity duration-150"
              style={{
                left: `${Math.min(cursor.x + 28, window.innerWidth - 324)}px`,
                top: `${Math.max(88, Math.min(cursor.y - 180, window.innerHeight - 420))}px`,
              }}
            >
              <img
                src={hoveredItem.image}
                alt=""
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Wave divider into #E6F6F8 */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" fill="#E6F6F8" />
        </svg>
      </div>
    </section>
  )
}

export function NextStepsSection({ onNavigate }) {
  return (
    <section className="py-20 lg:py-24 bg-[#F0FAFB] border-t border-[#CBEBF2]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              NEXT STEPS FOR YOUR PLANT
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.02em] leading-[1.12]">
              <span className="text-[#334155]">Let’s plan your system. </span>
              <span className="text-[#0F2A33]">Treat water, support reuse.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/solutions"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/solutions')
              }}
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full border border-[#CBEBF2] bg-white hover:border-[#0891B2] text-sm font-semibold text-[#0F2A33] shadow-sm hover:shadow transition-all"
            >
              All 9 Solutions
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/services')
              }}
              className="min-h-[44px] inline-flex items-center px-5 py-2.5 rounded-full border border-[#CBEBF2] bg-white hover:border-[#0891B2] text-sm font-semibold text-[#0F2A33] shadow-sm hover:shadow transition-all"
            >
              O&amp;M, Spares &amp; Chemicals
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="min-h-[44px] inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              <span>Submit Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="tel:+919843608688"
            className="group bg-white border border-[#CBEBF2] hover:border-[#0891B2] rounded-3xl p-8 flex items-center justify-between gap-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
          >
            <div className="space-y-2">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#334155]">
                SPEAK WITH OUR DESK
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0F2A33]">Call Us</h3>
              <p className="font-mono text-sm font-semibold text-[#0891B2]">+91 98436 08688</p>
            </div>
            <div className="w-12 h-12 rounded-full border border-[#CBEBF2] bg-[#ECFEFF] text-[#0891B2] group-hover:bg-[#0891B2] group-hover:border-[#0891B2] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
          </a>

          <a
            href="https://wa.me/919843608688?text=Hello%20Sastha%20Water%20Technology%2C%20I%20would%20like%20to%20discuss%20a%20water%20treatment%20requirement."
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border border-[#CBEBF2] hover:border-[#16A34A] rounded-3xl p-8 flex items-center justify-between gap-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
          >
            <div className="space-y-2">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#334155]">
                INSTANT CHAT &amp; WATER REPORTS
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#0F2A33]">WhatsApp Us</h3>
              <p className="text-sm font-medium text-[#16A34A]">
                Start a direct engineering conversation
              </p>
            </div>
            <div className="w-12 h-12 rounded-full border border-[#CBEBF2] bg-[#ECFDF5] text-[#16A34A] group-hover:bg-[#16A34A] group-hover:border-[#16A34A] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <WhatsAppIcon className="w-6 h-6" />
            </div>
          </a>
        </div>
      </div>
    </section>
  )
}

export function Footer({ onNavigate }) {
  const handleLink = (e, path) => {
    e.preventDefault()
    onNavigate(path)
  }

  return (
    <footer className="bg-[#1C1F22] text-white mt-auto border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-xl p-1.5 shadow-xs shrink-0">
                <img
                  src="/logo.png"
                  alt="Sastha Water Technology"
                  loading="lazy"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-sans text-base font-bold text-white">
                  Sastha Water Technology
                </p>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#0891B2] font-semibold">
                  TREAT · RECOVER · REUSE
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-white/75">
              Industrial water and wastewater treatment systems, sludge dewatering presses, O&amp;M support, and treatment chemicals via Sri Sastha Traders across India.
            </p>

            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0891B2]">
                  COIMBATORE HQ
                </p>
                <p className="text-xs leading-relaxed text-white/85">
                  SF.No : 255, Chinnavedampatti, Nallu Kavalai Thottam, Coimbatore – 641006, Tamil Nadu, India
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0891B2]">
                  TIRUPPUR OFFICE
                </p>
                <p className="text-xs leading-relaxed text-white/85">
                  SF No. 668/10A &amp; 668/9B, Surya Nagar 1st Street, Sundamedu, Murugampalayam, Tiruppur – 641605, Tamil Nadu, India
                </p>
              </div>
              <p className="font-mono text-[11px] font-semibold text-[#16A34A]">
                GSTIN: 33BVQPS2659D1Z9
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0891B2]">
              NAVIGATION
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/solutions" onClick={(e) => handleLink(e, '/solutions')} className="hover:text-white transition-colors">
                  All solutions
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className="hover:text-white transition-colors">
                  All services
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white transition-colors">
                  About us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="text-[#16A34A] hover:text-white font-semibold transition-colors">
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0891B2]">
                TREATMENT SYSTEMS
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs text-white/80">
                {SOLUTIONS.map((s) => (
                  <a
                    key={s.slug}
                    href={`/solutions/${s.slug}`}
                    onClick={(e) => handleLink(e, `/solutions/${s.slug}`)}
                    className="hover:text-white transition-colors"
                  >
                    {s.code}
                  </a>
                ))}
                <a
                  href="/multi-disc-screw-press"
                  onClick={(e) => handleLink(e, '/multi-disc-screw-press')}
                  className="text-[#16A34A] hover:text-white font-semibold"
                >
                  SSDW DEWATERING
                </a>
                <a
                  href="/dissolved-air-flotation"
                  onClick={(e) => handleLink(e, '/dissolved-air-flotation')}
                  className="text-[#0891B2] hover:text-white font-semibold"
                >
                  DAF
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0891B2]">
                PLANT SERVICES
              </p>
              <ul className="space-y-2 text-xs text-white/80">
                {SERVICES.map((srv) => (
                  <li key={srv.slug}>
                    <a
                      href={`/services/${srv.slug}`}
                      onClick={(e) => handleLink(e, `/services/${srv.slug}`)}
                      className="hover:text-white transition-colors"
                    >
                      {srv.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0891B2]">
              CONTACT DETAILS
            </p>
            <div className="space-y-2.5 text-sm text-white">
              <p>
                <a href="tel:+919843608688" className="font-mono font-semibold hover:text-[#0891B2]">
                  +91 98436 08688
                </a>
              </p>
              <p>
                <a href="mailto:info@sasthawater.co.in" className="text-white/85 hover:text-white">
                  info@sasthawater.co.in
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/919843608688?text=Hello%20Sastha%20Water%20Technology%2C%20I%20would%20like%20to%20discuss%20a%20water%20treatment%20requirement."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#16A34A] font-semibold hover:text-white"
                >
                  <span>WhatsApp Engineering Desk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </p>
              <p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Murugampalayam+Tiruppur+641605+Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-white/75 hover:text-white"
                >
                  <span>Open Tiruppur address on Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/65">
          <p>© 2026 Sastha Water Technology · Associated division: Sri Sastha Traders. All rights reserved.</p>
          <p className="font-mono font-semibold tracking-[0.14em] text-[#0891B2]">TREAT · RECOVER · REUSE</p>
        </div>
      </div>
    </footer>
  )
}

function WhatsAppIcon({ className = 'w-6 h-6' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.01c-.24.68-1.42 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.26-.29.58-.36.77-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.26.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.7-.17 1.38z" />
    </svg>
  )
}

export function FloatingWhatsApp() {
  return (
    <a
      href="https://wa.me/919843608688?text=Hello%20Sastha%20Water%20Technology%2C%20I%20would%20like%20to%20discuss%20a%20water%20treatment%20requirement."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="WhatsApp Sastha Water Technology"
      className="fixed bottom-5 right-5 z-40 w-14 h-14 rounded-full bg-[#16A34A] hover:bg-[#15803D] hover:scale-105 text-white shadow-xl flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A]"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  )
}
