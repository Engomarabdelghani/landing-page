import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Stats Section Component
 * - Number counter animations using gsap.to() with textContent
 * - Triggered when section enters viewport
 * - Cards scale up on scroll trigger
 * - Smooth, controlled animations without replay
 */
export const Stats = () => {
  const statsRef = useRef([])
  const containerRef = useRef(null)

  useEffect(() => {
    // Animate each stat counter
    statsRef.current.forEach((stat, index) => {
      const numberElement = stat.querySelector('.stat-number')
      const targetValue = parseInt(numberElement.getAttribute('data-target'))

      // Scale-up animation for card
      gsap.fromTo(
        stat,
        {
          opacity: 0,
          scale: 0.8,
          y: 40
        },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.6,
          ease: 'back.out',
          delay: index * 0.1,
          scrollTrigger: {
            trigger: stat,
            start: 'top center+=50',
            toggleActions: 'play none none none'
          }
        }
      )

      // Number counter animation
      gsap.to(numberElement, {
        innerText: targetValue,
        duration: 2,
        ease: 'power2.out',
        snap: { innerText: 1 },
        scrollTrigger: {
          trigger: stat,
          start: 'top center+=50',
          toggleActions: 'play none none none'
        }
      })
    })

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [])

  const stats = [
    { number: 500, suffix: '+', label: 'Projects Delivered' },
    { number: 98, suffix: '%', label: 'Client Satisfaction' },
    { number: 12, suffix: '+', label: 'Years Experience' },
    { number: 150, suffix: '+', label: 'Team Members' }
  ]

  return (
    <section
      ref={containerRef}
      className="py-32 px-4 md:px-8 bg-gradient-to-b from-slate-950 to-slate-900"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            By The Numbers
          </h2>
          <p className="text-xl text-gray-400 font-light">
            Real impact delivered to real businesses
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              ref={(el) => (statsRef.current[index] = el)}
              className="p-8 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-cyan-400/20 text-center"
            >
              <div className="text-5xl md:text-6xl font-black text-transparent bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text mb-2">
                <span className="stat-number" data-target={stat.number}>
                  0
                </span>
                <span>{stat.suffix}</span>
              </div>
              <p className="text-gray-400 font-light">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
