import React, { useRef, useEffect, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import useCountUp from '../../hooks/useCountUp'

export default function AnimatedCounter({ value, label, prefix = '', suffix = '', duration = 2000 }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })
  const [shouldAnimate, setShouldAnimate] = useState(false)

  useEffect(() => {
    if (isInView) {
      setShouldAnimate(true)
    }
  }, [isInView])

  const displayValue = useCountUp(shouldAnimate ? value : 0, duration)

  return (
    <div ref={ref} className="flex flex-col gap-2">
      <div className="text-display text-section text-champagne leading-none flex items-baseline">
        {prefix && <span className="text-subsection mr-1">{prefix}</span>}
        <span>{typeof value === 'number' || !isNaN(parseInt(value.toString().replace(/,/g, ''), 10)) ? displayValue : value}</span>
        {suffix && <span className="text-subsection ml-1">{suffix}</span>}
      </div>
      <div className="text-label text-mist uppercase tracking-wide">
        {label}
      </div>
    </div>
  )
}
