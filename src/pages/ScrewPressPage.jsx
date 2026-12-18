import { ArrowLeft, ArrowRight, CheckCircle2, Droplets, Gauge, Layers, PhoneCall, Settings, ShieldCheck, Zap } from 'lucide-react'

const CONFIG_ROWS = [
  { model: 'SSDW 150', ds: '4–14 kg/h', c2k: '~2', c10k: '~0.6', c20k: '~0.5', c30k: '~0.4', c40k: '~0.3', c50k: '~0.28' },
  { model: 'SSDW 201', ds: '8–20 kg/h', c2k: '~4', c10k: '~1.2', c20k: '~0.75', c30k: '~0.6', c40k: '~0.5', c50k: '~0.4' },
  { model: 'SSDW 202', ds: '16–40 kg/h', c2k: '~8', c10k: '~2.4', c20k: '~1.5', c30k: '~1.2', c40k: '~1', c50k: '~0.8' },
  { model: 'SSDW 301', ds: '40–70 kg/h', c2k: '~10', c10k: '~3', c20k: '~2.5', c30k: '~2', c40k: '~1.5', c50k: '~1.4' },
  { model: 'SSDW 302', ds: '40–140 kg/h', c2k: '~20', c10k: '~6', c20k: '~5', c30k: '~4', c40k: '~3', c50k: '~2.8' },
  { model: 'SSDW 303', ds: '60–210 kg/h', c2k: '~30', c10k: '~9', c20k: '~7.5', c30k: '~6', c40k: '~4.5', c50k: '~4.2' },
  { model: 'SSDW 401', ds: '67.5–160 kg/h', c2k: '~33.7', c10k: '~10', c20k: '~6.5', c30k: '~5', c40k: '~4', c50k: '~3.2' },
  { model: 'SSDW 402', ds: '135–320 kg/h', c2k: '~67.5', c10k: '~20', c20k: '~13', c30k: '~10', c40k: '~8', c50k: '~6.4' },
  { model: 'SSDW 403', ds: '200–480 kg/h', c2k: '~100', c10k: '~30', c20k: '~19.5', c30k: '~12', c40k: '~12', c50k: '~9.6' },
  { model: 'SSDW 404', ds: '266–640 kg/h', c2k: '~133', c10k: '~40', c20k: '~26', c30k: '~20', c40k: '~16', c50k: '~12.8' },
]

const CAPACITY_ROWS = [
  { model: 'SSDW 150', dia: '150 mm', qty: 1, screwPw: '0.2 kW', agPw: '0.2 kW', totalPw: '0.4 kW', water: 20, weight: 205 },
  { model: 'SSDW 201', dia: '200 mm', qty: 1, screwPw: '0.37 kW', agPw: '0.2 kW', totalPw: '0.57 kW', water: 30, weight: 290 },
  { model: 'SSDW 202', dia: '200 mm', qty: 2, screwPw: '0.74 kW', agPw: '0.2 kW', totalPw: '0.94 kW', water: 30, weight: 470 },
  { model: 'SSDW 301', dia: '300 mm', qty: 1, screwPw: '0.55 kW', agPw: '0.4 kW', totalPw: '0.95 kW', water: 40, weight: 820 },
  { model: 'SSDW 302', dia: '300 mm', qty: 2, screwPw: '1.1 kW', agPw: '0.55 kW', totalPw: '1.65 kW', water: 80, weight: 1350 },
  { model: 'SSDW 303', dia: '300 mm', qty: 3, screwPw: '1.65 kW', agPw: '0.55 kW', totalPw: '2.2 kW', water: 120, weight: 1820 },
  { model: 'SSDW 401', dia: '400 mm', qty: 1, screwPw: '1.1 kW', agPw: '0.55 kW', totalPw: '1.65 kW', water: 70, weight: 1990 },
  { model: 'SSDW 402', dia: '400 mm', qty: 2, screwPw: '3 kW', agPw: '0.75 kW', totalPw: '3.75 kW', water: 140, weight: 3310 },
  { model: 'SSDW 403', dia: '400 mm', qty: 3, screwPw: '4.5 kW', agPw: '1.1 kW', totalPw: '5.6 kW', water: 210, weight: 4380 },
  { model: 'SSDW 404', dia: '400 mm', qty: 4, screwPw: '6 kW', agPw: '0.75 kW × 2', totalPw: '7.5 kW', water: 280, weight: 6170 },
]

