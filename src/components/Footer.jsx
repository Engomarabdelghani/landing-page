import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

/**
 * Footer Component
 * - Links fade in on scroll
 * - Smooth, professional layout
 * - Responsive grid design
 */
export const Footer = () => {
  const linksRef = useRef([])
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    // Fade in footer links
    linksRef.current.forEach((link, index) => {
      if (link) {
        gsap.fromTo(
          link,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: index * 0.05,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: link,
              start: 'top bottom',
              toggleActions: 'play none none none'
            }
          }
        )
      }
    })

    return () => ScrollTrigger.getAll().forEach(trigger => trigger.kill())
  }, [])

  const footerLinks = [
    { title: 'Product', items: ['Features', 'Pricing', 'Security', 'Documentation'] },
    { title: 'Company', items: ['About', 'Blog', 'Careers', 'Contact'] },
    { title: 'Resources', items: ['Community', 'Help Center', 'Status Page', 'API Docs'] },
    { title: 'Legal', items: ['Privacy', 'Terms', 'Security', 'Cookies'] }
  ]

  return (
    <footer className="bg-slate-900 border-t border-cyan-500/20 py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Footer Grid */}
        <div className="grid md:grid-cols-5 gap-8 md:gap-12 mb-12">
          {/* Brand */}
          <div
            ref={(el) => (linksRef.current[0] = el)}
            className="col-span-1"
          >
            <h3 className="text-2xl font-black bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Studio
            </h3>
            <p className="text-gray-400 text-sm font-light leading-relaxed">
              Crafting digital experiences that inspire and engage.
            </p>
          </div>

          {/* Footer Links */}
          {footerLinks.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              <h4 className="text-white font-bold text-sm mb-6 tracking-wide">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.items.map((item, itemIdx) => (
                  <li
                    key={itemIdx}
                    ref={(el) => (linksRef.current[sectionIdx * 4 + itemIdx + 1] = el)}
                  >
                    <a
                      href="#"
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-300 text-sm font-light"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-cyan-500/10 my-8"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-gray-400 text-sm font-light">
          <p>© {currentYear} Studio. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              GitHub
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Discord
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

