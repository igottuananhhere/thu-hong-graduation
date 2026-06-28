'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Tỉ lệ phần ruy băng trong ảnh đã cắt sát viền (rộng/cao)
const SASH_W = 154
const SASH_H = 557

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.3 + i * 0.22, duration: 0.9, ease: 'easeOut' as const },
  }),
}

const PARTICLE_COUNT = 35

type Particle = {
  x: number
  y: number
  r: number
  speed: number
  drift: number
  phase: number
  twinkle: number
}

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = 0
    let height = 0
    let dpr = 1
    let particles: Particle[] = []
    let raf = 0

    const rand = (min: number, max: number) => min + Math.random() * (max - min)

    const makeParticle = (atBottom = false): Particle => ({
      x: Math.random() * width,
      y: atBottom ? height + rand(0, height * 0.3) : Math.random() * height,
      r: rand(0.8, 2.6),
      speed: rand(8, 22),       // px per second, upward
      drift: rand(-6, 6),       // px per second, horizontal sway amplitude basis
      phase: Math.random() * Math.PI * 2,
      twinkle: rand(0.5, 1.5),
    })

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.offsetWidth
      height = canvas.offsetHeight
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      particles = Array.from({ length: PARTICLE_COUNT }, () => makeParticle())
    }

    resize()
    window.addEventListener('resize', resize)

    let last = performance.now()

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      ctx.clearRect(0, 0, width, height)

      for (const p of particles) {
        p.y -= p.speed * dt
        p.phase += dt * p.twinkle
        const x = p.x + Math.sin(p.phase) * p.drift

        // Fade: brightest in the lower-middle, dimming toward the top
        const lifeTop = Math.min(1, p.y / (height * 0.35))      // fade near top
        const lifeBottom = Math.min(1, (height - p.y) / (height * 0.15)) // ease in at entry
        const twinkleAlpha = 0.55 + 0.45 * Math.sin(p.phase * 1.7)
        const alpha = Math.max(0, lifeTop) * Math.max(0, lifeBottom) * twinkleAlpha

        if (p.y < -10) {
          Object.assign(p, makeParticle(true))
          continue
        }

        const grad = ctx.createRadialGradient(x, p.y, 0, x, p.y, p.r * 3)
        grad.addColorStop(0, `rgba(233, 201, 125, ${alpha})`)
        grad.addColorStop(0.4, `rgba(201, 168, 76, ${alpha * 0.6})`)
        grad.addColorStop(1, 'rgba(201, 168, 76, 0)')

        ctx.beginPath()
        ctx.fillStyle = grad
        ctx.arc(x, p.y, p.r * 3, 0, Math.PI * 2)
        ctx.fill()

        ctx.beginPath()
        ctx.fillStyle = `rgba(255, 245, 220, ${alpha})`
        ctx.arc(x, p.y, p.r * 0.6, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ zIndex: 5 }}
    />
  )
}

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null)
  const sashTriggerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(sashTriggerRef, { once: false })

  const [dims, setDims] = useState({ w: 0, h: 0 })
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const measure = () => {
      if (!heroRef.current) return
      const heroH = heroRef.current.offsetHeight
      const viewW = window.innerWidth
      const isMobile = viewW < 768
      setMobile(isMobile)
      // Fit the sash to the hero height, capped by a max on-screen width.
      // On mobile the sash sits centered behind the text as a faint watermark,
      // so it can be a touch wider; on desktop it stays a side accent.
      const maxW = isMobile
        ? Math.round(viewW * 0.72)
        : Math.min(Math.round(viewW * 0.45), 700)
      // Giới hạn chiều cao để TOÀN BỘ ruy băng (cả đuôi) vừa trong hero.
      const maxH = isMobile ? heroH * 0.85 : heroH * 0.97
      const scaleByW = maxW / SASH_W
      const scaleByH = maxH / SASH_H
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

      {/* Floating golden particles */}
      <ParticleField />

      {/* Text block — left side on desktop, centered on mobile */}
      <div className="absolute inset-0 flex items-center" style={{ zIndex: 10 }}>
        <div
          className="flex flex-col gap-0"
          style={{
            paddingLeft: mobile ? '1.5rem' : 'calc(113px + 2cm)',
            paddingRight: mobile ? '1.5rem' : 0,
            width: mobile ? '100%' : 'auto',
            alignItems: mobile ? 'center' : 'flex-start',
            textAlign: mobile ? 'center' : 'left',
          }}
        >

          <motion.img
            src="/Logo.png"
            alt="Học viện Ngân hàng"
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            style={{
              width: 'clamp(72px, 8vw, 120px)',
              height: 'auto',
              marginBottom: '1.6rem',
            }}
          />

          <motion.p
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
            style={{
              fontFamily: 'var(--font-cormorant)',
              color: '#E8C97D',
              fontSize: 'clamp(0.95rem, 2.139vw, 1.570rem)',
              letterSpacing: '0.22em',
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
            className="gold-shine-dark"
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
            style={{
              fontFamily: 'var(--font-great-vibes)',
              fontSize: 'clamp(2.7rem, 11vw, 8.1rem)',
              lineHeight: 1.35,
              paddingBottom: '0.18em',
              marginBottom: '1.4rem',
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
            // Desktop: bên phải, đầu sát mép trên, đuôi vừa trong hero.
            // Mobile: watermark canh giữa sau chữ.
            ...(mobile
              ? { left: '50%', marginLeft: -dims.w / 2, zIndex: 2, top: 0 }
              : { right: '3cm', top: 0 }),
            width: dims.w,
            height: dims.h,
            pointerEvents: 'none',
            transformOrigin: 'top center',
          }}
        >
          {/* Ruy băng ảnh gốc (đã cắt) — đung đưa nhẹ, pivot ở đầu trên nên đuôi
              dưới bay nhiều hơn; dùng transform nên ảnh luôn nét, không vỡ. */}
          <motion.img
            src="/ruybang-trim.png"
            alt="Ruy băng tốt nghiệp Đặng Thu Hồng"
            animate={{
              rotate: [-1.6, 1.6, -1.6],
              skewX: [1.4, -1.4, 1.4],
              skewY: [-0.5, 0.5, -0.5],
            }}
            transition={{ duration: 5, ease: 'easeInOut', repeat: Infinity }}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'contain',
              display: 'block',
              // Pivot ở mép trên: đầu cố định, đuôi dưới đung đưa nhiều hơn.
              transformOrigin: 'top center',
              opacity: mobile ? 0.22 : 1,
            }}
          />
        </motion.div>
      )}
    </section>
  )
}