const BENEFITS = [
  'Feed sludge directly taken from the aeration tank',
  'Applicable to concentrations from 2,000 mg/L to 50,000 mg/L',
  'High recovery rate: >95% for bio sludge and 50–60% for chemical sludge',
  'Consistent cake moisture maintained between 70% and 80%',
  'Simple installation with a compact, small footprint',
  'Simple automatic (or manual) continuous operation',
  'Enclosed, odourless dewatering process',
  'Low energy consumption (0.4 kW – 7.5 kW)',
  'Low wash water consumption (0.1–0.2 MPa, no high-pressure pump required)',
  'Simple, low maintenance with self-cleaning moving rings',
  'Low noise and minimal vibration levels',
  'High-quality stainless steel workmanship for wide industrial applications',
]

const APPLICATIONS = [
  'Dyeing and printing ETP',
  'Domestic and municipal STP',
  'Paper and pulp industries',
  'Food & beverage industries',
  'Chemical industries',
  'Oil & oily sludge industries',
]

const WORKING_STEPS = [
  {
    num: '01',
    title: 'Inlet & Flow Optimization',
    desc: 'Liquid sludge is pumped into the Inlet Chamber via an external feed pump. An integrated overflow returns excess flow back to the source tank to keep throughput steady.',
    icon: Droplets,
  },
  {
    num: '02',
    title: 'Polymer Flocculation',
    desc: 'Sludge flows over a V-notch weir into the Flocculation Chamber, where polymer (PAM) is slowly mixed by a vertical paddle mixer to aggregate fine solids into dense flocs.',
    icon: Settings,
  },
  {
    num: '03',
    title: 'Thickening & Dewatering Drum',
    desc: 'Flocculated sludge enters the variable-pitch helix screw inside a cylinder of fixed and moving stainless-steel rings (0.5 mm to 0.1 mm gap) for continuous self-cleaning thickening and compression.',
    icon: Layers,
  },
  {
    num: '04',
    title: 'Filtrate & Dry Cake Discharge',
    desc: 'Clean filtrate drains into the lower collection tray for return to the plant headworks, while dewatered sludge cake (min. 20% solid content) discharges continuously at the end plate.',
    icon: ShieldCheck,
  },
]

