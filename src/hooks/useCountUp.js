import { useEffect, useState } from 'react'

export default function useCountUp(end, duration = 2000) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let startTime = null
    const endVal = parseInt(end.toString().replace(/,/g, ''), 10)
    if (isNaN(endVal)) {
      setCount(end)
      return
    }

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      // easeOutExpo
      const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
      
      setCount(Math.floor(easeProgress * endVal))

      if (progress < 1) {
        window.requestAnimationFrame(step)
      }
    }

    window.requestAnimationFrame(step)
  }, [end, duration])

  return count.toLocaleString()
}
