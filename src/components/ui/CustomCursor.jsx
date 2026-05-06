import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [cursorVariant, setCursorVariant] = useState('default')

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY })

      // Determine hover state based on the element under cursor
      const target = e.target
      
      // Check for video areas
      if (target.closest('.cursor-video') || target.tagName.toLowerCase() === 'video') {
        setCursorVariant('video')
        return
      }

      // Check for interactive elements
      if (
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.cursor-interactive') ||
        window.getComputedStyle(target).cursor === 'pointer'
      ) {
        setCursorVariant('interactive')
        return
      }

      setCursorVariant('default')
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Do not render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return null

  const variants = {
    default: {
      x: mousePos.x - 8,
      y: mousePos.y - 8,
      height: 16,
      width: 16,
      backgroundColor: "transparent",
      border: "1px solid var(--color-champagne)",
      opacity: 0.8,
    },
    interactive: {
      x: mousePos.x - 24,
      y: mousePos.y - 24,
      height: 48,
      width: 48,
      backgroundColor: "var(--color-champagne)",
      border: "0px solid transparent",
      mixBlendMode: "difference",
      opacity: 1,
    },
    video: {
      x: mousePos.x - 24,
      y: mousePos.y - 24,
      height: 48,
      width: 48,
      backgroundColor: "transparent",
      border: "0px solid transparent",
      opacity: 1,
    }
  }

  return (
    <>
      <motion.div
        variants={variants}
        animate={cursorVariant}
        transition={{ type: "tween", ease: "backOut", duration: 0.15 }}
        className="fixed top-0 left-0 z-[9999] rounded-full pointer-events-none flex items-center justify-center overflow-hidden"
      >
        {cursorVariant === 'video' && (
          <Plus size={32} className="text-platinum opacity-80" strokeWidth={1} />
        )}
      </motion.div>
      <style dangerouslySetInnerHTML={{__html: `
        @media (pointer: fine) {
          body, a, button { cursor: none !important; }
        }
      `}} />
    </>
  )
}
