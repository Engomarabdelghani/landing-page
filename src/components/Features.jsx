import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Features Section Component
 * - Staggered card animations triggered on scroll
 * - Each card slides in from left or right alternately
 * - Cards have individual parallax effects
 */
export const Features = () => {
  const cardsRef = useRef([])
  const containerRef = useRef(null)

  useEffect(() => {
    // Animate cards on scroll - alternating left/right slide-in
    cardsRef.current.forEach((card, index) => {
      const isLeft = index % 2 === 0

      gsap.fromTo(
        card,
        {
          opacity: 0,
          x: isLeft ? -100 : 100,
          y: 50
        },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top center+=100',
            toggleActions: 'play none none none'
          }
        }
      )
    })

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [])

  const features = [
    {
      title: 'Lightning Performance',
      description: 'Optimized for speed with sub-second load times and smooth interactions.',
      icon: '⚡'
    },
    {
      title: 'Beautiful Designs',
      description: 'Pixel-perfect interfaces crafted with attention to detail and user experience.',
      icon: '✨'
    },
    {
      title: 'Full Stack',
      description: 'Complete solutions from frontend to backend, deployment to monitoring.',
      icon: '🚀'
    },
    {
      title: 'Responsive',
      description: 'Works flawlessly on all devices, desktop to mobile, tablet to watch.',
      icon: '📱'
    }
  ]

  return (
    <section
      ref={containerRef}
      className="py-32 px-4 md:px-8 bg-gradient-to-b from-slate-900 to-slate-950"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Title with Fade-in Animation */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-black text-white mb-4">
            Why Choose Us
          </h2>
          <p className="text-xl text-gray-400 font-light">
            Everything you need to build world-class digital experiences
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => (cardsRef.current[index] = el)}
              className="p-8 rounded-xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-400/30 hover:border-cyan-400 transition-all duration-500"
            >
              <div className="text-5xl mb-4">{feature.icon}</div>
              <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
