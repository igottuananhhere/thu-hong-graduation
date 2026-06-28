'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function LoadingScreen() {
  const [done, setDone] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setDone(true), 2000)
    return () => clearTimeout(t)
  }, [])

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'linear-gradient(135deg, #0D1A5E 0%, #1D2E8C 45%, #0a1040 100%)',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: 180,
              height: 180,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Golden spinner */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1.6, ease: 'linear', repeat: Infinity }}
              style={{
                position: 'absolute',
                inset: 0,
                borderRadius: '9999px',
                border: '2px solid transparent',
                borderTopColor: '#E9C97D',
                borderRightColor: 'rgba(201,168,76,0.35)',
              }}
            />

            {/* Logo fade in */}
            <motion.img
              src="/Logo.png"
              alt="Học viện Ngân hàng"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              style={{ width: 110, height: 'auto' }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
