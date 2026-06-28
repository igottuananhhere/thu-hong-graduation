'use client'

import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const profileData = [
  { label: 'Full Name', value: 'Đặng Thu Hồng', icon: '✦' },
  { label: 'Student ID', value: 'BAV2022FIN0042', icon: '✦' },
  { label: 'Faculty', value: 'Faculty of Finance', icon: '✦' },
  { label: 'Major', value: 'Finance & Banking', icon: '✦' },
  { label: 'Class', value: 'FIN22A', icon: '✦' },
  { label: 'Graduation Year', value: '2026', icon: '✦' },
  { label: 'Academic Achievement', value: 'Good Graduate', icon: '✦' },
  { label: 'Thesis Grade', value: 'Excellent', icon: '✦' },
]

export default function ProfileSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="profile"
      className="relative py-24 md:py-36 px-4 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #0D1A5E 0%, #1D2E8C 50%, #0D1A5E 100%)' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(201,168,76,0.06) 0%, transparent 70%)',
        }}
      />

      {/* Diagonal lines decoration */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: 'repeating-linear-gradient(-45deg, #C9A84C 0px, #C9A84C 1px, transparent 0px, transparent 50%)',
          backgroundSize: '40px 40px',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.35em] uppercase mb-4 font-medium" style={{ color: '#C9A84C' }}>
            — Graduate Profile —
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-4">
            Academic Identity
          </h2>
          <div className="mx-auto w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }} />
        </motion.div>

        {/* Profile layout */}
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Portrait card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="flex-shrink-0"
          >
            <div
              className="relative w-60 h-72 rounded-sm overflow-hidden"
              style={{
                border: '1px solid rgba(201,168,76,0.4)',
                boxShadow: '0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(201,168,76,0.1)',
              }}
            >
              <div
                className="w-full h-full flex flex-col items-center justify-center gap-3"
                style={{ background: 'linear-gradient(160deg, #2A3FA0 0%, #1D2E8C 100%)' }}
              >
                <div className="text-6xl">👩‍🎓</div>
                <div className="text-center px-4">
                  <p className="font-serif text-white text-lg font-medium">Đặng Thu Hồng</p>
                  <p className="text-xs tracking-widest mt-1" style={{ color: '#C9A84C' }}>BAV · 2026</p>
                </div>
              </div>
              {/* Gold corner accents */}
              <div className="absolute top-2 left-2 w-5 h-5 border-l border-t" style={{ borderColor: '#C9A84C' }} />
              <div className="absolute top-2 right-2 w-5 h-5 border-r border-t" style={{ borderColor: '#C9A84C' }} />
              <div className="absolute bottom-2 left-2 w-5 h-5 border-l border-b" style={{ borderColor: '#C9A84C' }} />
              <div className="absolute bottom-2 right-2 w-5 h-5 border-r border-b" style={{ borderColor: '#C9A84C' }} />
            </div>
          </motion.div>

          {/* Profile cards grid */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profileData.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.08 }}
                className="premium-card group relative overflow-hidden rounded-sm"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(201,168,76,0.15)',
                }}
              >
                {/* Hover gradient */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(135deg, rgba(201,168,76,0.08) 0%, transparent 100%)' }}
                />

                <div className="relative p-5">
                  <p className="text-xs tracking-[0.2em] uppercase font-medium mb-1.5" style={{ color: '#C9A84C' }}>
                    {item.label}
                  </p>
                  <p className="font-serif text-lg font-medium text-white leading-snug">
                    {item.value}
                  </p>
                </div>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }}
                />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-center mt-16"
        >
          <p className="font-serif text-xl md:text-2xl font-light italic text-white/60">
            "Education is the most powerful weapon which you can use to change the world."
          </p>
          <p className="text-xs tracking-widest mt-3 uppercase" style={{ color: '#C9A84C' }}>
            — Nelson Mandela
          </p>
        </motion.div>
      </div>
    </section>
  )
}
