'use client'

import { useEffect, useState } from 'react'

const SECTIONS = [
  { id: 'hero', label: 'Trang chủ' },
  { id: 'invitation', label: 'Thư mời' },
  { id: 'thankyou', label: 'Lời cảm ơn' },
  { id: 'celebration', label: 'Chúc mừng' },
  { id: 'footer', label: 'Kết thúc' },
]

export default function DotsNav() {
  const [active, setActive] = useState(SECTIONS[0].id)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )

    const els = SECTIONS
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)
    els.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <nav
      aria-label="Điều hướng nhanh"
      style={{
        position: 'fixed',
        right: '1.1rem',
        top: '50%',
        transform: 'translateY(-50%)',
        zIndex: 40,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.9rem',
        alignItems: 'center',
      }}
    >
      {SECTIONS.map((s) => {
        const isActive = active === s.id
        return (
          <button
            key={s.id}
            type="button"
            onClick={() => scrollTo(s.id)}
            aria-label={s.label}
            aria-current={isActive ? 'true' : undefined}
            title={s.label}
            style={{
              width: isActive ? 13 : 9,
              height: isActive ? 13 : 9,
              padding: 0,
              borderRadius: '9999px',
              border: isActive ? '1px solid #E9C97D' : '1px solid rgba(201,168,76,0.45)',
              background: isActive ? '#E9C97D' : 'rgba(201,168,76,0.18)',
              boxShadow: isActive ? '0 0 8px rgba(233,201,125,0.7)' : 'none',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          />
        )
      })}
    </nav>
  )
}
