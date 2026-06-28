'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const gratitudeCards = [
  {
    title: 'Family',
    message:
      'To my beloved parents and family — your unconditional love, sacrifices, and unwavering support have been my greatest strength throughout this journey. Every achievement of mine is yours.',
    icon: '🏠',
  },
  {
    title: 'Lecturers',
    message:
      'To my professors and advisors at Banking Academy of Vietnam – BAV — your wisdom, guidance, and dedication to teaching have shaped who I am today. Your lessons go beyond textbooks and into life itself.',
    icon: '🎓',
  },
  {
    title: 'Friends',
    message:
      'To my dearest classmates and friends — the late-night study sessions, the laughter, the shared struggles, and the beautiful memories we created together. Thank you for making this journey unforgettable.',
    icon: '🤝',
  },
]

export default function ThankYouSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="thankyou"
      className="relative py-24 md:py-36 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #FBF8F2 0%, #F5EDD8 50%, #FBF8F2 100%)' }}
    >
      {/* Light texture */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #C9A84C 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        {/* Main thank-you message */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-[0.35em] uppercase mb-6 font-medium" style={{ color: '#C9A84C' }}>
            — With Gratitude —
          </p>

          {/* Large quote */}
          <div
            className="relative inline-block max-w-3xl mx-auto"
          >
            {/* Opening quotation */}
            <span
              className="font-serif absolute -top-8 -left-4 text-8xl leading-none opacity-15 select-none"
              style={{ color: '#C9A84C' }}
            >
              "
            </span>

            <p className="font-serif text-3xl md:text-4xl lg:text-5xl font-light italic leading-relaxed" style={{ color: '#1D2E8C' }}>
              Every ending is a new beginning.
            </p>

            <div className="my-6 mx-auto w-16 h-px" style={{ background: '#C9A84C' }} />

            <p className="font-serif text-xl md:text-2xl font-light leading-relaxed" style={{ color: '#555' }}>
              Thank you to my family, friends, lecturers, and classmates
              <br className="hidden md:block" />
              for accompanying me throughout this journey.
            </p>

            {/* Closing quotation */}
            <span
              className="font-serif absolute -bottom-12 -right-4 text-8xl leading-none opacity-15 select-none"
              style={{ color: '#C9A84C' }}
            >
              "
            </span>
          </div>

          {/* Signature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mt-12 flex flex-col items-center gap-2"
          >
            <div className="w-32 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }} />
            <p className="font-serif text-2xl font-medium italic" style={{ color: '#1D2E8C' }}>
              Đặng Thu Hồng
            </p>
            <p className="text-xs tracking-[0.2em] uppercase" style={{ color: '#C9A84C' }}>
              Class of 2026 · Banking Academy of Vietnam – BAV
            </p>
          </motion.div>
        </motion.div>

        {/* Gratitude cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {gratitudeCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.6 + i * 0.15 }}
              className="premium-card group relative overflow-hidden rounded-sm bg-white"
              style={{
                boxShadow: '0 4px 30px rgba(0,0,0,0.06)',
                border: '1px solid rgba(201,168,76,0.15)',
              }}
            >
              {/* Top accent */}
              <div className="h-0.5 w-full" style={{ background: 'linear-gradient(90deg, #1D2E8C, #C9A84C, #1D2E8C)' }} />

              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{card.icon}</span>
                  <h3 className="font-serif text-2xl font-semibold" style={{ color: '#1D2E8C' }}>
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed" style={{ color: '#666' }}>
                  {card.message}
                </p>
              </div>

              {/* Hover bottom line */}
              <div
                className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
