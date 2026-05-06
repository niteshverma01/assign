import React from 'react'

export default function Badge({ children, className = '' }) {
  return (
    <div className={`px-3 py-1 bg-champagne/10 border border-champagne/30 text-champagne text-xs uppercase tracking-wide rounded-full inline-flex items-center ${className}`}>
      {children}
    </div>
  )
}
