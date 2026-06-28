'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const milestones = [
  {
    year: '2022',
    month: 'September',
    title: 'First Day at Banking Academy',
    desc: 'Stepped through the doors of Banking Academy of Vietnam, beginning a transformative four-year journey in Finance and Banking.',
    icon: '🎒',
    highlight: true,
  },
  {
    year: '2023',
    month: 'May',
    title: 'Academic Excellence Award',
    desc: 'Achieved top marks in the Faculty of Finance, recognized with the Academic Excellence Award for outstanding performance.',
    icon: '🏆',
    highlight: false,
  },
  {
    year: '2023',
    month: 'December',
    title: 'Research Publication',
    desc: 'Co-authored a research paper on digital banking transformation, presented at the National Student Research Conference.',
    icon: '📄',
    highlight: false,
  },
  {
    year: '2025',
    month: 'June–August',
    title: 'Internship — VPBank',
    desc: 'Completed a 3-month internship at VPBank\'s Risk Management division, gaining hands-on experience in financial analysis.',
    icon: '💼',
    highlight: false,
  },
  {
    year: '2026',
    month: 'April',
    title: 'Thesis Defense',
    desc: 'Successfully defended graduation thesis "Digital Transformation in Vietnamese Banking Sector" with an Excellent grade.',
    icon: '📑',
    highlight: false,
  },
  {
    year: '2026',
    month: 'July 15',
    title: 'Graduation Ceremony',
    desc: 'The culmination of four remarkable years — receiving the Bachelor of Finance degree from Banking Academy of Vietnam.',
    icon: '🎓',
    highlight: true,
  },
]

export default function TimelineSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="journey"
      className="relative py-24 md:py-36 px-4 overflow-hidden"
      style={{ background: '#FAFAF7' }}
    >
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(29,46,140,0.05) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.35em] uppercase mb-4 font-medium" style={{ color: '#C9A84C' }}>
            — Academic Journey —
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-ba-blue font-light mb-4" style={{ color: '#1D2E8C' }}>
            Four Years of Growth
          </h2>
          <div className="mx-auto w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }} />
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line — desktop */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-px hidden md:block"
            style={{ background: 'linear-gradient(to bottom, transparent, #C9A84C40, #C9A84C80, #C9A84C40, transparent)', transform: 'translateX(-50%)' }}
          />

          {/* Left line — mobile */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px md:hidden"
            style={{ background: 'linear-gradient(to bottom, transparent, #C9A84C60, transparent)' }}
          />

          <div className="space-y-0">
            {milestones.map((m, i) => {
              const isLeft = i % 2 === 0
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: isLeft ? -30 : 30 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
                  className={`relative flex items-start gap-6 md:gap-0 pb-12 ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Content card */}
                  <div className={`flex-1 ${isLeft ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'} pl-14 md:pl-0`}>
                    <div
                      className="premium-card inline-block rounded-sm overflow-hidden max-w-sm w-full text-left"
                      style={{
                        background: m.highlight
                          ? 'linear-gradient(135deg, #1D2E8C 0%, #162070 100%)'
                          : 'white',
                        border: m.highlight
                          ? '1px solid rgba(201,168,76,0.4)'
                          : '1px solid rgba(0,0,0,0.06)',
                        boxShadow: m.highlight
                          ? '0 20px 40px rgba(29,46,140,0.2)'
                          : '0 4px 20px rgba(0,0,0,0.06)',
                      }}
                    >
                      <div className="p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-2xl">{m.icon}</span>
                          <div>
                            <p className="text-xs tracking-[0.2em] uppercase font-medium" style={{ color: m.highlight ? '#E8C97D' : '#C9A84C' }}>
                              {m.month} · {m.year}
                            </p>
                          </div>
                        </div>
                        <h3
                          className="font-serif text-xl font-semibold mb-2"
                          style={{ color: m.highlight ? 'white' : '#1D2E8C' }}
                        >
                          {m.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: m.highlight ? 'rgba(255,255,255,0.7)' : '#666' }}
                        >
                          {m.desc}
                        </p>
                      </div>
                      {m.highlight && (
                        <div className="h-0.5" style={{ background: 'linear-gradient(90deg, #C9A84C, #E8C97D, #C9A84C)' }} />
                      )}
                    </div>
                  </div>

                  {/* Center dot — desktop */}
                  <div className="absolute left-1/2 top-6 -translate-x-1/2 hidden md:flex items-center justify-center z-10">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        background: m.highlight ? '#C9A84C' : 'white',
                        border: `2px solid #C9A84C`,
                        boxShadow: m.highlight ? '0 0 12px rgba(201,168,76,0.6)' : 'none',
                      }}
                    />
                  </div>

                  {/* Left dot — mobile */}
                  <div className="absolute left-4 top-6 md:hidden flex items-center justify-center z-10">
                    <div
                      className="w-4 h-4 rounded-full"
                      style={{
                        background: m.highlight ? '#C9A84C' : 'white',
                        border: '2px solid #C9A84C',
                      }}
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
