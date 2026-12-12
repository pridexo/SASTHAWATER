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
      // Map section scroll position to stage 0..6 as user scrolls past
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
      aria-label="7-stage water treatment pipeline"
      className="py-14 sm:py-18 lg:py-24 bg-gradient-to-br from-[#E8F3F1] via-[#F1F8FB] to-[#EAF4E6] border-y border-[#C8DAEC] overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              THE TREATMENT PIPELINE · 7 STAGES
            </p>
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12]">
              <span className="text-[#516278]">From raw effluent </span>
              <span className="text-[#092668]">to recovered water reuse.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm font-normal leading-[1.6] text-[#516278]">
            Follow each treatment step from raw industrial inlet through biological, membrane, and thermal recovery to reusable process water.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Treatment pipeline stages"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-8"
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
                className={`flex items-center justify-center rounded-2xl border py-4 px-3 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#092668] border-[#092668] text-white shadow-md'
                    : isCompleted
                    ? 'bg-[#F7FAFD] border-[#1F6F9B]/35 text-[#092668] shadow-xs hover:shadow-sm hover:border-[#1F6F9B]'
                    : 'bg-[#F7FAFD] border-[#DCE5EE] text-[#092668] shadow-xs hover:shadow-sm hover:border-[#1F6F9B]/50'
                }`}
              >
                <span
                  className={`font-display text-base sm:text-lg font-bold tracking-[-0.01em] ${
                    isActive ? 'text-white' : 'text-[#092668]'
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
            <div className="relative flex-1 rounded-3xl border border-[#DCE5EE] bg-[#061B4B] overflow-hidden min-h-[260px] sm:min-h-[360px] shadow-md">
              <img
                src={stage.image}
                alt={`${stage.title} treatment stage`}
                className="absolute inset-0 w-full h-full object-cover object-center"
              />
            </div>
          </div>

          <article className="lg:col-span-7 bg-[#F7FAFD] border border-[#DCE5EE] rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="font-sans text-xs font-semibold uppercase tracking-[0.08em] text-[#1F6F9B]">
                  STAGE {stage.num} · <span className="font-mono">{stage.code}</span>
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#DCE5EE] text-xs font-medium text-[#516278] shadow-xs">
                  {stage.subtitle}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#092668]">
                {stage.title}
              </h3>

              <p className="text-[15px] sm:text-[16px] leading-[1.6] text-[#3E4E63]">
                {stage.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#DCE5EE]">
                <div className="bg-white border border-[#DCE5EE] rounded-2xl p-3.5 space-y-1.5 shadow-xs">
                  <p className="font-sans text-[11px] font-semibold text-[#516278]">
                    What is separated
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#0D192B]">
                    {stage.separated}
                  </p>
                </div>
                <div className="bg-white border border-[#DCE5EE] rounded-2xl p-3.5 space-y-1.5 shadow-xs">
                  <p className="font-sans text-[11px] font-semibold text-[#516278]">
                    Resulting water state
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#0D192B]">
                    {stage.state}
                  </p>
                </div>
                <div className="bg-white border border-[#DCE5EE] rounded-2xl p-3.5 space-y-1.5 shadow-xs">
                  <p className="font-sans text-[11px] font-semibold text-[#516278]">
                    Indicative recovery
                  </p>
                  <p className="text-xs sm:text-[13px] leading-relaxed font-semibold text-[#1F6F9B]">
                    {stage.recovery}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DCE5EE] flex flex-wrap items-center justify-between gap-4">
              <p className="text-[11px] text-[#516278]">
                Indicative stage figures depend on site conditions and raw effluent water testing.
              </p>
              {stage.specSlug && (
                <a
                  href={`/solutions/${stage.specSlug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(`/solutions/${stage.specSlug}`)
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-xs sm:text-sm font-semibold shadow-sm hover:shadow-md transition-all shrink-0"
                >
                  <span>View {stage.ctaCode || stage.code} specifications</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
