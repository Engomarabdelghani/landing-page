import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * CTA Section Component
 * - Gradient background parallax effect
 * - Text animation with scale and fade
 * - Buttons scale in with staggered animation
 * - Smooth entrance on scroll trigger
 */
export const CTA = () => {
  const contentRef = useRef(null)
  const titleRef = useRef(null)
  const buttonsRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    // Background gradient parallax
    gsap.to(bgRef.current, {
      y: 100,
      ease: 'none',
      scrollTrigger: {
        trigger: contentRef.current,
        start: 'top center',
        end: 'bottom center',
        scrub: 1
      }
    })

    // Title animation
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, scale: 0.9, y: 50 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        ease: 'back.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top center+=100',
          toggleActions: 'play none none none'
        }
      }
    )

    // Buttons staggered animation
    gsap.fromTo(
      buttonsRef.current?.children,
      { opacity: 0, y: 30, scale: 0.9 },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'back.out',
        delay: 0.2,
        scrollTrigger: {
          trigger: contentRef.current,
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
      className="relative py-32 px-4 md:px-8 overflow-hidden bg-slate-950"
    >
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-40 pointer-events-none"
      >
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2
          ref={titleRef}
          className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight"
        >
          Ready to Transform Your Vision?
        </h2>

        <p className="text-lg md:text-xl text-gray-300 mb-12 font-light">
          Join hundreds of companies building incredible experiences with us. 
          Let's create something extraordinary together.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="px-10 py-4 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-600 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/50">
            Start Your Project
          </button>
          <button className="px-10 py-4 border-2 border-cyan-400 text-cyan-300 font-semibold rounded-lg hover:bg-cyan-400/10 transition-all duration-300">
            Schedule Consultation
          </button>
        </div>

        {/* Trust badge */}
        <p className="mt-12 text-gray-500 text-sm">
          ✓ No credit card required • ✓ Free consultation • ✓ 24/7 support
        </p>
      </div>
    </section>
  )
}
