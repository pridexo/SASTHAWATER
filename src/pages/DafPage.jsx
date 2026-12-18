import { ArrowLeft, ArrowRight, CheckCircle2, Droplets, Filter, Gauge, Layers, PhoneCall, Sparkles, Wind } from 'lucide-react'

const WORKING_STEPS = [
  {
    num: '01',
    title: 'Coagulation & Flocculation',
    desc: 'Raw wastewater is dosed with coagulants (PAC / Alum) and flocculant polymer in a pipe flocculator or mixing tank to bind fine colloids, dyes, and emulsified oils into stable flocs.',
    icon: Droplets,
  },
  {
    num: '02',
    title: 'Air Saturation (4–6 bar)',
    desc: '15%–30% of clarified effluent is recycled into a pressurized air-dissolution vessel at 4–6 bar, where compressed air dissolves into water according to Henry’s Law.',
    icon: Wind,
  },
  {
    num: '03',
    title: 'Micro-Bubble Release',
    desc: 'Pressurized white water passes through pressure-reduction release valves at the flotation inlet, instantly forming a dense cloud of 20–80 µm micro-bubbles.',
    icon: Sparkles,
  },
  {
    num: '04',
    title: 'Flotation & Skimming',
    desc: 'Micro-bubbles attach to flocs and lift them rapidly to the surface. A chain-and-flight skimmer sweeps the float sludge into a discharge hopper while clarified water exits below.',
    icon: Layers,
  },
]

const BENEFITS = [
  'High removal of Total Suspended Solids (TSS): 90%–99%',
  'Exceptional Fats, Oils & Grease (FOG) removal: 90%–98%',
  'Reduces COD & BOD load by 40%–80% ahead of biological ETP/MBR',
  'Compact footprint — 3 to 5× smaller than conventional gravity clarifiers',
  'Produces thicker float sludge (3%–5% solids), cutting dewatering load',
  'Dense 20–80 µm micro-bubbles capture low-density fibers & colloids',
  'Quick startup & shutdown for batch industrial shift schedules',
  'Available in SS304, SS316, FRP, and MS-epoxy skid-mounted packages',
  'Automated recycle pump, air saturation, and surface skimmer control',
  'Pairs seamlessly with Sastha Sludge Dewatering Machine (SSDW Series)',
]

const APPLICATIONS = [
  'Textile dyeing, printing & lint recovery',
  'Food, dairy & beverage processing (FOG)',
  'Pulp, paper & white-water fiber recovery',
  'Slaughterhouses, poultry & meat processing',
  'Oil, refinery & emulsified hydrocarbon ETP',
  'Chemical, pharma & surface-finishing plants',
]

const DAF_MODELS = [
  { model: 'SWT-DAF 5', flow: '5 m³/h', recycle: '1.0–1.5 m³/h', pressure: '4.5–5.5 bar', power: '2.2 kW', moc: 'SS304 / FRP' },
  { model: 'SWT-DAF 10', flow: '10 m³/h', recycle: '2.0–3.0 m³/h', pressure: '4.5–5.5 bar', power: '3.0 kW', moc: 'SS304 / FRP' },
  { model: 'SWT-DAF 20', flow: '20 m³/h', recycle: '4.0–6.0 m³/h', pressure: '4.5–6.0 bar', power: '4.5 kW', moc: 'SS304 / SS316' },
  { model: 'SWT-DAF 30', flow: '30 m³/h', recycle: '6.0–9.0 m³/h', pressure: '4.5–6.0 bar', power: '6.0 kW', moc: 'SS304 / SS316' },
  { model: 'SWT-DAF 50', flow: '50 m³/h', recycle: '10–15 m³/h', pressure: '5.0–6.0 bar', power: '9.5 kW', moc: 'SS304 / SS316' },
  { model: 'SWT-DAF 75', flow: '75 m³/h', recycle: '15–22 m³/h', pressure: '5.0–6.0 bar', power: '13.5 kW', moc: 'SS304 / SS316' },
  { model: 'SWT-DAF 100', flow: '100 m³/h', recycle: '20–30 m³/h', pressure: '5.0–6.0 bar', power: '17.0 kW', moc: 'SS304 / SS316' },
]

