import { useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, MapPin, PhoneCall } from 'lucide-react'
import { SOLUTIONS, SERVICES } from '../data/siteData'

const CATEGORIES = ['All', 'Treatment', 'Membrane', 'Thermal & ZLD']

export function SolutionsPage({ onNavigate }) {
  const [filter, setFilter] = useState('All')
  const visible =
    filter === 'All' ? SOLUTIONS : SOLUTIONS.filter((s) => s.category === filter)

  return (
    <section className="py-16 lg:py-24 bg-[#F7FAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
            TREATMENT SYSTEMS · 9 SOLUTIONS
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[#092668]">
            Water treatment solutions. Chosen for your water.
          </h1>
          <p className="text-base sm:text-lg text-[#3E4E63] leading-relaxed">
            From primary effluent clarification to high-recovery Reverse Osmosis, Multiple Effect Evaporation, and Zero Liquid Discharge.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                filter === cat
                  ? 'bg-[#092668] text-white shadow-sm'
                  : 'bg-white border border-[#DCE5EE] text-[#3E4E63] hover:text-[#092668] shadow-xs hover:shadow-sm'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((item) => (
            <a
              key={item.slug}
              href={`/solutions/${item.slug}`}
              onClick={(e) => {
                e.preventDefault()
                onNavigate(`/solutions/${item.slug}`)
              }}
              className="group bg-white border border-[#DCE5EE] rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <div>
                <div className="h-48 bg-[#061B4B] relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 font-mono text-xs font-semibold text-[#092668] shadow-xs">
                    {item.code}
                  </span>
                </div>
                <div className="p-6 space-y-3">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#1F6F9B]">
                    {item.category}
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#092668]">
                    {item.name}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#3E4E63]">{item.summary}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2 flex items-center gap-2 text-sm font-semibold text-[#092668]">
                <span>View specifications</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function SolutionDetailPage({ slug, onNavigate }) {
  const item = SOLUTIONS.find((s) => s.slug === slug) || SOLUTIONS[0]
  const related = (item.relatedSlugs || [])
    .map((r) => SOLUTIONS.find((s) => s.slug === r))
    .filter(Boolean)

  return (
    <section className="py-14 lg:py-20 bg-[#F7FAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-16">
        <div className="space-y-8">
          <a
            href="/solutions"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/solutions')
            }}
            className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#1F6F9B] hover:text-[#092668]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All solutions / {item.code}</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
                {item.name} · {item.category}
              </p>
              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.1] text-[#092668]">
                {item.heroTitle}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#3E4E63]">
                {item.summary}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-white border border-[#DCE5EE] rounded-2xl p-4 shadow-xs">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#516278]">
                    Primary objective
                  </p>
                  <p className="text-sm font-semibold text-[#092668] mt-1">
                    {item.primaryObjective}
                  </p>
                </div>
                <div className="bg-white border border-[#DCE5EE] rounded-2xl p-4 shadow-xs">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#516278]">
                    Indicative capacity range
                  </p>
                  <p className="text-sm font-semibold text-[#1F6F9B] mt-1">
                    {item.capacityRange}
                  </p>
                  <p className="text-[11px] text-[#516278] mt-0.5">
                    Indicative range; sized specifically from raw effluent test results
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/contact')
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all"
                >
                  <span>Request Quote for {item.code}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#DCE5EE] bg-[#061B4B] shadow-md aspect-[4/3]">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              PROCESS ARCHITECTURE
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.03em] text-[#092668]">
              How {item.code} operates inside your plant.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {(item.architectureSteps || []).map((st) => (
              <div
                key={st.num}
                className="bg-white border border-[#DCE5EE] rounded-3xl p-6 space-y-3 shadow-sm"
              >
                <p className="font-mono text-xs font-semibold text-[#1F6F9B]">{st.num}</p>
                <h3 className="font-display text-lg font-bold text-[#092668]">{st.title}</h3>
                <p className="text-sm leading-relaxed text-[#3E4E63]">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-[#DCE5EE] rounded-3xl p-8 space-y-4 shadow-sm">
            <h3 className="font-display text-xl font-bold text-[#092668]">
              Common Applications
            </h3>
            <ul className="space-y-3">
              {(item.applications || []).map((app) => (
                <li key={app} className="flex items-start gap-3 text-sm sm:text-base text-[#3E4E63]">
                  <CheckCircle2 className="w-5 h-5 text-[#407816] shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 bg-[#092668] text-white rounded-3xl p-8 flex flex-col justify-between gap-6 shadow-md">
            <div className="space-y-3">
              <h3 className="font-display text-xl font-bold">Need a custom layout?</h3>
              <p className="text-sm leading-relaxed text-[#A7CBF0]">
                Share your raw water analysis and available plant space. Our Tiruppur engineering desk sizes tanks, membranes, and evaporators around site conditions.
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-[#F7FAFD] text-[#092668] text-sm font-semibold shadow-sm self-start"
            >
              <span>Start technical enquiry</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {related.length > 0 && (
          <div className="space-y-6 pt-4 border-t border-[#DCE5EE]">
            <h2 className="font-display text-2xl font-bold text-[#092668]">
              Other treatment technologies
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((rel) => (
                <a
                  key={rel.slug}
                  href={`/solutions/${rel.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(`/solutions/${rel.slug}`)
                  }}
                  className="bg-white border border-[#DCE5EE] rounded-3xl p-6 space-y-2 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
                >
                  <p className="font-mono text-xs font-semibold text-[#1F6F9B]">{rel.code}</p>
                  <h3 className="font-display text-lg font-bold text-[#092668]">{rel.name}</h3>
                  <p className="text-sm text-[#3E4E63] line-clamp-2">{rel.summary}</p>
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export function ServicesPage({ onNavigate }) {
  return (
    <section className="py-16 lg:py-24 bg-[#F7FAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
        <div className="max-w-3xl space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
            OUR SERVICES · LIFECYCLE PLANT SUPPORT ACROSS INDIA
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.1] text-[#092668]">
            Water treatment services, equipment &amp; chemicals.
          </h1>
          <p className="text-base sm:text-lg text-[#3E4E63] leading-relaxed">
            Keep treatment systems running steadily with plant O&amp;M, scheduled annual contracts, sludge dewatering filter presses, and bulk PAC, polyelectrolyte, and RO antiscalant supplies.
          </p>
          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              <span>Discuss service requirements</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="/solutions"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/solutions')
              }}
              className="px-6 py-3 rounded-full border border-[#DCE5EE] bg-white hover:border-[#092668] text-sm font-semibold text-[#092668] shadow-sm transition-all"
            >
              Explore treatment solutions
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map((srv) => (
            <div
              key={srv.slug}
              className="bg-white border border-[#DCE5EE] rounded-3xl overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div>
                <div className="h-52 bg-[#061B4B] relative">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 font-mono text-xs font-semibold text-[#092668] shadow-xs">
                    {srv.code}
                  </span>
                </div>
                <div className="p-8 space-y-4">
                  <h2 className="font-display text-2xl font-bold text-[#092668]">
                    {srv.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-[#3E4E63]">
                    {srv.description}
                  </p>
                  <ul className="space-y-2 pt-2">
                    {srv.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#3E4E63]">
                        <CheckCircle2 className="w-4 h-4 text-[#407816] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-8 pb-8 pt-2">
                <a
                  href={`/services/${srv.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(`/services/${srv.slug}`)
                  }}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#092668] hover:text-[#1F6F9B]"
                >
                  <span>Explore {srv.shortCode} scope</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ServiceDetailPage({ slug, onNavigate }) {
  const srv = SERVICES.find((s) => s.slug === slug) || SERVICES[0]

  return (
    <section className="py-14 lg:py-20 bg-[#F7FAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        <a
          href="/services"
          onClick={(e) => {
            e.preventDefault()
            onNavigate('/services')
          }}
          className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#1F6F9B] hover:text-[#092668]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All services / {srv.shortCode}</span>
        </a>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              {srv.title}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.1] text-[#092668]">
              {srv.heroTitle}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#3E4E63]">
              {srv.description}
            </p>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              <span>Enquire about {srv.shortCode}</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl overflow-hidden border border-[#DCE5EE] bg-[#061B4B] shadow-md aspect-[4/3]">
              <img src={srv.image} alt={srv.title} className="w-full h-full object-cover" />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white border border-[#DCE5EE] rounded-3xl p-8 space-y-6 shadow-sm">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#092668]">
              What is covered in {srv.title}
            </h2>
            <ol className="space-y-4">
              {srv.bullets.map((b, i) => (
                <li
                  key={b}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-[#F7FAFD] border border-[#DCE5EE]"
                >
                  <span className="font-mono text-sm font-semibold text-[#1F6F9B]">
                    0{i + 1}.
                  </span>
                  <span className="text-sm sm:text-base text-[#0D192B]">{b}</span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="lg:col-span-4 bg-white border border-[#DCE5EE] rounded-3xl p-8 space-y-4 shadow-sm self-start">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#407816]">
              ENGAGEMENT APPROACH
            </p>
            <h3 className="font-display text-xl font-bold text-[#092668]">
              {srv.approachTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[#3E4E63]">{srv.approachText}</p>
          </aside>
        </div>
      </div>
    </section>
  )
}

const CAPABILITIES = [
  {
    code: '01 · SUPPLY',
    tab: 'Chemicals & Spares',
    scope: 'Sri Sastha Traders',
    heading: 'Rooted in Tiruppur’s industrial supply network',
    body: 'Operating from Murugampalayam, Tiruppur, our supply division stocks PAC coagulants, polyelectrolytes, RO antiscalants, filter cloths, and replacement spares.',
    focus: ['Bulk treatment chemicals', 'Filter press cloths & spares', 'Prompt regional dispatch'],
  },
  {
    code: '02 · FABRICATION',
    tab: 'Skids & Presses',
    scope: 'Custom Skids',
    heading: 'Fabrication of RO, filtration & sludge dewatering units',
    body: 'Supplying industrial Reverse Osmosis skids, stainless-steel cartridge filter housings, screw presses, and filter presses engineered for corrosive streams.',
    focus: ['RO & UF skids', 'Filter press & screw press units', 'Custom filter housings'],
  },
  {
    code: '03 · TURNKEY',
    tab: 'ETP, STP & ZLD',
    scope: 'Site-Sized KLD',
    heading: 'Complete treatment and closed-loop water reuse plants',
    body: 'End-to-end engineering spanning water sample testing, hydraulic sizing, mechanical erection, commissioning, and ZLD stage integration.',
    focus: ['ETP & packaged STP lines', 'MEE & ATFD integration', 'Closed-loop reuse architecture'],
  },
  {
    code: '04 · LIFECYCLE',
    tab: 'O&M & AMC Support',
    scope: 'Pan-India',
    heading: 'Ongoing operations and chemical continuity across India',
    body: 'Supporting plants post-commissioning with shift O&M teams, preventive AMC audits, membrane cleaning schedules, and timely consumable replenishment.',
    focus: ['Shift O&M staffing', 'Preventive AMC audits', 'Single-source chemical partner'],
  },
]

export function AboutPage({ onNavigate }) {
  const [capIdx, setCapIdx] = useState(0)
  const cap = CAPABILITIES[capIdx]

  return (
    <section className="py-16 lg:py-24 bg-[#F7FAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              ABOUT SASTHA WATER TECHNOLOGY · SRI SASTHA TRADERS
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.1] text-[#092668]">
              Complete water &amp; wastewater engineering in Tiruppur.
            </h1>
            <p className="text-base sm:text-lg text-[#3E4E63] leading-relaxed">
              Sastha Water Technology (associated supply division: Sri Sastha Traders) designs, supplies, installs, and supports industrial water and wastewater treatment plants, sludge dewatering systems, spares, and treatment chemicals across India.
            </p>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all"
            >
              <span>Speak with our engineering team</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="rounded-3xl overflow-hidden border border-[#DCE5EE] bg-[#061B4B] shadow-md aspect-[16/10]">
              <img
                src="/images/hero_water_plant.webp"
                alt="Industrial water and wastewater treatment facility engineered by Sastha Water Technology"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE5EE] bg-white border border-[#DCE5EE] rounded-3xl shadow-sm">
              {[
                { val: '100+', title: 'Successful projects', desc: 'Commissioned treatment & recovery installations' },
                { val: '10+', title: 'Industries served', desc: 'Textile dyeing, food, engineering & utilities' },
                { val: '12+', title: 'Years of experience', desc: 'Field engineering, supply & lifecycle support' },
              ].map((s) => (
                <div key={s.title} className="p-5 space-y-1">
                  <p className="font-display text-2xl font-bold text-[#092668]">{s.val}</p>
                  <p className="text-xs font-semibold text-[#1F6F9B]">{s.title}</p>
                  <p className="text-[11px] text-[#516278]">{s.desc}</p>
                  <p className="text-[10px] text-[#516278] pt-1">
                    * Unverified figure — confirm with company before publishing
                  </p>
                </div>
              ))}
            </div>
            <p className="text-xs text-[#516278]">
              Verification notice: Project count, industry count, and experience figures shown above require confirmation by Sastha Water Technology before final commercial publication.
            </p>
          </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              OUR CAPABILITIES · INTEGRATED DELIVERY
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] leading-[1.1] text-[#092668]">
              Equipment, chemicals, and engineering under one roof.
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {CAPABILITIES.map((c, idx) => (
              <button
                key={c.code}
                type="button"
                onClick={() => setCapIdx(idx)}
                className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                  capIdx === idx
                    ? 'bg-[#092668] border-[#092668] text-white shadow-md'
                    : 'bg-white border-[#DCE5EE] text-[#092668] shadow-xs hover:shadow-sm'
                }`}
              >
                <p className={`font-mono text-[11px] font-semibold ${capIdx === idx ? 'text-[#A7CBF0]' : 'text-[#1F6F9B]'}`}>
                  {c.code}
                </p>
                <p className="font-display text-sm font-bold mt-1">{c.tab}</p>
                <p className={`text-xs mt-0.5 ${capIdx === idx ? 'text-white/80' : 'text-[#516278]'}`}>
                  {c.scope}
                </p>
              </button>
            ))}
          </div>

          <div className="bg-white border border-[#DCE5EE] rounded-3xl p-8 space-y-5 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-xs font-semibold text-[#1F6F9B]">
                {cap.code} · {cap.tab}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#F7FAFD] border border-[#DCE5EE] text-xs font-medium text-[#516278]">
                Scope: {cap.scope}
              </span>
            </div>
            <h3 className="font-display text-2xl font-bold text-[#092668]">{cap.heading}</h3>
            <p className="text-base text-[#3E4E63] leading-relaxed">{cap.body}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {cap.focus.map((f) => (
                <div key={f} className="bg-[#F7FAFD] border border-[#DCE5EE] rounded-2xl p-3.5 text-sm font-medium text-[#092668]">
                  {f}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
              TEAM &amp; COORDINATION
            </p>
            <h2 className="font-display text-3xl font-semibold text-[#092668]">
              Direct engineering and spares support.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#DCE5EE] rounded-3xl p-8 space-y-3 shadow-sm">
              <p className="font-mono text-xs font-semibold text-[#1F6F9B]">
                Process Engineering &amp; Plant Desk
              </p>
              <h3 className="font-display text-xl font-bold text-[#092668]">
                ETP, STP, MBR, RO, MEE &amp; ZLD Systems
              </h3>
              <p className="text-sm leading-relaxed text-[#3E4E63]">
                Designs custom wastewater recovery architectures, membrane skids, evaporators, and sludge dewatering lines tailored to feedwater testing and plant layout.
              </p>
            </div>
            <div className="bg-white border border-[#DCE5EE] rounded-3xl p-8 space-y-3 shadow-sm">
              <p className="font-mono text-xs font-semibold text-[#407816]">
                Equipment, Spares &amp; Chemical Supply
              </p>
              <h3 className="font-display text-xl font-bold text-[#092668]">
                Sri Sastha Traders — Coordination Desk
              </h3>
              <p className="text-sm leading-relaxed text-[#3E4E63]">
                Handles turnkey plant enquiries, filter press plates and cloths, PAC coagulants, polyelectrolytes, RO antiscalants, and scheduled O&amp;M/AMC dispatches.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-[#DCE5EE] rounded-3xl p-8 space-y-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
            LOCATIONS &amp; OPERATIONS · TAMIL NADU
          </p>
          <h2 className="font-display text-2xl font-bold text-[#092668]">
            Plant supply, fabrication &amp; chemical depot.
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#407816] shrink-0 mt-1" />
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#092668]">
                  Coimbatore HQ
                </p>
                <p className="text-sm text-[#3E4E63]">
                  SF.No : 255, Chinnavedampatti, Nallu Kavalai Thottam, Coimbatore – 641006, Tamil Nadu, India
                </p>
                <p className="font-mono text-xs font-semibold text-[#407816]">
                  GSTIN: 33BVQPS2659D1Z9
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#1F6F9B] shrink-0 mt-1" />
              <div className="space-y-1.5">
                <p className="text-sm font-semibold text-[#092668]">
                  Tiruppur Office &amp; Supply Centre
                </p>
                <p className="text-sm text-[#3E4E63]">
                  SF No. 668/10A &amp; 668/9B, Surya Nagar 1st Street, Sundamedu, Murugampalayam, Tiruppur – 641605, Tamil Nadu, India
                </p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Murugampalayam+Tiruppur+641605+Tamil+Nadu"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F6F9B] hover:text-[#092668]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function ContactPage() {
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({
    requirement: 'New installation',
    systemFocus: 'ETP — Effluent Treatment Plant',
    industry: 'Textile Dyeing & Bleaching',
    dailyFlow: '',
    reuseGoal: 'Process water reuse / ZLD',
    step2City: '',
    step2Notes: '',
    fullName: '',
    companyName: '',
    phone: '',
    email: '',
    city: '',
    notes: '',
  })

  const requirements = [
    {
      title: 'New installation',
      desc: 'Plan a new ETP, packaged STP (25 KLD+), RO skid, or ZLD system.',
    },
    {
      title: 'Service & maintenance',
      desc: 'Plant O&M staffing, Annual Maintenance Contract, or filter press retrofits.',
    },
    {
      title: 'Spares & supplies',
      desc: 'Order PAC, polyelectrolytes, RO antiscalants, membranes, or pump spares.',
    },
    {
      title: 'General enquiry',
      desc: 'Wastewater testing, technical consultation, or equipment pricing.',
    },
  ]

  return (
    <section className="py-16 lg:py-24 bg-[#F7FAFD]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#407816]">
            WATER TREATMENT ENQUIRIES · TIRUPPUR, TAMIL NADU · SERVING INDIA
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.1] text-[#092668]">
            Let’s talk about your treatment needs.
          </h1>
          <p className="text-base sm:text-lg text-[#3E4E63] leading-relaxed">
            Share your water test report, daily flow volume, filter press requirement, or chemical inquiry. Our Tiruppur engineering desk reviews every requirement directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white border border-[#DCE5EE] rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="grid grid-cols-3 gap-2 font-mono text-xs">
              {[
                { id: 1, label: '1. Requirement' },
                { id: 2, label: '2. Plant Details' },
                { id: 3, label: '3. Contact' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStep(s.id)}
                  className={`py-2.5 px-3 rounded-xl border text-left font-semibold cursor-pointer shadow-xs ${
                    step === s.id
                      ? 'bg-[#092668] border-[#092668] text-white shadow-sm'
                      : 'bg-[#F7FAFD] border-[#DCE5EE] text-[#516278]'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-[#F2F7EE] border border-[#407816]/30 space-y-2">
                <p className="font-display text-xl font-bold text-[#092668]">
                  Enquiry recorded for {form.requirement}
                </p>
                <p className="text-sm text-[#3E4E63]">
                  Our Tiruppur engineering desk will review your details for {form.systemFocus} and follow up promptly. For immediate assistance, call +91 98436 08688.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  setSubmitted(true)
                }}
                className="space-y-6"
              >
                {step === 1 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#092668]">
                        How can we help?
                      </h2>
                      <p className="text-sm text-[#516278] mt-1">
                        Select your requirement category. We will tailor the next steps accordingly.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {requirements.map((req) => (
                        <button
                          key={req.title}
                          type="button"
                          onClick={() => setForm({ ...form, requirement: req.title })}
                          className={`p-4 rounded-2xl border text-left cursor-pointer shadow-xs transition-all space-y-1 ${
                            form.requirement === req.title
                              ? 'border-[#092668] bg-[#EEF5FB] shadow-sm'
                              : 'border-[#DCE5EE] bg-white hover:shadow-sm'
                          }`}
                        >
                          <p className="text-sm font-semibold text-[#092668]">{req.title}</p>
                          <p className="text-xs text-[#516278] leading-relaxed">{req.desc}</p>
                        </button>
                      ))}
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
                      >
                        <span>Continue</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 2 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#092668]">
                        Share your plant &amp; water details
                      </h2>
                      <p className="text-sm text-[#516278] mt-1">
                        Approximate flow rate, plant city, and feed characteristics help our engineers prepare realistic options.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="systemFocus" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          System or service focus
                        </label>
                        <select
                          id="systemFocus"
                          value={form.systemFocus}
                          onChange={(e) => setForm({ ...form, systemFocus: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm bg-white"
                        >
                          <option>ETP — Effluent Treatment Plant</option>
                          <option>STP — Industrial Sewage Treatment Plant</option>
                          <option>MBR — Membrane Bioreactor</option>
                          <option>RO — Reverse Osmosis</option>
                          <option>MEE — Multiple Effect Evaporator</option>
                          <option>ATFD — Agitated Thin Film Dryer</option>
                          <option>UF / MF — Ultrafiltration / Microfiltration</option>
                          <option>COMPACT MBR — Compact Membrane Bioreactor</option>
                          <option>ZLD — Zero Liquid Discharge</option>
                          <option>Filter Press &amp; Sludge Dewatering</option>
                          <option>O&amp;M or Annual Maintenance Contract</option>
                          <option>PAC, Polyelectrolytes, Antiscalants &amp; Spares</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="industry" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          Industry sector
                        </label>
                        <select
                          id="industry"
                          value={form.industry}
                          onChange={(e) => setForm({ ...form, industry: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm bg-white"
                        >
                          <option>Textile Dyeing &amp; Bleaching</option>
                          <option>Knitwear &amp; Garment Processing</option>
                          <option>Spinning &amp; Printing Mills</option>
                          <option>Food, Dairy &amp; Agro Processing</option>
                          <option>Engineering &amp; Metal Finishing</option>
                          <option>Commercial / Residential STP</option>
                        </select>
                      </div>

                      <div>
                        <label htmlFor="dailyFlow" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          Estimated daily flow (KLD)
                        </label>
                        <input
                          type="text"
                          id="dailyFlow"
                          placeholder="e.g. 25 KLD, 50 KLD, 200 KLD"
                          value={form.dailyFlow}
                          onChange={(e) => setForm({ ...form, dailyFlow: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                        />
                      </div>

                      <div>
                        <label htmlFor="reuseGoal" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          Target outcome
                        </label>
                        <select
                          id="reuseGoal"
                          value={form.reuseGoal}
                          onChange={(e) => setForm({ ...form, reuseGoal: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm bg-white"
                        >
                          <option>Process water reuse / ZLD</option>
                          <option>Permitted discharge / CETP feed</option>
                          <option>Cooling &amp; gardening reuse</option>
                          <option>Chemical supply or plant retrofit</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="step2City" className="block text-xs font-semibold text-[#092668] mb-1.5">
                        Plant city &amp; state
                      </label>
                      <input
                        type="text"
                        id="step2City"
                        placeholder="e.g. Tiruppur, Tamil Nadu"
                        value={form.step2City}
                        onChange={(e) => setForm({ ...form, step2City: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="step2Notes" className="block text-xs font-semibold text-[#092668] mb-1.5">
                        Technical parameters or supply notes (optional)
                      </label>
                      <textarea
                        id="step2Notes"
                        rows={3}
                        placeholder="Optional: COD, TDS, pH, chemical quantity, or filter press requirements"
                        value={form.step2Notes}
                        onChange={(e) => setForm({ ...form, step2Notes: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                      />
                    </div>

                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-5 py-2.5 rounded-full border border-[#DCE5EE] text-sm font-semibold text-[#092668] shadow-xs hover:shadow-sm cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
                      >
                        <span>Continue</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <div className="space-y-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-[#092668]">
                        Your contact details
                      </h2>
                      <p className="text-sm text-[#516278] mt-1">
                        Our Tiruppur team will review your requirement and follow up promptly.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          Your name *
                        </label>
                        <input
                          type="text"
                          id="fullName"
                          required
                          placeholder="Full name"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="companyName" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          Company / Organization
                        </label>
                        <input
                          type="text"
                          id="companyName"
                          placeholder="Factory or organization name"
                          value={form.companyName}
                          onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="phone" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          Phone / WhatsApp number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          required
                          placeholder="+91 98..."
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className="block text-xs font-semibold text-[#092668] mb-1.5">
                          Email address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          required
                          placeholder="you@company.com"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="city" className="block text-xs font-semibold text-[#092668] mb-1.5">
                        Plant location (City, State)
                      </label>
                      <input
                        type="text"
                        id="city"
                        placeholder="e.g. Tiruppur, Tamil Nadu"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                      />
                    </div>

                    <div>
                      <label htmlFor="notes" className="block text-xs font-semibold text-[#092668] mb-1.5">
                        Water test parameters or chemical/equipment notes
                      </label>
                      <textarea
                        id="notes"
                        rows={3}
                        placeholder="Optional: COD, TDS, pH, chemical quantity, or filter press plate count"
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-2xl border border-[#DCE5EE] text-sm"
                      />
                    </div>

                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-5 py-2.5 rounded-full border border-[#DCE5EE] text-sm font-semibold text-[#092668] shadow-xs hover:shadow-sm cursor-pointer"
                      >
                        Back
                      </button>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#092668] hover:bg-[#061B4B] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
                      >
                        <span>Submit Enquiry</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </form>
            )}
          </div>

          <div className="lg:col-span-4 space-y-5">
            <div className="bg-white border border-[#DCE5EE] rounded-3xl p-7 space-y-5 shadow-sm">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#407816]">
                DIRECT COORDINATION
              </p>
              <h2 className="font-display text-xl font-bold text-[#092668]">
                Speak directly with Sastha Water Technology
              </h2>

              <div className="space-y-4 text-sm">
                <div className="pt-2 border-t border-[#DCE5EE]">
                  <p className="font-semibold text-[#092668]">Process Engineering &amp; Plant Desk</p>
                  <p className="text-xs text-[#516278]">ETP, STP, MBR, RO, MEE &amp; ZLD Systems</p>
                  <a href="tel:+919843608688" className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1F6F9B] mt-1">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>+91 98436 08688</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-[#DCE5EE]">
                  <p className="font-semibold text-[#092668]">Equipment, Spares &amp; Chemical Supply</p>
                  <p className="text-xs text-[#516278]">Sri Sastha Traders — Coordination Desk</p>
                  <a href="tel:+919843608688" className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#1F6F9B] mt-1">
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>+91 98436 08688</span>
                  </a>
                </div>

                <div className="pt-2 border-t border-[#DCE5EE]">
                  <p className="text-xs text-[#516278]">General &amp; technical email</p>
                  <a href="mailto:info@sasthawater.co.in" className="font-semibold text-[#092668] hover:text-[#1F6F9B]">
                    info@sasthawater.co.in
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-[#092668] text-white rounded-3xl p-7 space-y-3 shadow-md">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
                TAMIL NADU OFFICES
              </p>
              <h3 className="font-display text-lg font-bold">Sastha Water Technology</h3>
              <p className="text-xs leading-relaxed text-white/80">
                Associated supply division: Sri Sastha Traders. Contact ahead of visiting to review plant layouts or chemical stock.
              </p>
              <div className="pt-2 border-t border-white/10 space-y-1">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
                  Coimbatore HQ
                </p>
                <p className="text-xs leading-relaxed text-white/85">
                  SF.No : 255, Chinnavedampatti, Nallu Kavalai Thottam, Coimbatore – 641006, Tamil Nadu, India
                </p>
              </div>
              <div className="pt-2 border-t border-white/10 space-y-1">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A7CBF0]">
                  Tiruppur Office
                </p>
                <p className="text-xs leading-relaxed text-white/85">
                  SF No. 668/10A &amp; 668/9B, Surya Nagar 1st Street, Sundamedu, Murugampalayam, Tiruppur – 641605, Tamil Nadu, India
                </p>
              </div>
              <p className="font-mono text-[11px] text-[#7BD957] pt-1">
                GSTIN: 33BVQPS2659D1Z9
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Murugampalayam+Tiruppur+641605+Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#A7CBF0] hover:text-white pt-1"
              >
                <span>Find location on Maps</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
