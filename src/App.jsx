import React, { useEffect } from 'react'
import './index.css'
import { Hero, Features, Parallax, Stats, CTA, Footer } from './components'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Main App Component
 * - Renders all landing page sections
 * - GSAP ScrollTrigger animations are managed per component
 * - Smooth scroll experience across all sections
 */
function App() {
  useEffect(() => {
    // Refresh ScrollTrigger on page load to ensure proper calculations
    setTimeout(() => {
      ScrollTrigger.refresh()
    }, 500)
  }, [])

  return (
    <main className="min-h-screen bg-slate-950 overflow-x-hidden">
      <Hero />
      <Features />
      <Parallax />
      <Stats />
      <CTA />
      <Footer />
    </main>
  )
}

export default App
