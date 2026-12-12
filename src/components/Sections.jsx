import { useState } from 'react'
import { ArrowRight, ArrowUpRight, CalendarCheck2, ClipboardCheck, Factory, PhoneCall } from 'lucide-react'
import {
  ARCHITECTURE_PILLARS,
  FEATURED_SYSTEM_SLUGS,
  MARQUEE_SECTORS,
  SERVICES,
  SOLUTIONS,
} from '../data/siteData'

export function IntroMetricsSection() {
  const metrics = [
    {
      value: '100+',
      title: 'Successful projects',
      desc: 'Commissioned treatment & recovery installations',
      icon: ClipboardCheck,
    },
    {
      value: '10+',
      title: 'Industries served',
      desc: 'Textile dyeing, food, engineering & utilities',
      icon: Factory,
    },
    {
      value: '12+',
      title: 'Years of experience',
      desc: 'Field engineering, supply & lifecycle support',
      icon: CalendarCheck2,
    },
  ]

  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-gradient-to-br from-[#E6F1FA] via-[#F2F8FD] to-[#E8F3E6] border-b border-[#DCE5EE]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              Treat · Recover · Reuse
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold uppercase tracking-[-0.01em] leading-[1.12]">
              <span className="text-[#092668]">Industrial water engineering </span>
              <span className="text-[#2E6B3E]">built for plant reuse.</span>
            </h2>
            <p className="text-[16px] font-normal tracking-[-0.01em] leading-[1.6] text-[#3E4E63]">
              Operating from Coimbatore &amp; Tiruppur, Tamil Nadu alongside Sri Sastha Traders, we design, install, and support{' '}
              <span className="font-mono text-[0.92em] text-[#092668]">ETP</span>,{' '}
              <span className="font-mono text-[0.92em] text-[#092668]">STP</span>,{' '}
              <span className="font-mono text-[0.92em] text-[#092668]">RO</span>, and{' '}
              <span className="font-mono text-[0.92em] text-[#092668]">ZLD</span> skids, filter presses, and treatment chemicals across India.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <span className="h-[1.5px] w-8 bg-[#2E6B3E]/60" aria-hidden="true" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#092668]">
                Treatment shaped around your operations.
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5EE] bg-white border border-[#DCE5EE] rounded-3xl shadow-md">
              {metrics.map((m) => {
                const Icon = m.icon
                return (
                  <div key={m.title} className="p-6 sm:p-7 space-y-2">
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-6 h-6 text-[#2E6B3E] shrink-0" strokeWidth={1.75} />
                      <p className="font-serif text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#092668] tabular-nums leading-none">
                        {m.value}
                      </p>
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#2E6B3E] pt-0.5">
                      {m.title}
                    </p>
                    <p className="text-xs leading-relaxed text-[#516278]">{m.desc}</p>
                    <p className="text-[11px] text-[#516278] pt-0.5">
                      * Unverified — confirm before publishing
                    </p>
                  </div>
                )
              })}
            </div>
            <p className="text-xs font-normal text-[#516278] px-1">
              Note: The 100+, 10+, and 12+ company figures above are marked pending internal verification by Sastha Water Technology prior to final publication.
            </p>
          </div>
        </div>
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

  const n = clientLogos.length
  const tilt = 12
  const [spread, setSpread] = useState(false)
  const [angles, setAngles] = useState(() => rollAngles(n, tilt, true))

  const open = () => setSpread(true)
  const close = () => {
    setSpread(false)
    setAngles(rollAngles(n, tilt, false))
  }

  // 5 columns x 3 rows grid offsets for desktop/tablet when spread out
  const cols = 5
  const rows = 3
  const cardW = 160
  const cardH = 112
  const gapX = 18
  const gapY = 18
  const gridW = cols * cardW + (cols - 1) * gapX
  const gridH = rows * cardH + (rows - 1) * gapY

  return (
    <section
      aria-label="Clients and partners"
      className="py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#DCEAF7] via-[#EBF4FC] to-[#DCEAF7] border-b border-[#C8DAEC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto space-y-2 mb-10 sm:mb-12">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
            OUR CLIENTS &amp; PARTNERS
          </p>
          <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#092668]">
            At the centre of cleaner operations.
          </h2>
          <p className="text-sm text-[#516278]">
            Trusted by industrial plants across Tamil Nadu and India for reliable water treatment and reuse.
          </p>
        </div>

        {/* Desktop & Tablet Layered Stack -> deals out into 5x3 grid */}
        <div
          role="group"
          tabIndex={0}
          aria-label="Client logo stack"
          aria-expanded={spread}
          onMouseEnter={open}
          onMouseLeave={close}
          onFocus={open}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) close()
          }}
          onPointerDown={(e) => {
            if (e.pointerType !== 'mouse') {
              spread ? close() : open()
            }
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') close()
            else if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              spread ? close() : open()
            }
          }}
          className="hidden sm:flex relative isolate z-0 mx-auto w-full items-center justify-center outline-none select-none cursor-pointer"
          style={{ height: gridH + 40 }}
        >
          {clientLogos.map((logo, i) => {
            const col = i % cols
            const row = Math.floor(i / cols)
            const targetX = -gridW / 2 + col * (cardW + gapX) + cardW / 2
            const targetY = -gridH / 2 + row * (cardH + gapY) + cardH / 2
            const angle = angles[i] ?? 0
            const delayMs = spread && n > 1 ? Math.round((i / (n - 1)) * 140) : 0

            return (
              <div
                key={logo.src}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: cardW,
                  height: cardH,
                  marginLeft: -cardW / 2,
                  marginTop: -cardH / 2,
                  zIndex: spread ? i + 1 : n - i,
                  transform: spread
                    ? `translate(${targetX}px, ${targetY}px) rotate(0deg)`
                    : `translate(0px, 0px) rotate(${angle}deg)`,
                  transition: `transform 800ms cubic-bezier(0.16, 1, 0.3, 1) ${delayMs}ms, box-shadow 400ms ease`,
                }}
                className={`rounded-2xl bg-white border border-[#DCE5EE] flex items-center justify-center p-4 overflow-hidden ${
                  spread
                    ? 'shadow-[0_12px_28px_-10px_rgba(9,38,104,0.18)]'
                    : 'shadow-[0_14px_30px_-12px_rgba(6,27,75,0.28)]'
                }`}
              >
                <img
                  src={logo.src}
                  alt={logo.alt}
                  draggable={false}
                  className="w-full h-full object-contain pointer-events-none"
                />
              </div>
            )
          })}
        </div>

        {/* Mobile Grid Fallback */}
        <div className="sm:hidden grid grid-cols-3 gap-3">
          {clientLogos.map((logo) => (
            <div
              key={logo.src}
              className="aspect-[4/3] rounded-2xl bg-white border border-[#DCE5EE] shadow-sm flex items-center justify-center p-3 overflow-hidden"
            >
              <img
                src={logo.src}
                alt={logo.alt}
                className="w-full h-full object-contain"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ArchitecturePillarsSection({ onNavigate }) {
  return (
    <section
      aria-label="Industrial water recycling"
      className="relative w-full overflow-hidden bg-[#061B4B] text-white"
    >
      {/* Background photograph */}
      <img
        src="/images/water-recycling-banner.jpg"
        onError={(e) => {
          e.currentTarget.src = '/images/treatment_etp_clarifier.webp'
        }}
        alt="Industrial wastewater treatment clarifier basin"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />

      {/* Atmospheric gradient overlays matching brand navy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#061B4B]/95 via-[#061B4B]/72 to-[#061B4B]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061B4B]/92 via-transparent to-[#061B4B]/30"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-20 lg:py-24 flex flex-col justify-between gap-14 lg:gap-20">
        {/* Top Row: Editorial Copy + Right Vertical Wordmark */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8">
          <div className="max-w-xl space-y-5">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#A7CBF0]">
              INDUSTRIAL WATER RECYCLING
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[46px] font-bold tracking-[-0.03em] leading-[1.1] text-white">
              Treat wastewater.
              <br />
              Put water back to work.
            </h2>
            <div className="space-y-3 text-[15px] sm:text-[16px] leading-[1.65] text-white/85 max-w-lg">
              <p>
                Every water recovery architecture is sized around raw water testing, reuse water chemistry targets, and reliable solids dewatering alongside leftover sludge, salts, and concentrated waste.
              </p>
              <p>
                Water tests and the requirements of the next use guide the design — clear water alone does not tell us whether it is suitable for plant reuse.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="/solutions"
                onClick={(e) => {
                  e.preventDefault()
                  if (onNavigate) onNavigate('/solutions')
                }}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#407816] hover:bg-[#2F5B0F] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all"
              >
                <span>Explore treatment solutions</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="hidden md:flex flex-col items-end gap-1.5 border-l-2 border-[#7BD957] pl-4 py-1 self-start bg-[#061B4B]/30 backdrop-blur-[2px] rounded-r-lg pr-3">
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-white">
              RECOVER
            </span>
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-white/90">
              REUSE
            </span>
            <span className="font-mono text-xs font-semibold tracking-[0.2em] text-[#7BD957]">
              TREAT
            </span>
          </div>
        </div>

        {/* Bottom 3-Column Feature Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2">
          {ARCHITECTURE_PILLARS.map((pillar, idx) => (
            <div
              key={pillar.step}
              className="border-t border-white/25 pt-5 space-y-2.5"
            >
              <p className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[#7BD957]">
                {pillar.step}
              </p>
              <h3 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.015em] text-white">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/80">
                {idx === 0 ? (
                  <>
                    Balance flow surges and remove color, suspended solids, oils, and biological organics through{' '}
                    <span className="font-mono text-[0.92em] text-[#A7CBF0]">ETP</span> and{' '}
                    <span className="font-mono text-[0.92em] text-[#A7CBF0]">MBR</span> stages.
                  </>
                ) : idx === 2 ? (
                  <>
                    Route verified soft water back to production while compacting sludge with filter presses and drying salts via{' '}
                    <span className="font-mono text-[0.92em] text-[#A7CBF0]">ATFD</span>.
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
      className="py-20 lg:py-28 bg-gradient-to-b from-[#EFF6FC] to-[#E2EEF9] border-t border-[#C8DAEC] overflow-hidden relative"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              CORE TREATMENT SYSTEMS
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.035em] leading-[1.1]">
              <span className="text-[#516278]">Water treatment solutions. </span>
              <span className="text-[#092668]">Built around your plant.</span>
            </h2>
          </div>

          <a
            href="/solutions"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/solutions')
            }}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#092668] hover:text-[#1F6F9B] transition-colors self-start lg:self-auto"
          >
            <span>View all 9 solutions (including ZLD &amp; UF)</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </a>
        </div>

        <div
          className="relative md:py-16 md:min-h-[520px] divide-y divide-[#DCE5EE] border-y border-[#DCE5EE]"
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
                className={`group flex items-center justify-between gap-6 py-4 sm:py-5 transition-opacity duration-200 ${
                  isDimmed ? 'opacity-40' : 'opacity-100'
                }`}
              >
                <div className="flex items-center gap-6 sm:gap-10 min-w-0">
                  <span className="font-mono text-xs sm:text-sm font-semibold text-[#1F6F9B] w-16 shrink-0">
                    {item.code}
                  </span>
                  <div className="h-[1.35em] overflow-hidden text-lg sm:text-2xl md:text-[clamp(1.5rem,2.6vw,2.35rem)] font-display font-semibold tracking-[-0.025em] leading-[1.35]">
                    <div className="transition-transform duration-300 group-hover:-translate-y-1/2">
                      <p className="text-[#092668] truncate">{item.name}</p>
                      <p className="text-[#1F6F9B] truncate">{item.name}</p>
                    </div>
                  </div>
                </div>

                <span className="w-9 h-9 rounded-full border border-[#DCE5EE] bg-[#F7FAFD] shadow-sm group-hover:bg-[#092668] group-hover:border-[#092668] group-hover:text-white text-[#092668] flex items-center justify-center transition-colors shrink-0">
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
            className={`group flex items-center justify-between gap-6 py-4 sm:py-5 transition-opacity duration-200 ${
              hoveredItem && hoveredItem.slug !== 'screw-press' ? 'opacity-40' : 'opacity-100'
            }`}
          >
            <div className="flex items-center gap-6 sm:gap-10 min-w-0">
              <span className="font-mono text-xs sm:text-sm font-semibold text-[#407816] w-16 shrink-0">
                SSDW
              </span>
              <div className="h-[1.35em] overflow-hidden text-lg sm:text-2xl md:text-[clamp(1.5rem,2.6vw,2.35rem)] font-display font-semibold tracking-[-0.025em] leading-[1.35]">
                <div className="transition-transform duration-300 group-hover:-translate-y-1/2">
                  <p className="text-[#092668] truncate">Sludge Dewatering Machine</p>
                  <p className="text-[#407816] truncate">Sludge Dewatering Machine</p>
                </div>
              </div>
            </div>

            <span className="w-9 h-9 rounded-full border border-[#407816]/40 bg-[#F2F7EE] shadow-sm group-hover:bg-[#407816] group-hover:border-[#407816] group-hover:text-white text-[#407816] flex items-center justify-center transition-colors shrink-0">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </a>

          {hoveredItem && (
            <div
              aria-hidden="true"
              className="hidden lg:block fixed z-30 pointer-events-none w-[300px] h-[400px] rounded-3xl overflow-hidden border border-[#DCE5EE] bg-[#061B4B] shadow-2xl transition-opacity duration-150"
              style={{
                left: `${Math.min(cursor.x + 28, window.innerWidth - 324)}px`,
                top: `${Math.max(88, Math.min(cursor.y - 180, window.innerHeight - 420))}px`,
              }}
            >
              <img
                src={hoveredItem.image}
                alt=""
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export function NextStepsSection({ onNavigate }) {
  return (
    <section className="py-20 lg:py-28 bg-gradient-to-r from-[#DCEAF7] via-[#EBF4FC] to-[#E5F2E3] border-t border-[#C8DAEC]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              NEXT STEPS FOR YOUR PLANT
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.03em] leading-[1.12]">
              <span className="text-[#516278]">Let’s plan your system. </span>
              <span className="text-[#092668]">Treat water, support reuse.</span>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="/solutions"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/solutions')
              }}
              className="px-5 py-2.5 rounded-full border border-[#DCE5EE] bg-white hover:border-[#092668] text-sm font-semibold text-[#092668] shadow-sm hover:shadow transition-all"
            >
              All 9 Solutions
            </a>
            <a
              href="/services"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/services')
              }}
              className="px-5 py-2.5 rounded-full border border-[#DCE5EE] bg-white hover:border-[#092668] text-sm font-semibold text-[#092668] shadow-sm hover:shadow transition-all"
            >
              O&amp;M, Spares &amp; Chemicals
            </a>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              <span>Submit Enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="tel:+919843608688"
            className="group bg-white border border-[#DCE5EE] hover:border-[#092668] rounded-3xl p-8 flex items-center justify-between gap-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
          >
            <div className="space-y-2">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#516278]">
                SPEAK WITH OUR DESK
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#092668]">Call Us</h3>
              <p className="font-mono text-sm font-semibold text-[#1F6F9B]">+91 98436 08688</p>
            </div>
            <div className="w-12 h-12 rounded-full border border-[#DCE5EE] bg-[#EEF5FB] text-[#092668] group-hover:bg-[#092668] group-hover:border-[#092668] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
              <PhoneCall className="w-5 h-5" />
            </div>
          </a>

          <a
            href="https://wa.me/919843608688?text=Hello%20Sastha%20Water%20Technology%2C%20I%20would%20like%20to%20discuss%20a%20water%20treatment%20requirement."
            target="_blank"
            rel="noopener noreferrer"
            className="group bg-white border border-[#DCE5EE] hover:border-[#407816] rounded-3xl p-8 flex items-center justify-between gap-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
          >
            <div className="space-y-2">
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#516278]">
                INSTANT CHAT &amp; WATER REPORTS
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#092668]">WhatsApp Us</h3>
              <p className="text-sm font-medium text-[#407816]">
                Start a direct engineering conversation
              </p>
            </div>
            <div className="w-12 h-12 rounded-full border border-[#DCE5EE] bg-[#F2F7EE] text-[#25D366] group-hover:bg-[#25D366] group-hover:border-[#25D366] group-hover:text-white flex items-center justify-center transition-colors shrink-0">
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
    <footer className="bg-[#071738] text-[#F7FAFD] rounded-t-3xl mt-auto">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-3">
              <div className="bg-white rounded-xl p-1.5 shrink-0">
                <img
                  src="/logo.png"
                  alt="Sastha Water Technology"
                  className="h-9 w-auto object-contain"
                />
              </div>
              <div>
                <p className="font-display text-base font-bold text-white">
                  Sastha Water Technology
                </p>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#A7CBF0]">
                  TREAT · RECOVER · REUSE
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#A7CBF0]/85">
              Industrial water and wastewater treatment systems, sludge dewatering presses, O&amp;M support, and treatment chemicals via Sri Sastha Traders across India.
            </p>

            <div className="space-y-3 pt-1">
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
                  COIMBATORE HQ
                </p>
                <p className="text-xs leading-relaxed text-white/80">
                  SF.No : 255, Chinnavedampatti, Nallu Kavalai Thottam, Coimbatore – 641006, Tamil Nadu, India
                </p>
              </div>
              <div className="space-y-1">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
                  TIRUPPUR OFFICE
                </p>
                <p className="text-xs leading-relaxed text-white/80">
                  SF No. 668/10A &amp; 668/9B, Surya Nagar 1st Street, Sundamedu, Murugampalayam, Tiruppur – 641605, Tamil Nadu, India
                </p>
              </div>
              <p className="font-mono text-[11px] text-[#7BD957]">
                GSTIN: 33BVQPS2659D1Z9
              </p>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
              NAVIGATION
            </p>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="/solutions" onClick={(e) => handleLink(e, '/solutions')} className="hover:text-white">
                  All solutions
                </a>
              </li>
              <li>
                <a href="/services" onClick={(e) => handleLink(e, '/services')} className="hover:text-white">
                  All services
                </a>
              </li>
              <li>
                <a href="/about" onClick={(e) => handleLink(e, '/about')} className="hover:text-white">
                  About us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => handleLink(e, '/contact')} className="hover:text-white">
                  Get a Quote
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-5">
            <div className="space-y-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
                TREATMENT SYSTEMS
              </p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 font-mono text-xs text-white/80">
                {SOLUTIONS.map((s) => (
                  <a
                    key={s.slug}
                    href={`/solutions/${s.slug}`}
                    onClick={(e) => handleLink(e, `/solutions/${s.slug}`)}
                    className="hover:text-white"
                  >
                    {s.code}
                  </a>
                ))}
                <a
                  href="/multi-disc-screw-press"
                  onClick={(e) => handleLink(e, '/multi-disc-screw-press')}
                  className="text-[#7BD957] hover:text-white font-semibold"
                >
                  SSDW DEWATERING
                </a>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2.5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
                PLANT SERVICES
              </p>
              <ul className="space-y-2 text-xs text-white/80">
                {SERVICES.map((srv) => (
                  <li key={srv.slug}>
                    <a
                      href={`/services/${srv.slug}`}
                      onClick={(e) => handleLink(e, `/services/${srv.slug}`)}
                      className="hover:text-white"
                    >
                      {srv.title}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
              CONTACT DETAILS
            </p>
            <div className="space-y-2.5 text-sm text-white/85">
              <p>
                <a href="tel:+919843608688" className="font-mono hover:text-white">
                  +91 98436 08688
                </a>
              </p>
              <p>
                <a href="mailto:info@sasthawater.co.in" className="hover:text-white">
                  info@sasthawater.co.in
                </a>
              </p>
              <p>
                <a
                  href="https://wa.me/919843608688?text=Hello%20Sastha%20Water%20Technology%2C%20I%20would%20like%20to%20discuss%20a%20water%20treatment%20requirement."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#A7CBF0] hover:text-white"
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

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 Sastha Water Technology · Associated division: Sri Sastha Traders. All rights reserved.</p>
          <p className="font-mono tracking-[0.14em] text-[#A7CBF0]">TREAT · RECOVER · REUSE</p>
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
      className="fixed bottom-5 right-5 z-40 w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#1EBE5B] hover:scale-105 text-white shadow-lg flex items-center justify-center transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366]"
    >
      <WhatsAppIcon className="w-7 h-7" />
    </a>
  )
}
