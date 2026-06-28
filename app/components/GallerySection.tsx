'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const galleryItems = [
  { label: 'Graduation Portrait', emoji: '👩‍🎓', gradient: 'linear-gradient(135deg, #1D2E8C 0%, #2A3FA0 100%)', span: 'tall' },
  { label: 'Thesis Defense', emoji: '📋', gradient: 'linear-gradient(135deg, #162070 0%, #1D2E8C 100%)', span: 'normal' },
  { label: 'Best Friends', emoji: '👥', gradient: 'linear-gradient(135deg, #C9A84C 0%, #8B6914 100%)', span: 'normal' },
  { label: 'Campus Memories', emoji: '🏫', gradient: 'linear-gradient(135deg, #1a3a2a 0%, #2d6e4e 100%)', span: 'wide' },
  { label: 'Academic Awards', emoji: '🏆', gradient: 'linear-gradient(135deg, #C9A84C 0%, #E8C97D 100%)', span: 'normal' },
  { label: 'Faculty Activity', emoji: '🎭', gradient: 'linear-gradient(135deg, #4a1a6a 0%, #7a2fa0 100%)', span: 'normal' },
  { label: 'Internship Days', emoji: '💼', gradient: 'linear-gradient(135deg, #1a4060 0%, #2a6090 100%)', span: 'tall' },
  { label: 'Study Group', emoji: '📚', gradient: 'linear-gradient(135deg, #3a1010 0%, #6a2020 100%)', span: 'normal' },
  { label: 'Graduation Day', emoji: '🎓', gradient: 'linear-gradient(135deg, #1D2E8C 0%, #C9A84C 100%)', span: 'wide' },
]

type GalleryItem = typeof galleryItems[0]

function GalleryCard({ item, index, isInView }: { item: GalleryItem; index: number; isInView: boolean }) {
  const [hovered, setHovered] = useState(false)

  const spanClass =
    item.span === 'tall'
      ? 'row-span-2'
      : item.span === 'wide'
      ? 'col-span-2'
      : ''

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className={`relative overflow-hidden rounded-sm cursor-pointer ${spanClass}`}
      style={{ minHeight: item.span === 'tall' ? '320px' : '160px' }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background */}
      <div className="absolute inset-0 transition-transform duration-700" style={{
        background: item.gradient,
        transform: hovered ? 'scale(1.08)' : 'scale(1)',
      }} />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-4">
        <span className="text-4xl md:text-5xl">{item.emoji}</span>
        <p className="text-white/80 text-xs tracking-widest text-center uppercase font-medium">
          {item.label}
        </p>
      </div>

      {/* Hover overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-400"
        style={{
          background: 'linear-gradient(to top, rgba(0,0,0,0.5) 0%, transparent 60%)',
          opacity: hovered ? 1 : 0,
        }}
      />

      {/* Gold border on hover */}
      <div
        className="absolute inset-0 transition-opacity duration-400"
        style={{
          border: '1px solid rgba(201,168,76,0.6)',
          opacity: hovered ? 1 : 0,
        }}
      />
    </motion.div>
  )
}

export default function GallerySection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="gallery"
      className="relative py-24 md:py-36 px-4 overflow-hidden"
      style={{ background: '#0D1A5E' }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,168,76,0.05) 0%, transparent 70%)',
        }}
      />

      <div ref={ref} className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.35em] uppercase mb-4 font-medium" style={{ color: '#C9A84C' }}>
            — Memories —
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-4">
            Photo Gallery
          </h2>
          <p className="text-sm text-white/50 max-w-md mx-auto leading-relaxed">
            A collection of precious moments from four unforgettable years at Banking Academy.
          </p>
          <div className="mx-auto mt-6 w-24 h-px" style={{ background: 'linear-gradient(90deg, transparent, #C9A84C, transparent)' }} />
        </motion.div>

        {/* Masonry grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4 auto-rows-[160px]">
          {galleryItems.map((item, i) => (
            <GalleryCard key={i} item={item} index={i} isInView={isInView} />
          ))}
        </div>

        {/* Caption */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-10 text-sm text-white/30 tracking-wider italic font-serif"
        >
          "These moments are forever etched in our hearts."
        </motion.p>
      </div>
    </section>
  )
}