export default function ScrewPressPage({ onNavigate }) {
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
            <span>Back to solutions / SSDW Series</span>
          </a>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#16A34A]/40 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#16A34A] shadow-xs">
                <Zap className="w-3.5 h-3.5" />
                <span>Signature High-Selling Product · SSDW Series</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#111111]">
                Sludge Dewatering Machine
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#334155]">
                Engineered stainless-steel sludge dewatering machine that progressively thickens and dewaters chemical and biological sludge with low speed rotation, low power consumption, and automatic self-cleaning operation — achieving a minimum solid content of <strong className="text-[#111111]">20%</strong>.
              </p>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="rounded-2xl bg-white border border-black/10 p-3.5 shadow-xs">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0E7490]">20%+</p>
                  <p className="text-[11px] text-[#475569] mt-0.5">Min. Solid Content</p>
                </div>
                <div className="rounded-2xl bg-white border border-black/10 p-3.5 shadow-xs">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0E7490]">&gt;95%</p>
                  <p className="text-[11px] text-[#475569] mt-0.5">Bio Sludge Recovery</p>
                </div>
                <div className="rounded-2xl bg-white border border-black/10 p-3.5 shadow-xs">
                  <p className="font-display text-xl sm:text-2xl font-bold text-[#0E7490]">0.4–7.5 kW</p>
                  <p className="text-[11px] text-[#475569] mt-0.5">Low Energy Range</p>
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
                  <span>Request SSDW Quote</span>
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
                  src="/images/multi-disc-screw-press.jpg"
                  onError={(e) => {
                    e.currentTarget.src = '/images/treatment_etp_clarifier.webp'
                  }}
                  alt="Sastha Water Technologies Sludge Dewatering Machine SSDW Series"
                  className="w-full h-full object-cover rounded-2xl aspect-[16/10]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Working Description */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#CBEBF2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A]">
              WORKING DESCRIPTION
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111111]">
              How the Sludge Dewatering Machine operates.
            </h2>
            <p className="text-base leading-relaxed text-[#334155]">
              A variable-pitch helix screw operates within a cylinder of fixed and moving stainless-steel rings. Fixed rings form a static structure while moving rings ensure continuous self-cleaning as the gap narrows progressively from <span className="font-mono font-semibold text-[#111111]">0.5 mm</span> to <span className="font-mono font-semibold text-[#111111]">0.1 mm</span>.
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
                Benefits of Sludge Dewatering Machine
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

      {/* Technical Specifications Tables */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#CBEBF2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
          <div className="space-y-3 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A] inline-flex items-center gap-2">
              <Gauge className="w-4 h-4" />
              <span>TECHNICAL PARAMETERS</span>
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#111111]">
              SSDW Series Specifications
            </h2>
            <p className="text-sm text-[#516278]">
              The specifications and parameters below are for engineering reference only; exact sizing is confirmed after sludge testing.
            </p>
          </div>

          {/* Table 1: Configuration */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#111111]">
              Sludge Dewatering Machine — Technical Parameter (For Configuration)
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#CBEBF2] shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[780px]">
                <thead>
                  <tr className="bg-[#E0F7FA] text-[#111111]">
                    <th className="py-3.5 px-4 font-semibold">Model</th>
                    <th className="py-3.5 px-4 font-semibold">DS Standard Capacity<br /><span className="text-[11px] font-normal text-[#A7CBF0]">(Absolute Dry Sludge)</span></th>
                    <th className="py-3.5 px-3 font-semibold text-center">2,000 mg/L</th>
                    <th className="py-3.5 px-3 font-semibold text-center">10,000 mg/L</th>
                    <th className="py-3.5 px-3 font-semibold text-center">20,000 mg/L</th>
                    <th className="py-3.5 px-3 font-semibold text-center">30,000 mg/L</th>
                    <th className="py-3.5 px-3 font-semibold text-center">40,000 mg/L</th>
                    <th className="py-3.5 px-3 font-semibold text-center">50,000 mg/L</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBEBF2] tabular-nums">
                  {CONFIG_ROWS.map((r, idx) => (
                    <tr
                      key={r.model}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#E6F6F8]'}
                    >
                      <td className="py-3 px-4 font-mono font-semibold text-[#111111] whitespace-nowrap">{r.model}</td>
                      <td className="py-3 px-4 font-medium text-[#0891B2] whitespace-nowrap">{r.ds}</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.c2k} m³/h</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.c10k} m³/h</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.c20k} m³/h</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.c30k} m³/h</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.c40k} m³/h</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.c50k} m³/h</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Table 2: Capacity */}
          <div className="space-y-3">
            <h3 className="font-display text-lg font-bold text-[#111111]">
              Sludge Dewatering Machine — Technical Parameter (For Capacity)
            </h3>
            <div className="overflow-x-auto rounded-2xl border border-[#CBEBF2] shadow-sm">
              <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[780px]">
                <thead>
                  <tr className="bg-[#E0F7FA] text-[#111111]">
                    <th className="py-3.5 px-4 font-semibold">Model</th>
                    <th className="py-3.5 px-3 font-semibold text-center">Screw Diameter</th>
                    <th className="py-3.5 px-3 font-semibold text-center">Screw Qty</th>
                    <th className="py-3.5 px-3 font-semibold text-center">Screw Power</th>
                    <th className="py-3.5 px-3 font-semibold text-center">Agitator Power</th>
                    <th className="py-3.5 px-3 font-semibold text-center">Total Power</th>
                    <th className="py-3.5 px-3 font-semibold text-center">Flushing Water (L/H)</th>
                    <th className="py-3.5 px-3 font-semibold text-center">Weight (KG)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBEBF2] tabular-nums">
                  {CAPACITY_ROWS.map((r, idx) => (
                    <tr
                      key={r.model}
                      className={idx % 2 === 0 ? 'bg-white' : 'bg-[#E6F6F8]'}
                    >
                      <td className="py-3 px-4 font-mono font-semibold text-[#111111] whitespace-nowrap">{r.model}</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.dia}</td>
                      <td className="py-3 px-3 text-center font-semibold text-[#111111]">{r.qty}</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.screwPw}</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.agPw}</td>
                      <td className="py-3 px-3 text-center font-semibold text-[#0891B2]">{r.totalPw}</td>
                      <td className="py-3 px-3 text-center text-[#334155]">{r.water}</td>
                      <td className="py-3 px-3 text-center font-medium text-[#111111]">{r.weight}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-[#516278]">
              Flushing pressure: 0.1 MPa – 0.2 MPa across all SSDW models (no high-pressure flushing device required).
            </p>
          </div>
        </div>
      </section>

      {/* Contact Strip from Brochure */}
      <section className="py-16 lg:py-20 bg-[#E6F6F8]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="bg-white border border-[#CBEBF2] rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-2 max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#16A34A]">
                DIRECT PRODUCT ENQUIRY
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#111111]">
                Need sizing help for your sludge load?
              </h2>
              <p className="text-sm text-[#334155]">
                Contact Sastha Water Technologies, Tiruppur for SSDW model selection, pricing, and on-site commissioning.
              </p>
              <p className="text-xs font-mono text-[#0891B2] pt-1">
                +91 98436 08688 · sasthawatertechnologies@gmail.com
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
              <span>Get a Quote for Sludge Dewatering Machine</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
