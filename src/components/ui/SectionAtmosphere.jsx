import React from 'react'

const ACCENTS = {
  champagne: {
    a: 'rgba(201,168,76,0.16)',
    b: 'rgba(232,201,122,0.10)',
  },
  electric: {
    a: 'rgba(0,212,255,0.14)',
    b: 'rgba(201,168,76,0.08)',
  },
  crimson: {
    a: 'rgba(192,57,43,0.14)',
    b: 'rgba(201,168,76,0.08)',
  },
}

export default function SectionAtmosphere({ accent = 'champagne' }) {
  const colors = ACCENTS[accent] ?? ACCENTS.champagne

  return (
    <div className="absolute inset-0 pointer-events-none z-0" aria-hidden="true">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          background:
            `radial-gradient(900px 600px at 18% 12%, ${colors.a}, transparent 60%),` +
            `radial-gradient(900px 600px at 82% 18%, ${colors.b}, transparent 55%),` +
            `radial-gradient(1100px 800px at 50% 95%, rgba(255,255,255,0.03), transparent 62%)`,
        }}
      />
      <div className="absolute inset-0 opacity-35 mix-blend-overlay" style={{ backgroundImage: 'var(--noise-svg)', backgroundSize: '260px 260px' }} />
      <div className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.10),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)]" />
    </div>
  )
}
