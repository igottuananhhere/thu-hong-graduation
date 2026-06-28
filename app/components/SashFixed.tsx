'use client'

import { useState, useEffect } from 'react'

const ORIG_W = 1000
const ORIG_H = 2200

export default function SashFixed() {
  // containerW drives everything; SSR default = 300 (desktop)
  const [containerW, setContainerW] = useState(300)

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth
      // mobile: ~25vw but at least 130px; desktop: max 300px
      const w = Math.max(130, Math.min(300, Math.round(vw * 0.25)))
      setContainerW(w)
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const scale = containerW / ORIG_W
  const containerH = Math.round(ORIG_H * scale)

  return (
    <div
      style={{
        position: 'fixed',
        right: 0,
        top: '50%',
        transform: 'translateY(-50%)',
        width: containerW,
        height: containerH,
        overflow: 'hidden',
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <iframe
        src="/Graduation%20Sash.html"
        title="Graduation Sash"
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: ORIG_W,
          height: ORIG_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top right',
          border: 'none',
          display: 'block',
        }}
      />
    </div>
  )
}
