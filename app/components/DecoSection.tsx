'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import SashDecoration from './SashDecoration'

// Lặp lại animation mỗi lần section vào viewport
const viewport = { once: false, margin: '-80px' } as const

interface ConfettiPiece {
  id: number
  x: number
  color: string
  size: number
  delay: number
  duration: number
  rotation: number
  shape: 'rect' | 'circle' | 'triangle'
}

function ConfettiEffect() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const colors = ['#C9A84C', '#E8C97D', '#1D2E8C', '#2A3FA0', '#F5E6C0', '#ffffff']
    const shapes: Array<'rect' | 'circle' | 'triangle'> = ['rect', 'circle', 'triangle']
    const generated: ConfettiPiece[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 6 + Math.random() * 8,
      delay: Math.random() * 5,
      duration: 4 + Math.random() * 4,
      rotation: Math.random() * 360,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }))
    setPieces(generated)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="absolute top-0"
          style={{
            left: `${p.x}%`,
            animation: `confettiFall ${p.duration}s ${p.delay}s ease-in forwards`,
            opacity: 0,
          }}
        >
          {p.shape === 'circle' ? (
            <div style={{ width: p.size, height: p.size, borderRadius: '50%', background: p.color }} />
          ) : p.shape === 'triangle' ? (
            <div style={{
              width: 0, height: 0,
              borderLeft: `${p.size / 2}px solid transparent`,
              borderRight: `${p.size / 2}px solid transparent`,
              borderBottom: `${p.size}px solid ${p.color}`,
            }} />
          ) : (
            <div style={{
              width: p.size,
              height: p.size / 2,
              background: p.color,
              transform: `rotate(${p.rotation}deg)`,
            }} />
          )}
        </div>
      ))}
    </div>
  )
}

export default function DecoSection() {
  return (
    <section
      id="celebration"
      className="relative py-24 md:py-36 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1D2E8C 0%, #0D1A5E 50%, #162070 100%)',
      }}
    >
      <ConfettiEffect />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(201,168,76,0.1) 0%, transparent 70%)',
        }}
      />

      {/* Gold line decorations */}
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97D, #C9A84C, transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97D, #C9A84C, transparent)' }} />

      {/* Real Sash — left */}
      <div className="absolute left-0 top-0 bottom-0 hidden md:block pointer-events-none overflow-hidden" style={{ width: '160px', zIndex: 1 }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to right, rgba(13,26,94,0.5) 0%, transparent 70%)', zIndex: 2 }} />
        <div className="absolute bottom-0 left-0 right-0 h-40" style={{ background: 'linear-gradient(to top, rgba(13,26,94,0.9) 0%, transparent 100%)', zIndex: 2 }} />
        <SashDecoration
          name="Đặng Thu Hồng"
          subtitle="BACHELOR OF FINANCE"
          width={160}
          className="opacity-60"
        />
      </div>

      {/* Real Sash — right (mirrored) */}
      <div className="absolute right-0 top-0 bottom-0 hidden md:block pointer-events-none overflow-hidden" style={{ width: '160px', zIndex: 1 }}>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(to left, rgba(13,26,94,0.5) 0%, transparent 70%)', zIndex: 2 }} />
        <div className="absolute bottom-0 left-0 right-0 h-40" style={{ background: 'linear-gradient(to top, rgba(13,26,94,0.9) 0%, transparent 100%)', zIndex: 2 }} />
        <SashDecoration
          name="Đặng Thu Hồng"
          subtitle="BACHELOR OF FINANCE"
          width={160}
          className="opacity-60"
          style={{ transform: 'scaleX(-1)' }}
        />
      </div>

      {/* Floating graduation caps */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute text-3xl opacity-20"
            style={{
              left: `${15 + i * 15}%`,
              bottom: 0,
              animation: `floatUp ${9 + i * 1.5}s ${i * 2}s ease-in-out infinite`,
            }}
          >
            🎓
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }} viewport={viewport}
          transition={{ duration: 0.9 }}
        >
          <p className="text-xs tracking-[0.35em] uppercase mb-6 font-medium" style={{ color: '#C9A84C' }}>
            — Congratulations —
          </p>

          {/* Large graduation cap */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }} viewport={viewport}
            transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 100 }}
            className="text-8xl md:text-9xl mb-8 select-none"
          >
            🎓
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={viewport}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="font-serif text-5xl md:text-6xl lg:text-7xl font-light text-white mb-4"
          >
            Congratulations,
            <br />
            <span className="shimmer-text font-semibold">Đặng Thu Hồng!</span>
          </motion.h2>

          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }} viewport={viewport}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mx-auto my-6 w-40 h-px"
            style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, #E8C97D, #C9A84C, transparent)' }}
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={viewport}
            transition={{ duration: 0.8, delay: 1 }}
            className="font-serif text-xl md:text-2xl font-light text-white/70 max-w-2xl mx-auto leading-relaxed mb-10"
          >
            You have worked hard for this moment.
            <br />
            Now go out and make your mark on the world.
          </motion.p>

          {/* Stats row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={viewport}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="flex flex-wrap justify-center gap-12 md:gap-20 mt-12"
          >
            {[
              { value: '4', label: 'Years of Study' },
              { value: '120+', label: 'Credits Earned' },
              { value: '∞', label: 'Possibilities Ahead' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-serif text-4xl md:text-5xl font-semibold shimmer-text">
                  {stat.value}
                </p>
                <p className="text-xs tracking-[0.2em] uppercase mt-1 text-white/50 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </motion.div>

          {/* Gold line ornament */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }} viewport={viewport}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-16 flex items-center justify-center gap-4"
          >
            <div className="h-px w-20" style={{ background: 'linear-gradient(to right, transparent, #C9A84C)' }} />
            <span style={{ color: '#C9A84C' }} className="text-xl">✦ ✦ ✦</span>
            <div className="h-px w-20" style={{ background: 'linear-gradient(to left, transparent, #C9A84C)' }} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
