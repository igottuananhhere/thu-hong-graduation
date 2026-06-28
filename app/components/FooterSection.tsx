'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

export default function FooterSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <footer
      id="footer"
      className="relative overflow-hidden"
      style={{ background: '#0a1040' }}
    >
      {/* Top gold border */}
      <div className="h-0.5" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97D, #C9A84C, transparent)' }} />

      <div ref={ref} className="relative z-10 py-16 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Logo + name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-6 mb-12"
          >
            {/* BA Logo */}
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center font-serif font-bold text-white text-lg"
              style={{
                background: 'linear-gradient(135deg, #1D2E8C, #162070)',
                border: '2px solid rgba(201,168,76,0.4)',
                boxShadow: '0 0 30px rgba(201,168,76,0.1)',
              }}
            >
              BA
            </div>

            <div className="text-center">
              <p className="text-xs tracking-[0.4em] uppercase font-medium text-white/40 mb-2">
                Banking Academy of Vietnam
              </p>
              <h3 className="font-serif text-3xl md:text-4xl font-medium text-white">
                Đặng Thu Hồng
              </h3>
              <p className="text-xs tracking-[0.3em] uppercase mt-2" style={{ color: '#C9A84C' }}>
                Bachelor of Finance · Class of 2026
              </p>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-12 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.4), transparent)' }}
          />

          {/* Navigation links */}
          <motion.nav
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-6 md:gap-10 mb-12"
          >
            {[
              { href: '#hero', label: 'Home' },
              { href: '#invitation', label: 'Invitation' },
              { href: '#profile', label: 'Profile' },
              { href: '#journey', label: 'Journey' },
              { href: '#gallery', label: 'Gallery' },
              { href: '#thankyou', label: 'Thank You' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs tracking-[0.2em] uppercase text-white/40 hover:text-white/80 transition-colors duration-300 font-medium"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>

          {/* Bottom note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center"
          >
            <p className="font-serif text-lg italic text-white/30 mb-4">
              "The tassel was worth the hassle."
            </p>
            <p className="text-xs text-white/20 tracking-wider">
              © 2026 · Banking Academy of Vietnam · Graduation Ceremony
            </p>
          </motion.div>
        </div>
      </div>

      {/* Bottom gold line */}
      <div className="h-0.5" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C40, transparent)' }} />
    </footer>
  )
}
