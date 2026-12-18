import { useState } from 'react'
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Factory,
  FlaskConical,
  Layers,
  MapPin,
  Quote,
  ShieldCheck,
  Wrench,
} from 'lucide-react'
import { SERVICES } from '../data/siteData'

const SERVICE_ICONS = [Wrench, Layers, FlaskConical, Droplets]

const SERVICE_IMAGES = [
  {
    src: '/images/services/operations.webp',
    alt: 'Technician checking dosing pumps at a sewage treatment plant',
    objectPosition: 'left center',
  },
  {
    src: '/images/services/amc.webp',
    alt: 'Engineer inspecting high-pressure pumps and blower unit with maintenance checklist',
    objectPosition: 'left center',
  },
  {
    src: '/images/services/sludge.webp',
    alt: 'Industrial filter press, screw press, and sludge holding tank dewatering facility',
    objectPosition: 'center',
  },
  {
    src: '/images/services/chemicals.webp',
    alt: 'Organized warehouse of water treatment chemicals, filter cartridges, valves, and pumps',
    objectPosition: 'center',
  },
]

export function ServicesGridSection({ onNavigate }) {
  return (
    <section
      aria-label="Services grid"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 bg-white text-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              SERVICES &amp; LIFECYCLE SUPPORT
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#111111]">
              End-to-end engineering, equipment &amp; chemicals.
            </h2>
          </div>
          <a
            href="/services"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/services')
            }}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0891B2] hover:text-[#16A34A] transition-colors"
          >
            <span>Explore all services</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SERVICES.map((srv, idx) => {
            const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length]
            const imgMeta = SERVICE_IMAGES[idx % SERVICE_IMAGES.length]
            return (
              <a
                key={srv.slug}
                href={`/services/${srv.slug}`}
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate(`/services/${srv.slug}`)
                }}
                className="group bg-white border border-black/8 rounded-[12px] overflow-hidden shadow-sm hover:shadow-lg hover:border-[#0891B2]/50 hover:-translate-y-1 transition-all duration-300 flex flex-col h-full"
              >
                <div className="w-full overflow-hidden rounded-t-[12px] bg-[#E6F6F8] shrink-0">
                  <img
                    src={imgMeta.src}
                    alt={imgMeta.alt}
                    loading="lazy"
                    style={{ objectPosition: imgMeta.objectPosition }}
                    className="block w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-4">
                    <div className="w-11 h-11 rounded-xl bg-[#E6F6F8] text-[#0891B2] group-hover:bg-[#0891B2] group-hover:text-white flex items-center justify-center transition-colors">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-sans text-lg font-bold text-[#111111] group-hover:text-[#0891B2] transition-colors">
                        {srv.title}
                      </h3>
                      <p className="text-sm text-[#334155] leading-relaxed line-clamp-3">
                        {srv.description}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A] mt-auto">
                    <span>View service details</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </a>
            )
          })}
        </div>
      </div>

      {/* Wave divider into #1C1F22 */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" fill="#1C1F22" />
        </svg>
      </div>
    </section>
  )
}

const PROJECTS = [
  {
    title: '500 KLD Textile ZLD & RO Recovery',
    industry: 'Textile & Dyeing',
    location: 'Tiruppur, Tamil Nadu',
    beforeLabel: 'High-TDS Dyeing Effluent',
    afterLabel: '92% Clear Reuse Permeate',
    beforeImage: '/images/treatment_etp_clarifier.webp',
    afterImage: '/images/membrane_ro_skid.webp',
  },
  {
    title: 'High-Rate DAF & ETP for Food Processing',
    industry: 'Food & Beverage',
    location: 'Coimbatore, Tamil Nadu',
    beforeLabel: 'High FOG & Suspended Solids',
    afterLabel: '96% TSS & Oil Removed',
    beforeImage: '/images/dissolved-air-flotation.jpg',
    afterImage: '/images/water_reuse_sample.webp',
  },
  {
    title: 'SSDW-303 Sludge Dewatering & ZLD',
    industry: 'Agriculture & Plant Reuse',
    location: 'Pollachi & Erode, Tamil Nadu',
    beforeLabel: 'Wet Biological Sludge',
    afterLabel: '22% Dry Cake + Reusable Water',
    beforeImage: '/images/multi-disc-screw-press.jpg',
    afterImage: '/images/evaporator_zld_system.webp',
  },
]

