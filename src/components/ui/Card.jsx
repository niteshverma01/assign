import React from 'react'

export default function Card({ children, className = '', hover = true }) {
  return (
    <div className={`
      bg-carbon border border-graphite rounded-sm p-8
      ${hover ? 'transition-all duration-medium hover:border-champagne/30 hover:bg-carbon/80 hover:-translate-y-1 hover:shadow-[0_30px_90px_rgba(0,0,0,0.55)]' : ''}
      ${className}
    `}>
      {children}
    </div>
  )
}
