import { useState, useRef, useEffect, useLayoutEffect } from 'react'
import { ArrowRight, ChevronDown, PhoneCall, X } from 'lucide-react'
import { SOLUTIONS, SERVICES } from '../data/siteData'

const DROPDOWN_SOLUTION_SLUGS = ['etp', 'stp', 'mbr', 'ro', 'mee', 'atfd', 'zld']

const NAV_ITEMS = [
  { key: 'home', label: 'Home', path: '/' },
  { key: 'solutions', label: 'Solutions', path: '/solutions', dropdown: 'solutions' },
  { key: 'services', label: 'Services', path: '/services', dropdown: 'services' },
  { key: 'about', label: 'About', path: '/about' },
  { key: 'contact', label: 'Contact', path: '/contact' },
]

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
const lerp = (a, b, t) => a + (b - a) * t
const easeInOutCubic = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

function getActiveIndex(path) {
  if (path.startsWith('/solutions')) return 1
  if (path.startsWith('/services')) return 2
  if (path === '/about') return 3
  if (path === '/contact') return 4
  return 0
}

function mixColor(a, b, t) {
  const r = Math.round(lerp(a[0], b[0], t))
  const g = Math.round(lerp(a[1], b[1], t))
  const bl = Math.round(lerp(a[2], b[2], t))
  return `rgb(${r},${g},${bl})`
}

const INACTIVE_RGB = [82, 82, 91] // #52525B
const ACTIVE_RGB = [17, 17, 17] // #111111

const DOT_SIZE = 9
const DOT_GAP = 7
const DOT_LEAD = 4
const WORD_GAP = 26
const FLIGHT_MS = 540
const LAND_MS = 240
const ARC_PCT = 38
const MIN_ARC = 18
const STRETCH = 38
const TAKEOFF_SQUASH = 18
const LAND_SQUASH = 24
const LEAN_PX = 4
const SLOT_W = DOT_SIZE + DOT_GAP + DOT_LEAD