export function ProjectsGallerySection() {
  const [viewMode, setViewMode] = useState({})

  const toggleMode = (title, mode) => {
    setViewMode((prev) => ({ ...prev, [title]: mode }))
  }

  return (
    <section
      aria-label="Projects gallery with before and after photos"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 bg-[#E6F6F8] text-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              PROJECTS GALLERY · BEFORE &amp; AFTER
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#111111]">
              Raw effluent to verified reuse.
            </h2>
          </div>
          <p className="text-sm text-[#334155] max-w-md">
            Switch between Before and After stages on each commissioned plant installation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.map((proj) => {
            const isAfter = (viewMode[proj.title] ?? 'after') === 'after'
            return (
              <article
                key={proj.title}
                className="group bg-white border border-black/8 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col"
              >
                <div className="relative h-56 bg-[#1C1F22]/10 overflow-hidden">
                  <img
                    src={isAfter ? proj.afterImage : proj.beforeImage}
                    alt={`${proj.title} — ${isAfter ? proj.afterLabel : proj.beforeLabel}`}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-semibold shadow-xs ${
                      isAfter ? 'bg-[#16A34A] text-white' : 'bg-[#1C1F22] text-white'
                    }`}
                  >
                    {isAfter ? `After: ${proj.afterLabel}` : `Before: ${proj.beforeLabel}`}
                  </span>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0891B2]">
                      {proj.industry}
                    </p>
                    <h3 className="font-sans text-lg font-bold text-[#111111] leading-snug">
                      {proj.title}
                    </h3>
                    <p className="inline-flex items-center gap-1.5 text-xs text-[#334155]">
                      <MapPin className="w-3.5 h-3.5 text-[#0891B2]" />
                      <span>{proj.location}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-black/8">
                    <button
                      type="button"
                      onClick={() => toggleMode(proj.title, 'before')}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        !isAfter
                          ? 'bg-[#1C1F22] text-white shadow-xs'
                          : 'bg-[#E6F6F8] text-[#111111] hover:bg-[#0891B2]/15'
                      }`}
                    >
                      Before
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleMode(proj.title, 'after')}
                      className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                        isAfter
                          ? 'bg-[#16A34A] text-white shadow-xs'
                          : 'bg-[#E6F6F8] text-[#111111] hover:bg-[#16A34A]/15'
                      }`}
                    >
                      After
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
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

const TESTIMONIALS = [
  {
    quote:
      'Sastha Water Technology stabilized our dyeing ETP and ZLD recovery line, cutting fresh borewell draw by more than 85% while keeping our discharge compliant.',
    author: 'Plant Engineering Head',
    company: 'Textile Dyeing Unit, Tiruppur',
  },
  {
    quote:
      'Their SSDW Sludge Dewatering Machine replaced our bulky filter press with continuous automated operation and noticeably lower polymer and power consumption.',
    author: 'Operations Manager',
    company: 'Food & Dairy Processing Facility, Coimbatore',
  },
  {
    quote:
      'From raw effluent lab testing to AMC chemical supply via Sri Sastha Traders, their team supports our treated water reuse for landscape and agricultural irrigation.',
    author: 'Facility Director',
    company: 'Precision Engineering Plant, Hosur',
  },
]

const CERTIFICATES = [
  { title: 'GSTIN Registered', code: '33BVQPS2659D1Z9', icon: ShieldCheck },
  { title: 'TNPCB & ZLD Ready', code: 'Closed-Loop Effluent Design', icon: Award },
  { title: 'SS304 / SS316 Build', code: 'Corrosion-Grade Equipment', icon: Factory },
  { title: 'Sri Sastha Traders', code: 'Certified Chemical & AMC Desk', icon: CheckCircle2 },
]

export function TestimonialsAndCertsSection() {
  const [active, setActive] = useState(0)
  const prev = () => setActive((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
  const next = () => setActive((i) => (i + 1) % TESTIMONIALS.length)
  const current = TESTIMONIALS[active]

  return (
    <section
      aria-label="Testimonials carousel and certificates"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 bg-[#E6F6F8] text-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 space-y-14">
        {/* Testimonials Carousel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              CLIENT TESTIMONIALS
            </p>
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-[-0.02em] text-[#111111]">
              Trusted by plant teams across Tamil Nadu.
            </h2>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-10 h-10 rounded-full bg-white border border-black/10 text-[#111111] hover:bg-[#0891B2] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-10 h-10 rounded-full bg-white border border-black/10 text-[#111111] hover:bg-[#0891B2] hover:text-white flex items-center justify-center shadow-xs transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-1.5 pl-2">
                {TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.company}
                    type="button"
                    aria-label={`View testimonial ${idx + 1}`}
                    onClick={() => setActive(idx)}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      idx === active ? 'w-6 bg-[#16A34A]' : 'w-2 bg-black/20'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-black/8 rounded-3xl p-8 sm:p-10 shadow-md space-y-6">
              <Quote className="w-8 h-8 text-[#0891B2]" />
              <p className="text-base sm:text-xl font-medium leading-relaxed text-[#111111]">
                “{current.quote}”
              </p>
              <div className="pt-4 border-t border-black/8 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-bold text-[#111111]">{current.author}</p>
                  <p className="text-xs font-semibold text-[#0891B2]">{current.company}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#16A34A]">
                  {active + 1} / {TESTIMONIALS.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Certificates & Approvals Row */}
        <div className="space-y-4">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
            CERTIFICATES, COMPLIANCE &amp; APPROVALS
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CERTIFICATES.map((cert) => {
              const Icon = cert.icon
              return (
                <div
                  key={cert.title}
                  className="bg-white border border-black/8 rounded-2xl p-5 shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center gap-3.5"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E6F6F8] text-[#0891B2] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111111] truncate">{cert.title}</p>
                    <p className="text-xs text-[#334155] truncate">{cert.code}</p>
                  </div>
                </div>
              )
            })}
          </div>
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

const FAQS = [
  {
    q: 'What water treatment systems does Sastha Water Technology design and supply?',
    a: 'We design, supply, install, and maintain industrial ETP, STP, MBR, RO, MEE, ATFD, UF/MF, Compact MBR, and Zero Liquid Discharge (ZLD) systems, along with stainless-steel Sludge Dewatering Machines (SSDW Series), Dissolved Air Flotation (DAF) units, and treatment chemicals.',
  },
  {
    q: 'Is treated water engineered for drinking or industrial & agricultural reuse?',
    a: 'Our core systems are engineered specifically for industrial wastewater treatment—reclaiming effluent into clean water for industrial plant processes, boiler/cooling makeup, and agricultural irrigation rather than municipal drinking water.',
  },
  {
    q: 'What are the specifications of the Sastha Sludge Dewatering Machine (SSDW Series)?',
    a: 'The SSDW Series ranges from SSDW 150 to SSDW 404, handling 4–640 kg/h dry sludge across concentrations from 2,000 mg/L to 50,000 mg/L, with 0.4 kW to 7.5 kW total power, >95% biological sludge recovery, and minimum 20% dry solid cake content.',
  },
  {
    q: 'Where is Sastha Water Technology located?',
    a: 'Headquartered at SF.No : 255, Chinnavedampatti, Nallu Kavalai Thottam, Coimbatore – 641006, Tamil Nadu, with an office and chemical supply centre in Murugampalayam, Tiruppur – 641605. Phone/WhatsApp: +91 98436 08688.',
  },
]

export function FaqAndQuoteSection() {
  const [openIdx, setOpenIdx] = useState(0)
  const [form, setForm] = useState({
    name: '',
    phone: '',
    industry: 'Textile & Dyeing',
    requirement: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    const msg = encodeURIComponent(
      `Hello Sastha Water Technology, I need a quote.\nName: ${form.name}\nPhone: ${form.phone}\nIndustry: ${form.industry}\nRequirement: ${form.requirement}`
    )
    window.open(`https://wa.me/919843608688?text=${msg}`, '_blank', 'noopener,noreferrer')
  }

  return (
    <section
      aria-label="Frequently asked questions and quote form"
      className="relative pt-16 sm:pt-20 pb-24 sm:pb-28 bg-white text-[#111111]"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* FAQ Accordion */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
              FREQUENTLY ASKED QUESTIONS
            </p>
            <h2 className="font-sans text-3xl font-extrabold tracking-[-0.02em] text-[#111111]">
              Engineering &amp; plant support answers.
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx
              return (
                <div
                  key={item.q}
                  className="bg-[#E6F6F8]/55 border border-black/8 rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#E6F6F8] transition-colors"
                  >
                    <span className="text-sm sm:text-base font-bold text-[#111111]">{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#0891B2] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 text-sm leading-relaxed text-[#334155]">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Quote Form with name, phone, industry and requirement */}
        <div className="lg:col-span-6">
          <form
            onSubmit={handleSubmit}
            className="bg-[#E6F6F8] border border-[#0891B2]/20 rounded-3xl p-6 sm:p-8 shadow-md space-y-4"
          >
            <div className="space-y-1.5 pb-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0891B2]">
                REQUEST A QUOTE
              </p>
              <h3 className="font-sans text-2xl font-extrabold text-[#111111]">
                Tell us about your plant requirement.
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1.5">Name *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#0891B2]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#111111] mb-1.5">Phone *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+91 98..."
                  className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#0891B2]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1.5">Industry *</label>
              <select
                value={form.industry}
                onChange={(e) => setForm({ ...form, industry: e.target.value })}
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#0891B2]"
              >
                <option>Textile &amp; Dyeing</option>
                <option>Food &amp; Beverage</option>
                <option>Engineering &amp; Manufacturing</option>
                <option>Agriculture Reuse</option>
                <option>Hospitality / Commercial STP</option>
                <option>Other Industrial</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#111111] mb-1.5">
                Requirement (Plant capacity, ETP / RO / DAF / SSDW / ZLD / Chemicals) *
              </label>
              <textarea
                rows={3}
                required
                value={form.requirement}
                onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                placeholder="e.g. 250 KLD ETP + RO for agricultural/plant reuse"
                className="w-full rounded-xl border border-black/10 bg-white px-4 py-2.5 text-sm text-[#111111] focus:outline-none focus:border-[#0891B2]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {submitted ? (
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Prepared for WhatsApp Engineering Desk.</span>
                </p>
              ) : (
                <p className="text-xs text-[#334155]">Direct response from Coimbatore HQ.</p>
              )}
              <button
                type="submit"
                className="inline-flex min-h-[46px] items-center gap-2 px-7 py-2.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-sm font-semibold shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <span>Get a Quote</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Wave divider into #1C1F22 Footer */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
        <svg viewBox="0 0 1440 64" preserveAspectRatio="none" className="w-full h-10 sm:h-14">
          <path d="M0,32 C360,64 1080,0 1440,32 L1440,64 L0,64 Z" fill="#1C1F22" />
        </svg>
      </div>
    </section>
  )
}
