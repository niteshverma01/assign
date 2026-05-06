import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    // Hide the splash screen completely after 1.8 seconds
    const timer = setTimeout(() => {
      setIsVisible(false)
    }, 1800)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="splash"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-obsidian flex items-center justify-center pointer-events-none overflow-hidden"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute inset-0 bg-gradient-to-b from-obsidian via-obsidian to-carbon"
          />

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="absolute inset-0 mix-blend-overlay"
            style={{ backgroundImage: 'var(--noise-svg)', backgroundSize: '260px 260px' }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 1, y: 0, x: 0 }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              scale: [1, 1, 0.4, 0.4],
              y: [0, 0, "-45vh", "-45vh"],
              x: [0, 0, "-40vw", "-40vw"]
            }}
            transition={{ 
              duration: 1.8, 
              times: [0, 0.2, 0.8, 1],
              ease: [0.76, 0, 0.24, 1] 
            }}
            className="relative text-champagne font-display font-medium text-5xl md:text-7xl tracking-wide uppercase text-center"
          >
            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: [0, 1, 1, 0], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 1.6, times: [0, 0.25, 0.75, 1], ease: [0.76, 0, 0.24, 1] }}
              className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 h-[1px] w-[70vw] bg-champagne/50 origin-center"
            />
            The Dubai<br />Mall
            <div className="mt-4 text-[10px] md:text-label text-mist tracking-widest uppercase font-body">
              Retail · Entertainment · Events
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
