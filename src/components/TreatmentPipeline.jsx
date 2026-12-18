import { useState, useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { PIPELINE_STAGES } from '../data/siteData'

export default function TreatmentPipeline({ onNavigate }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [userLocked, setUserLocked] = useState(false)
  const sectionRef = useRef(null)

  useEffect(() => {
    if (userLocked) return

    const handleScroll = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const viewportH = window.innerHeight
      if (rect.top < viewportH * 0.55 && rect.bottom > viewportH * 0.25) {
        const progress = Math.min(
          1,
          Math.max(0, (viewportH * 0.55 - rect.top) / (rect.height * 0.65))
        )
        const idx = Math.min(
          PIPELINE_STAGES.length - 1,
          Math.floor(progress * PIPELINE_STAGES.length)
        )
        setActiveIndex(idx)
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [userLocked])

  const stage = PIPELINE_STAGES[activeIndex]

  return (
    <section
      ref={sectionRef}
      aria-label="How it works — 7-stage water treatment process timeline"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 bg-white text-[#111111] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              HOW IT WORKS · 7-STAGE PROCESS TIMELINE
            </p>
            <h2 className="font-sans text-2xl sm:text-4xl font-extrabold tracking-[-0.02em] leading-[1.12] text-[#111111]">
              From raw effluent{' '}
              <span className="text-[#0891B2]">to recovered water reuse.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-normal leading-[1.6] text-[#334155]">
            Follow each treatment step from raw industrial inlet through biological, membrane, and thermal recovery to reusable process and agricultural water.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Treatment pipeline stages"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5 mb-8"
        >
          {PIPELINE_STAGES.map((item, idx) => {
            const isActive = idx === activeIndex
            const isCompleted = idx < activeIndex

            return (
              <button
                key={item.code}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setUserLocked(true)
                  setActiveIndex(idx)
                }}
                className={`flex flex-col items-center justify-center rounded-2xl border min-h-[54px] py-3 px-3 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0891B2] border-[#0891B2] text-white shadow-md -translate-y-0.5'
                    : isCompleted
                    ? 'bg-[#E6F6F8] border-[#0891B2]/40 text-[#111111] shadow-xs hover:shadow-sm hover:border-[#0891B2]'
                    : 'bg-white border-black/10 text-[#111111] shadow-xs hover:shadow-sm hover:border-[#0891B2]/60'
                }`}
              >
                <span
                  className={`font-mono text-[10px] font-semibold tracking-[0.12em] ${
                    isActive ? 'text-white/90' : 'text-[#0891B2]'
                  }`}
                >
                  STEP {item.num}
                </span>
                <span
                  className={`font-sans text-base sm:text-lg font-bold tracking-[-0.01em] ${
                    isActive ? 'text-white' : 'text-[#111111]'
                  }`}
                >
                  {item.code}
                </span>
              </button>
            )
          })}
        </div>

        <div key={stage.code} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 rounded-3xl border border-[#CBEBF2] bg-[#E0F7FA] overflow-hidden min-h-[260px] sm:min-h-[360px] shadow-md">
              <img
                src={stage.image}
                alt={`${stage.title} treatment stage`}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <article className="lg:col-span-7 bg-[#E6F6F8] border border-black/8 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#0891B2]">
                  STAGE {stage.num} · <span className="font-mono">{stage.code}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#CBEBF2] text-xs font-medium text-[#334155] shadow-xs">
                  {stage.subtitle}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.015em] text-[#0F2A33]">
                {stage.title}
              </h3>

              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#334155]">
                {stage.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#CBEBF2]">
                <div className="bg-white border border-[#CBEBF2] rounded-2xl p-3.5 space-y-1.5 shadow-xs">
                  <p className="font-sans text-[11px] font-semibold text-[#0891B2]">
                    What is separated
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#0F2A33]">
                    {stage.separated}
                  </p>
                </div>
                <div className="bg-white border border-[#CBEBF2] rounded-2xl p-3.5 space-y-1.5 shadow-xs">
                  <p className="font-sans text-[11px] font-semibold text-[#0891B2]">
                    Resulting water state
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#0F2A33]">
                    {stage.state}
                  </p>
                </div>
                <div className="bg-white border border-[#CBEBF2] rounded-2xl p-3.5 space-y-1.5 shadow-xs">
                  <p className="font-sans text-[11px] font-semibold text-[#0891B2]">
                    Indicative recovery
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed font-semibold text-[#16A34A]">
                    {stage.recovery}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#CBEBF2] flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] text-[#334155]">
                Indicative stage figures depend on site conditions and raw effluent water testing.
              </p>
              {stage.specSlug && (
                <a
                  href={`/solutions/${stage.specSlug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(`/solutions/${stage.specSlug}`)
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 px-5 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all shrink-0"
                >
                  <span>View {stage.ctaCode || stage.code} specifications</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </article>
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
