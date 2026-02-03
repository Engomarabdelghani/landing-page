import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

/**
 * Hero Section Component
 * - Animated title with staggered text reveal
 * - Parallax background movement on scroll
 * - Animated CTA buttons with hover effects
 */
export const Hero = () => {
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const buttonsRef = useRef(null)
  const bgRef = useRef(null)

  useEffect(() => {
    // Initial title animation - staggered letter reveal
    const titleChars = titleRef.current?.querySelectorAll('.char')
    if (titleChars) {
      gsap.fromTo(
        titleChars,
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          delay: 0.3,
          ease: 'power2.out'
        }
      )
    }

    // Subtitle fade-in
    gsap.fromTo(
      subtitleRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.8, ease: 'power2.out' }
    )

    // Buttons slide-up animation
    gsap.fromTo(
      buttonsRef.current?.children,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.1,
        delay: 1.2,
        ease: 'power2.out'
      }
    )

    // Parallax effect on scroll for background
    const handleScroll = () => {
      const scrollY = window.scrollY
      if (bgRef.current) {
        gsap.to(bgRef.current, {
          y: scrollY * 0.5,
          duration: 0.5,
          overwrite: 'auto'
        })
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const splitText = (text) => {
    return text.split('').map((char, i) => (
      <span key={i} className="char">
        {char}
      </span>
    ))
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Parallax Background */}
      <div
        ref={bgRef}
        className="absolute inset-0 opacity-30"
      >
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-screen filter blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 md:px-8 max-w-5xl mx-auto">
        <h1
          ref={titleRef}
          className="text-6xl md:text-8xl font-black mb-6 leading-tight text-white"
        >
          {splitText('Design & Build With Purpose')}
        </h1>

        <p
          ref={subtitleRef}
          className="text-lg md:text-2xl text-gray-300 mb-12 font-light leading-relaxed"
        >
          Craft stunning digital experiences that inspire, engage, and convert. 
          From concept to launch, we've got you covered.
        </p>

        <div ref={buttonsRef} className="flex flex-col sm:flex-row gap-6 justify-center">
          <button className="px-10 py-4 bg-cyan-500 text-white font-semibold rounded-lg hover:bg-cyan-600 transition-all duration-300 hover:shadow-2xl hover:shadow-cyan-500/50">
            Explore Work
          </button>
          <button className="px-10 py-4 border-2 border-cyan-400 text-cyan-300 font-semibold rounded-lg hover:bg-cyan-400/10 transition-all duration-300">
            Get Started
          </button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce text-gray-400">↓</div>
      </div>
    </section>
  )
}
