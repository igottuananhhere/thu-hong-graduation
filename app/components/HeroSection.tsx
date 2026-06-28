'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const SASH_W = 420
const SASH_H = 594

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.22, duration: 0.9, ease: 'easeOut' as const },
  }),
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const sashTriggerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sashTriggerRef, { once: true })

  const [dims, setDims] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const measure = () => {
      if (!heroRef.current) return
      const heroH = heroRef.current.offsetHeight
      const viewW = window.innerWidth
      // Fit the sash to the hero height, capped by a max on-screen width
      const maxW = viewW < 768
        ? Math.round(viewW * 0.50)
        : Math.min(Math.round(viewW * 0.45), 700)
      const scaleByW = maxW / SASH_W
      const scaleByH = heroH / SASH_H
      const s = Math.min(scaleByW, scaleByH)
      setDims({ w: Math.round(SASH_W * s), h: Math.round(SASH_H * s) })
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [])

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative w-full overflow-hidden"
      style={{
        height: '100svh',
        background: 'linear-gradient(135deg, #0D1A5E 0%, #1D2E8C 40%, #162070 70%, #0a1040 100%)',
      }}
    >
      {/* Invisible trigger anchored at top of hero for useInView */}
      <div ref={sashTriggerRef} className="absolute top-0 left-0 w-px h-px" />

      {/* Radial glow behind text */}
      <div
        className="pointer-events-none absolute left-0 top-0 h-full w-1/2"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 30% 50%, rgba(201,168,76,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Text block — left side, ~3cm from edge */}
      <div className="absolute inset-0 flex items-center" style={{ zIndex: 10 }}>
        <div className="flex flex-col gap-0" style={{ paddingLeft: 'calc(113px + 2cm)', textAlign: 'left' }}>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            style={{
              fontFamily: 'var(--font-cormorant)',
              color: '#E8C97D',
              fontSize: 'clamp(1.234rem, 2.139vw, 1.570rem)',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              marginBottom: '1.4rem',
            }}
          >
            Học viện Ngân hàng · 2026
          </motion.p>

          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={1}
            style={{
              width: 56, height: 1,
              background: 'linear-gradient(to right, #C9A84C, transparent)',
              marginBottom: '1.6rem',
            }}
          />

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
            style={{
              fontFamily: 'var(--font-cormorant)',
              color: 'rgba(255,255,255,0.92)',
              fontSize: 'clamp(0.935rem, 1.54vw, 1.1rem)',
              fontStyle: 'italic',
              letterSpacing: '0.08em',
              marginBottom: '0.5rem',
            }}
          >
            Trân trọng giới thiệu
          </motion.p>

          <motion.h1
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            style={{
              fontFamily: 'var(--font-great-vibes)',
              fontSize: 'clamp(4rem, 10vw, 8.1rem)',
              lineHeight: 1.1,
              marginBottom: '1.4rem',
              background: 'linear-gradient(135deg, #ffffff 0%, #E8C97D 55%, #C9A84C 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Đặng Thu Hồng
          </motion.h1>

          <motion.div
            variants={fadeUp} initial="hidden" animate="visible" custom={4}
            style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.2rem' }}
          >
            <div style={{ width: 40, height: 1, background: 'rgba(232,201,125,0.75)' }} />
            <span style={{ color: '#E8C97D', fontSize: '0.55rem' }}>✦</span>
            <div style={{ width: 40, height: 1, background: 'rgba(232,201,125,0.75)' }} />
          </motion.div>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={5}
            style={{
              fontFamily: 'var(--font-cinzel)',
              color: '#E8C97D',
              fontSize: 'clamp(0.987rem, 1.810vw, 1.286rem)',
              letterSpacing: '0.3em',
              textTransform: 'uppercase',
              marginBottom: '0.5rem',
            }}
          >
            Bachelor of Finance
          </motion.p>

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={6}
            style={{
              fontFamily: 'var(--font-cinzel)',
              color: 'rgba(255,255,255,0.78)',
              fontSize: 'clamp(0.905rem, 1.481vw, 1.152rem)',
              letterSpacing: '0.25em',
              textTransform: 'uppercase',
            }}
          >
            Graduation Ceremony · 2026
          </motion.p>

        </div>
      </div>

      {/* Sash — unrolls from top with bounce */}
      {dims.w > 0 && (
        <motion.div
          initial={{ scaleY: 0.03, scaleX: 0.1, opacity: 0 }}
          animate={isInView
            ? { scaleY: 1, scaleX: 1, opacity: 1 }
            : { scaleY: 0.03, scaleX: 0.1, opacity: 0 }
          }
          transition={{
            // Phase 1: delay 0.5s = trạng thái cuộn giữ nguyên
            // Phase 2: spring tăng tốc tự nhiên = vải nhả ra
            // Phase 3: spring overshoot + settle = lượn sóng rồi dừng
            scaleY: { type: 'spring', stiffness: 38, damping: 9,  mass: 2.2, delay: 0.5 },
            scaleX: { type: 'spring', stiffness: 60, damping: 14, mass: 1.2, delay: 0.5 },
            opacity: { duration: 0.3, ease: 'easeOut', delay: 0.4 },
          }}
          style={{
            position: 'absolute',
            right: 75,
            top: 0,
            width: dims.w,
            height: dims.h,
            pointerEvents: 'none',
            transformOrigin: 'top center',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <motion.img
            src="/Ruy_b%C4%83ng-removebg-preview.png"
            alt="Ruy băng tốt nghiệp"
            animate={{
              rotate: [-2, 2, -2],
              skewX: [1, -1, 1],
            }}
            transition={{
              duration: 3,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              transformOrigin: 'top center',
            }}
          />
        </motion.div>
      )}
    </section>
  )
}
