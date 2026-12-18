import { useState, useEffect, useRef } from 'react'
import { SOLUTIONS, SERVICES } from './data/siteData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import TreatmentPipeline from './components/TreatmentPipeline'
import PageTransition from './components/PageTransition'
import {
  ClientOrbitSection,
  CoreSystemsSection,
  FloatingWhatsApp,
  Footer,
  IntroMetricsSection,
} from './components/Sections'
import {
  FaqAndQuoteSection,
  ProjectsGallerySection,
  ServicesGridSection,
  TestimonialsAndCertsSection,
} from './components/HomeExtras'
import {
  AboutPage,
  ContactPage,
  ServiceDetailPage,
  ServicesPage,
  SolutionDetailPage,
  SolutionsPage,
} from './pages/SubPages'
import ScrewPressPage from './pages/ScrewPressPage'
import DafPage from './pages/DafPage'

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname || '/')
  const [transitionPhase, setTransitionPhase] = useState('idle')
  const timersRef = useRef([])

  useEffect(() => {
    const onPopState = () => {
      setCurrentPath(window.location.pathname || '/')
    }
    window.addEventListener('popstate', onPopState)
    return () => {
      window.removeEventListener('popstate', onPopState)
      timersRef.current.forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    let title = 'Sastha Water Technology | Treat · Recover · Reuse'
    let desc =
      'Sastha Water Technology designs, supplies, and supports industrial ETP, STP, MBR, RO, MEE, ATFD, and ZLD water recovery systems, filter presses, and treatment chemicals across India.'

    if (currentPath === '/solutions') {
      title = 'Water Treatment Solutions | Sastha Water Technology'
      desc = 'Explore ETP, STP, MBR, RO, MEE, ATFD, UF/MF, Compact MBR, and ZLD systems.'
    } else if (currentPath.startsWith('/solutions/')) {
      const slug = currentPath.replace('/solutions/', '')
      const sol = SOLUTIONS.find((s) => s.slug === slug)
      if (sol) {
        title = `${sol.name} (${sol.code}) | Sastha Water Technology`
        desc = sol.summary
      }
    } else if (currentPath === '/services') {
      title = 'Services, Equipment & Chemicals | Sastha Water Technology'
      desc = 'Plant O&M, Annual Maintenance Contracts, sludge dewatering filter presses, and treatment chemicals.'
    } else if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '')
      const srv = SERVICES.find((s) => s.slug === slug)
      if (srv) {
        title = `${srv.title} | Sastha Water Technology`
        desc = srv.description
      }
    } else if (currentPath === '/about') {
      title = 'About Us | Sastha Water Technology'
      desc = 'Complete water & wastewater engineering in Tiruppur alongside Sri Sastha Traders.'
    } else if (currentPath === '/multi-disc-screw-press') {
      title = 'Sludge Dewatering Machine (SSDW Series) | Sastha Water Technology'
      desc =
        'Signature stainless-steel Sludge Dewatering Machine (SSDW 150–404): >95% bio sludge recovery, 20%+ dry solid content, low energy consumption.'
    } else if (currentPath === '/dissolved-air-flotation') {
      title = 'Dissolved Air Flotation (DAF) | Sastha Water Technology'
      desc =
        'High-rate Dissolved Air Flotation (DAF) systems for 90–99% TSS and 90–98% FOG oil & grease removal using 20–80 µm micro-bubbles.'
    } else if (currentPath === '/contact') {
      title = 'Contact & Get a Quote | Sastha Water Technology'
      desc = 'Request a water treatment proposal, plant O&M quote, or chemical supply enquiry.'
    }

    document.title = title
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) metaDesc.setAttribute('content', desc)
    const canonical = document.querySelector('link[rel="canonical"]')
    const fullUrl = `https://sasthawater.co.in${currentPath}`
    if (canonical) canonical.setAttribute('href', fullUrl)
    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) ogUrl.setAttribute('content', fullUrl)
  }, [currentPath])

  const navigate = (path) => {
    if (path === currentPath) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    timersRef.current.forEach(clearTimeout)
    timersRef.current = []

    setTransitionPhase('entering')

    const t1 = setTimeout(() => {
      window.history.pushState({}, '', path)
      setCurrentPath(path)
      window.scrollTo({ top: 0, behavior: 'instant' })
      setTransitionPhase('hold')
    }, 500)

    const t2 = setTimeout(() => {
      setTransitionPhase('exiting')
    }, 640)

    const t3 = setTimeout(() => {
      setTransitionPhase('idle')
    }, 1280)

    timersRef.current = [t1, t2, t3]
  }

  const renderMain = () => {
    if (currentPath === '/solutions') {
      return <SolutionsPage onNavigate={navigate} />
    }
    if (currentPath.startsWith('/solutions/')) {
      const slug = currentPath.replace('/solutions/', '')
      return <SolutionDetailPage slug={slug} onNavigate={navigate} />
    }
    if (currentPath === '/services') {
      return <ServicesPage onNavigate={navigate} />
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.replace('/services/', '')
      return <ServiceDetailPage slug={slug} onNavigate={navigate} />
    }
    if (currentPath === '/multi-disc-screw-press') {
      return <ScrewPressPage onNavigate={navigate} />
    }
    if (currentPath === '/dissolved-air-flotation') {
      return <DafPage onNavigate={navigate} />
    }
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />
    }
    if (currentPath === '/contact') {
      return <ContactPage />
    }

    return (
      <>
        <Hero onNavigate={navigate} />
        <ServicesGridSection onNavigate={navigate} />
        <IntroMetricsSection />
        <ClientOrbitSection />
        <TreatmentPipeline onNavigate={navigate} />
        <ProjectsGallerySection />
        <CoreSystemsSection onNavigate={navigate} />
        <TestimonialsAndCertsSection />
        <FaqAndQuoteSection />
      </>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      <PageTransition phase={transitionPhase} />
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="bg-white flex-1">{renderMain()}</main>
      <Footer onNavigate={navigate} />
      <FloatingWhatsApp />
    </div>
  )
}
