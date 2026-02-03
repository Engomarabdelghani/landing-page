import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Parallax Section Component
 * - Multiple layers move at different speeds (true parallax effect)
 * - Background layer moves slower than foreground content
 * - Creates depth illusion as user scrolls
 * - Text reveals with fade-in on scroll
 */
export const Parallax = () => {
  const bgRef = useRef(null)
  const midRef = useRef(null)
  const contentRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    // Background parallax - moves slower
    gsap.to(bgRef.current, {
      y: 300,
      ease: 'none',
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top top',
        end: 'bottom center',
        scrub: 1,
        markers: false
      }
    })

    // Mid layer parallax - medium speed
    gsap.to(midRef.current, {
      y: 150,
      ease: 'none',
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top top',
        end: 'bottom center',
        scrub: 1
      }
    })

    // Text fade and slide animation
    gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: textRef.current,
          start: 'top center+=100',
          toggleActions: 'play none none none'
        }
      }
    )

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [])

  return (
    <section
      ref={contentRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950"
    >
      {/* Background Layer - slowest parallax movement */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl"></div>
        </div>
      </div>

      {/* Mid Layer - medium parallax movement */}
      <div
        ref={midRef}
        className="absolute inset-0 pointer-events-none opacity-30"
      >
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      {/* Content - fastest (doesn't move with parallax) */}
      <div ref={textRef} className="relative z-10 text-center px-4 md:px-8 max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
          Layered Experiences
        </h2>
        <p className="text-xl md:text-2xl text-gray-300 font-light leading-relaxed">
          Watch as depth unfolds naturally during scroll. Our parallax technique creates 
          immersive visual storytelling that captivates your audience.
        </p>

        {/* Feature bullets with staggered animation */}
        <div className="mt-12 space-y-4 text-left max-w-2xl mx-auto">
          {['Smooth scroll-based parallax', 'Multi-layer depth effects', 'Performance optimized'].map(
            (item, i) => (
              <div key={i} className="flex items-center gap-3 text-gray-300">
                <div className="w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0"></div>
                {item}
              </div>
            )
          )}
        </div>
      </div>
    </section>
  )
}