export default function Navbar({ currentPath, onNavigate }) {
  const [openMenu, setOpenMenu] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)
  const barRef = useRef(null)
  const dotRef = useRef(null)
  const spacerRefs = useRef([])
  const itemRefs = useRef([])
  const labelRefs = useRef([])

  const activeIdx = getActiveIndex(currentPath)

  const stRef = useRef({
    active: activeIdx,
    slots: NAV_ITEMS.map((_, j) => (j === activeIdx ? 1 : 0)),
    slotFrom: NAV_ITEMS.map((_, j) => (j === activeIdx ? 1 : 0)),
    lit: NAV_ITEMS.map((_, j) => (j === activeIdx ? 1 : 0)),
    colors: NAV_ITEMS.map(() => ''),
    flight: null,
    landT: -1e9,
    dotX: NaN,
    dotY: NaN,
    lean: 0,
    simT: 0,
    hoverIdx: -1,
    reduced: false,
    select: null,
  })

  useEffect(() => {
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null)
      }
    }
    document.addEventListener('mousedown', handleOutside)
    return () => document.removeEventListener('mousedown', handleOutside)
  }, [])

  // Trigger ballistic hop whenever route changes
  useEffect(() => {
    if (stRef.current.select) {
      stRef.current.select(activeIdx)
    }
  }, [activeIdx])

  useLayoutEffect(() => {
    const st = stRef.current
    try {
      st.reduced =
        typeof window !== 'undefined' &&
        !!window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    } catch {
      st.reduced = false
    }

    const geomOf = (i) => {
      const el = itemRefs.current[i]
      const bar = barRef.current
      if (!el || !bar) return { l: 0, w: 0, mid: 0 }
      const er = el.getBoundingClientRect()
      const br = bar.getBoundingClientRect()
      return {
        l: er.left - br.left,
        w: er.width,
        mid: er.top - br.top + er.height / 2,
      }
    }

    const select = (i) => {
      if (i < 0 || i >= NAV_ITEMS.length) return
      if (st.reduced) {
        st.active = i
        st.flight = null
        return
      }
      if (i === st.active) return
      let before = 0
      for (let j = 0; j <= i; j++) before += (st.slots[j] || 0) * SLOT_W
      const g = geomOf(i)
      const finalL = g.l - before + SLOT_W
      const tx = finalL - DOT_GAP - DOT_SIZE / 2
      const x0 = isFinite(st.dotX) ? st.dotX : tx
      const y0 = isFinite(st.dotY) ? st.dotY : g.mid
      const dist = Math.abs(tx - x0)
      const h = Math.min(34, Math.max(MIN_ARC, (dist * ARC_PCT) / 100))

      st.slotFrom = st.slots.slice()
      st.flight = { t0: st.simT, x0, y0, h }
      st.active = i
    }
    st.select = select

    const tick = (dtReal) => {
      const N = NAV_ITEMS.length
      st.simT += dtReal * 1000

      let p = 1
      if (st.flight) p = clamp((st.simT - st.flight.t0) / FLIGHT_MS, 0, 1)
      const eS = easeInOutCubic(p)

      for (let j = 0; j < N; j++) {
        const tgt = j === st.active ? 1 : 0
        st.slots[j] = st.flight ? lerp(st.slotFrom[j] ?? 0, tgt, eS) : tgt
        const sp = spacerRefs.current[j]
        if (sp) sp.style.width = `${(st.slots[j] * SLOT_W).toFixed(2)}px`
      }

      const geom = []
      for (let j = 0; j < N; j++) geom.push(geomOf(j))

      const ga = geom[st.active]
      if (!ga) return

      const tx = ga.l - DOT_GAP - DOT_SIZE / 2
      const ty = ga.mid
      let x = tx
      let y = ty
      let sx = 1
      let sy = 1
      const fl = st.flight

      if (fl && p < 1) {
        x = lerp(fl.x0, tx, p)
        y = lerp(fl.y0, ty, p) - 4 * fl.h * p * (1 - p)
        const hopK = clamp(fl.h / Math.max(1, DOT_SIZE * 2), 0, 1)
        const k = clamp(Math.min(p, 1 - p) / 0.15, 0, 1) * hopK * (STRETCH / 100)
        sx = 1 - 0.65 * k
        sy = 1 + k
        if (p < 0.1) {
          const q = (TAKEOFF_SQUASH / 100) * (1 - p / 0.1)
          sx *= 1 + q
          sy *= 1 - q
        }
        st.lean = 0
      } else {
        if (fl) {
          st.flight = null
          st.landT = fl.t0 + FLIGHT_MS
        }
        let leanTarget = 0
        if (st.hoverIdx >= 0 && st.hoverIdx !== st.active) {
          leanTarget = Math.sign(geom[st.hoverIdx].l - ga.l) * LEAN_PX
        }
        st.lean += (leanTarget - st.lean) * (1 - Math.exp(-dtReal / 0.12))
        x = tx + st.lean

        const tl = st.simT - st.landT
        if (tl >= 0 && tl < LAND_MS) {
          const k = tl / LAND_MS
          const L = (LAND_SQUASH / 100) * (1 - k) * (1 - k) * Math.cos(k * Math.PI * 1.5)
          sx = 1 + L
          sy = 1 - L
        }
      }

      st.dotX = x
      st.dotY = y
      const dot = dotRef.current
      if (dot) {
        const r = DOT_SIZE / 2
        dot.style.transform = `translate(${(x - r).toFixed(2)}px, ${(y - r).toFixed(
          2
        )}px) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`
      }

      const kf = dtReal > 0 ? 1 - Math.exp((-dtReal * 3) / 0.12) : 1
      for (let j = 0; j < N; j++) {
        const tgt = j === st.active ? 1 : j === st.hoverIdx ? 0.75 : 0
        st.lit[j] = st.reduced ? tgt : lerp(st.lit[j] ?? tgt, tgt, kf)
        const c = mixColor(INACTIVE_RGB, ACTIVE_RGB, clamp(st.lit[j], 0, 1))
        const el = labelRefs.current[j]
        if (el && st.colors[j] !== c) {
          el.style.color = c
          st.colors[j] = c
        }
      }
    }

    tick(0)

    let raf = 0
    let last = -1
    const loop = (now) => {
      const dt = last < 0 ? 0 : Math.min(1 / 20, (now - last) / 1000)
      last = now
      tick(dt)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      st.select = null
    }
  }, [])

  const dropdownSolutions = DROPDOWN_SOLUTION_SLUGS.map((slug) =>
    SOLUTIONS.find((s) => s.slug === slug)
  ).filter(Boolean)

  const handleLink = (e, path, idx) => {
    e.preventDefault()
    if (typeof idx === 'number' && stRef.current.select) {
      stRef.current.select(idx)
    }
    setOpenMenu(null)
    setMobileOpen(false)
    onNavigate(path)
  }

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-black/10 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4 sm:gap-6">
        <a
          href="/"
          onClick={(e) => handleLink(e, '/', 0)}
          className="flex items-center gap-3 min-w-0 shrink-0"
        >
          <img
            src="/logo.png"
            alt="Sastha Water Technology logo"
            className="h-11 sm:h-13 w-auto object-contain shrink-0"
          />
          <div className="flex flex-col leading-none min-w-0">
            <span className="font-display text-base sm:text-xl font-extrabold uppercase tracking-[0.04em] text-[#111111] truncate">
              Sastha
            </span>
            <span className="font-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0891B2] mt-0.5 truncate">
              Water Technology
            </span>
          </div>
        </a>

        {/* Right-aligned Nav + Call & Quote CTA group */}
        <div className="hidden lg:flex items-center gap-4">
        {/* Desktop Navigation with Bouncing Dot Tabs */}
        <nav
          ref={barRef}
          aria-label="Primary navigation"
          onPointerLeave={() => {
            stRef.current.hoverIdx = -1
          }}
          className="hidden lg:flex relative items-center text-sm font-medium text-[#3E4E63]"
        >
          {NAV_ITEMS.map((item, i) => (
            <div
              key={item.key}
              className="relative flex items-center"
              style={{ marginLeft: i > 0 ? WORD_GAP : 0 }}
            >
              <span
                ref={(el) => {
                  spacerRefs.current[i] = el
                }}
                aria-hidden="true"
                className="inline-block shrink-0 h-1"
                style={{ width: i === activeIdx ? SLOT_W : 0 }}
              />

              <div
                ref={(el) => {
                  itemRefs.current[i] = el
                }}
                onPointerEnter={() => {
                  stRef.current.hoverIdx = i
                }}
                className="relative flex items-center"
              >
                {item.dropdown ? (
                  <button
                    ref={(el) => {
                      labelRefs.current[i] = el
                    }}
                    type="button"
                    onClick={() => {
                      if (stRef.current.select) stRef.current.select(i)
                      setOpenMenu(openMenu === item.dropdown ? null : item.dropdown)
                    }}
                    aria-expanded={openMenu === item.dropdown}
                    className={`inline-flex items-center gap-1 py-1.5 whitespace-nowrap cursor-pointer transition-none ${
                      activeIdx === i ? 'font-semibold text-[#0891B2]' : 'text-[#3E5F6B]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        openMenu === item.dropdown ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <a
                    ref={(el) => {
                      labelRefs.current[i] = el
                    }}
                    href={item.path}
                    onClick={(e) => handleLink(e, item.path, i)}
                    className={`py-1.5 whitespace-nowrap cursor-pointer ${
                      activeIdx === i ? 'font-semibold text-[#0891B2]' : 'text-[#3E5F6B]'
                    }`}
                  >
                    {item.label}
                  </a>
                )}

                {item.dropdown === 'solutions' && openMenu === 'solutions' && (
                  <div className="absolute left-0 top-full mt-3 w-72 bg-white border border-[#DCE5EE] rounded-3xl shadow-lg p-2.5 z-50">
                    <a
                      href="/solutions"
                      onClick={(e) => handleLink(e, '/solutions', 1)}
                      className="block px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-[#092668] hover:bg-[#F7FAFD] transition-colors"
                    >
                      View all solutions
                    </a>
                    <a
                      href="/multi-disc-screw-press"
                      onClick={(e) => handleLink(e, '/multi-disc-screw-press', 1)}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 mt-1 rounded-2xl text-sm font-semibold text-[#092668] bg-[#EEF5FB] hover:bg-[#DCE9F7] transition-colors"
                    >
                      <span className="truncate">Sludge Dewatering Machine</span>
                      <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#407816] text-white shrink-0">
                        SSDW
                      </span>
                    </a>
                    <a
                      href="/dissolved-air-flotation"
                      onClick={(e) => handleLink(e, '/dissolved-air-flotation', 1)}
                      className="flex items-center justify-between gap-3 px-3.5 py-2.5 mt-1 rounded-2xl text-sm font-semibold text-[#092668] bg-[#EEF5FB] hover:bg-[#DCE9F7] transition-colors"
                    >
                      <span className="truncate">Dissolved Air Flotation</span>
                      <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#1F6F9B] text-white shrink-0">
                        DAF
                      </span>
                    </a>
                    <div className="my-1.5 border-t border-[#DCE5EE]" />
                    {dropdownSolutions.map((sol) => (
                      <a
                        key={sol.slug}
                        href={`/solutions/${sol.slug}`}
                        onClick={(e) => handleLink(e, `/solutions/${sol.slug}`, 1)}
                        className="flex items-center justify-between gap-3 px-3.5 py-2 rounded-2xl text-sm text-[#3E4E63] hover:text-[#092668] hover:bg-[#F7FAFD] transition-colors"
                      >
                        <span className="truncate">{sol.name}</span>
                        <span className="font-mono text-[11px] font-semibold text-[#1F6F9B] shrink-0">
                          {sol.code}
                        </span>
                      </a>
                    ))}
                  </div>
                )}

                {item.dropdown === 'services' && openMenu === 'services' && (
                  <div className="absolute left-0 top-full mt-3 w-72 bg-white border border-[#DCE5EE] rounded-3xl shadow-lg p-2.5 z-50">
                    <a
                      href="/services"
                      onClick={(e) => handleLink(e, '/services', 2)}
                      className="block px-3.5 py-2.5 rounded-2xl text-sm font-semibold text-[#092668] hover:bg-[#F7FAFD] transition-colors"
                    >
                      View all services
                    </a>
                    <div className="my-1.5 border-t border-[#DCE5EE]" />
                    {SERVICES.map((srv) => (
                      <a
                        key={srv.slug}
                        href={`/services/${srv.slug}`}
                        onClick={(e) => handleLink(e, `/services/${srv.slug}`, 2)}
                        className="block px-3.5 py-2 rounded-2xl hover:bg-[#F7FAFD] transition-colors"
                      >
                        <p className="text-sm font-medium text-[#092668]">{srv.title}</p>
                        <p className="text-xs text-[#516278] line-clamp-1">{srv.subtitle}</p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {/* Ballistic Bouncing Dot */}
          <div
            ref={dotRef}
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              width: DOT_SIZE,
              height: DOT_SIZE,
              borderRadius: '50%',
              background: '#0891B2',
              pointerEvents: 'none',
              willChange: 'transform',
              transformOrigin: '50% 50%',
            }}
          />
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <a
            href="tel:+919843608688"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-sm font-semibold text-[#0891B2] bg-[#E6F6F8] hover:bg-[#0891B2] hover:text-white transition-all shrink-0"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>Call</span>
          </a>
          <a
            href="/contact"
            onClick={(e) => handleLink(e, '/contact', 4)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] shadow-sm hover:shadow-md transition-all shrink-0"
          >
            <span>Get a Quote</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="lg:hidden inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-[#DCE5EE] bg-white text-sm font-medium text-[#092668] shadow-sm"
        >
          <span>{mobileOpen ? 'Close' : 'Menu'}</span>
          {mobileOpen ? (
            <X className="w-4 h-4 text-[#092668]" />
          ) : (
            <span className="flex flex-col gap-1" aria-hidden="true">
              <span className="block h-[1.5px] w-4 bg-[#092668]" />
              <span className="block h-[1.5px] w-4 bg-[#407816]" />
            </span>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#DCE5EE] bg-white px-5 py-6 space-y-4">
          <div className="flex flex-col items-center space-y-2 text-base font-medium text-[#3E4E63]">
            {[
              { label: 'Home', path: '/', idx: 0 },
              { label: 'Solutions', path: '/solutions', idx: 1 },
              { label: 'Services', path: '/services', idx: 2 },
              { label: 'About', path: '/about', idx: 3 },
              { label: 'Contact', path: '/contact', idx: 4 },
            ].map((item) => {
              const isCurrent = activeIdx === item.idx
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => handleLink(e, item.path, item.idx)}
                  className={`w-full max-w-xs min-h-[44px] flex items-center justify-center text-center py-2.5 px-5 rounded-full transition-all duration-150 active:scale-95 active:bg-[#0891B2] active:text-white ${
                    isCurrent
                      ? 'bg-[#0891B2] text-white font-semibold shadow-sm'
                      : 'text-[#0F2A33] hover:bg-[#E0F7FA]'
                  }`}
                >
                  {item.label}
                </a>
              )
            })}
          </div>
          <div className="flex flex-col items-center gap-2.5 pt-1">
            <a
              href="tel:+919843608688"
              className="inline-flex w-full max-w-xs min-h-[46px] items-center justify-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-[#0891B2] bg-[#E6F6F8] hover:bg-[#0891B2] hover:text-white active:scale-95 transition-all duration-150"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Call +91 98436 08688</span>
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLink(e, '/contact', 4)}
              className="inline-flex w-full max-w-xs min-h-[48px] items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-semibold text-white bg-[#16A34A] hover:bg-[#15803D] active:scale-95 transition-all duration-150 shadow-sm"
            >
              <span>Get a Quote</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
