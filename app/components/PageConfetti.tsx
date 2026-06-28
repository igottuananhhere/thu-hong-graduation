'use client'

import { useEffect, useState } from 'react'

// Vàng (gold) + Xanh (navy/blue) theo bộ màu của trang
const COLORS = ['#C9A84C', '#E8C97D', '#F5E6C0', '#1D2E8C', '#2A3FA0']

interface Piece {
  id: number
  x: number
  color: string
  size: number
  delay: number
  duration: number
  rotation: number
  shape: 'rect' | 'circle' | 'triangle'
}

// Bắt đầu sau khi màn hình loading ẩn (2s), rơi trong 3s rồi dừng
const START_DELAY = 2000
const DURATION = 3000

export default function PageConfetti() {
  const [pieces, setPieces] = useState<Piece[]>([])
  const [active, setActive] = useState(false)

  useEffect(() => {
    const shapes: Array<'rect' | 'circle' | 'triangle'> = ['rect', 'circle', 'triangle']
    const generated: Piece[] = Array.from({ length: 110 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      size: 7 + Math.random() * 9,
      delay: Math.random() * 0.8,       // bung ra trong ~0.8s đầu
      duration: 2.2 + Math.random() * 1, // mỗi mảnh rơi 2.2–3.2s
      rotation: Math.random() * 360,
      shape: shapes[Math.floor(Math.random() * shapes.length)],
    }))
    setPieces(generated)

    const startTimer = setTimeout(() => setActive(true), START_DELAY)
    const stopTimer = setTimeout(() => setActive(false), START_DELAY + DURATION)

    return () => {
      clearTimeout(startTimer)
      clearTimeout(stopTimer)
    }
  }, [])

  if (!active) return null

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none"
      style={{ zIndex: 90 }}
      aria-hidden="true"
    >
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