const DESIGN_PARAMS = [
  { param: 'Hydraulic Loading Rate (SOR)', value: '3 – 6 m³/m²·hr (up to 10 for light oily streams)' },
  { param: 'Air-Dissolution Pressure', value: '4.0 – 6.0 bar (60 – 90 psi)' },
  { param: 'Micro-Bubble Diameter', value: '20 – 80 µm' },
  { param: 'Recycle Ratio (R/Q)', value: '15% – 30% of influent flow' },
  { param: 'Float Sludge Consistency', value: '3% – 5% dry solids' },
  { param: 'TSS / FOG Removal Efficiency', value: '90% – 99% TSS · 90% – 98% FOG' },
]

export default function DafPage({ onNavigate }) {
  return (
    <div className="bg-[#E6F6F8]">
      {/* Hero Section */}
      <section className="relative bg-[#E0F7FA] text-[#111111] overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(200,162,82,0.22),transparent_55%)]"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-14 sm:py-20 lg:py-24 space-y-10">
          <a
            href="/solutions"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/solutions')
            }}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#0E7490] hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to solutions / DAF Systems</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#0891B2]/30 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0891B2] shadow-xs">
                <Filter className="w-3.5 h-3.5" />
                <span>High-Rate Clarification · DAF Series</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111111]">
                Dissolved Air Flotation (DAF)
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#334155]">
                High-efficiency physical-chemical clarification system that injects pressurized <strong className="text-[#111111]">20–80 µm micro-bubbles</strong> to float suspended solids, fibers, dyes, and fats, oils &amp; grease (FOG) cleanly to the surface — protecting downstream biological, MBR, and RO stages.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl bg-white border border-black/10 p-3.5 shadow-xs">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0E7490]">90–99%</p>
                  <p className="text-[11px] text-[#475569] mt-0.5">TSS Removal</p>
                </div>
                <div className="rounded-2xl bg-white border border-black/10 p-3.5 shadow-xs">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0E7490]">90–98%</p>
                  <p className="text-[11px] text-[#475569] mt-0.5">Oil &amp; Grease (FOG)</p>
                </div>
                <div className="rounded-2xl bg-white border border-black/10 p-3.5 shadow-xs">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0E7490]">5–100+ m³/h</p>
                  <p className="text-[11px] text-[#475569] mt-0.5">Packaged &amp; Custom</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href="/contact"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/contact')
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 px-6 py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold shadow-md transition-all"
                >
                  <span>Request DAF Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="tel:+919843608688"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-[#0E7490]/30 bg-white hover:bg-[#0E7490] hover:text-white text-[#0E7490] text-sm font-semibold shadow-xs transition-all"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>+91 98436 08688</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl overflow-hidden border border-white/20 bg-white shadow-2xl p-3">
                <img
                  src="/images/dissolved-air-flotation.jpg"
                  onError={(e) => {
                    e.currentTarget.src = '/images/treatment_etp_clarifier.webp'
                  }}
                  alt="Sastha Water Technology Dissolved Air Flotation DAF Unit"
                  className="w-full h-full object-cover rounded-2xl aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working Principle */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#CBEBF2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A]">
              WORKING PRINCIPLE
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111111]">
              How Dissolved Air Flotation operates.
            </h2>
            <p className="text-base leading-relaxed text-[#334155]">
              Unlike gravity clarifiers where light particles struggle to settle, DAF uses <strong className="text-[#111111]">Henry’s Law</strong> to dissolve air under pressure (<span className="font-mono font-semibold text-[#111111]">4–6 bar</span>) and release millions of micro-bubbles that lift suspended flocs and oils rapidly to the surface.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {WORKING_STEPS.map((st) => {
              const Icon = st.icon
              return (
                <div
                  key={st.num}
                  className="bg-[#E6F6F8] border border-[#CBEBF2] rounded-3xl p-6 space-y-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#0891B2]">
                      STEP {st.num}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-[#EEF5FB] text-[#111111] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#111111]">
                    {st.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#334155]">
                    {st.desc}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Benefits & Applications */}
      <section className="py-16 lg:py-24 bg-[#E6F6F8] border-b border-[#CBEBF2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 bg-white border border-[#CBEBF2] rounded-3xl p-8 space-y-6 shadow-sm">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A]">
                KEY ADVANTAGES
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                Benefits of Dissolved Air Flotation
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {BENEFITS.map((b) => (
                <div key={b} className="flex items-start gap-2.5 text-sm text-[#334155]">
                  <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 bg-[#E0F7FA] text-[#111111] rounded-3xl p-8 space-y-6 shadow-md">
            <div className="space-y-2">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#7BD957]">
                INDUSTRIES SERVED
              </p>
              <h2 className="font-display text-2xl font-bold">Applications</h2>
            </div>

            <ul className="space-y-3">
              {APPLICATIONS.map((app) => (
                <li
                  key={app}
                  className="flex items-center gap-3 text-sm text-white/90 border-b border-white/10 pb-2.5 last:border-b-0"
                >
                  <span className="w-2 h-2 rounded-full bg-[#7BD957] shrink-0" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#CBEBF2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A] inline-flex items-center gap-2">
              <Gauge className="w-4 h-4" />
              <span>TECHNICAL PARAMETERS</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111111]">
              DAF System Models &amp; Design Criteria
            </h2>
            <p className="text-sm text-[#516278]">
              Indicative packaged skid capacities for reference; custom concrete or SS basins up to 1,000+ m³/h are engineered based on raw effluent jar testing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DESIGN_PARAMS.map((d) => (
              <div
                key={d.param}
                className="bg-[#E6F6F8] border border-[#CBEBF2] rounded-2xl p-5 space-y-1.5 shadow-xs"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#516278]">
                  {d.param}
                </p>
                <p className="font-display text-base font-bold text-[#111111]">
                  {d.value}
                </p>
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#111111]">
              Indicative Packaged DAF Skid Models (5 – 100 m³/h)
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#CBEBF2] shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[680px]">
                <thead>
                  <tr className="bg-[#E0F7FA] text-[#111111]">
                    <th className="py-3.5 px-4 font-semibold">Model</th>
                    <th className="py-3.5 px-4 font-semibold text-center">Design Flow</th>
                    <th className="py-3.5 px-4 font-semibold text-center">Recycle White-Water Flow</th>
                    <th className="py-3.5 px-4 font-semibold text-center">Saturation Pressure</th>
                    <th className="py-3.5 px-4 font-semibold text-center">Connected Power</th>
                    <th className="py-3.5 px-4 font-semibold text-center">MOC Options</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBEBF2] tabular-nums">
                  {DAF_MODELS.map((r, idx) => (
                    <tr
                      key={r.model}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#E6F6F8]'}
                    >
                      <td className="py-3 px-4 font-mono font-semibold text-[#111111] whitespace-nowrap">{r.model}</td>
                      <td className="py-3 px-4 text-center font-semibold text-[#0891B2]">{r.flow}</td>
                      <td className="py-3 px-4 text-center text-[#334155]">{r.recycle}</td>
                      <td className="py-3 px-4 text-center text-[#334155]">{r.pressure}</td>
                      <td className="py-3 px-4 text-center font-medium text-[#111111]">{r.power}</td>
                      <td className="py-3 px-4 text-center text-[#334155]">{r.moc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Product Enquiry */}
      <section className="py-16 lg:py-20 bg-[#E6F6F8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white border border-[#CBEBF2] rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A]">
                DIRECT PRODUCT ENQUIRY
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                Need DAF sizing for your TSS or oil load?
              </h2>
              <p className="text-sm text-[#334155]">
                Share your effluent flow rate, oil &amp; grease level, and TSS with Sastha Water Technology (Coimbatore Head Office &amp; Tiruppur Office) for a tailored DAF proposal.
              </p>
              <p className="text-xs font-mono text-[#0891B2] pt-1">
                +91 98436 08688 · info@sasthawater.co.in
              </p>
            </div>
            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/contact')
              }}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#111111] hover:bg-[#E0F7FA] text-white text-sm font-semibold shadow-md hover:shadow-lg transition-all self-start lg:self-auto shrink-0"
            >
              <span>Get a Quote for DAF</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
