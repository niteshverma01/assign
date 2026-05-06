import React, { useMemo, useState } from 'react'

export default function SmartImage({
  src,
  alt = '',
  className = '',
  loading = 'lazy',
  decoding = 'async',
  fallbackLabel,
}) {
  const [status, setStatus] = useState('loading') // loading | loaded | error

  const fallback = useMemo(() => {
    const label = fallbackLabel ? String(fallbackLabel) : ''
    return (
      <div className={`relative w-full h-full ${className}`}>
        <div className="absolute inset-0 bg-gradient-to-b from-carbon via-obsidian to-obsidian" />
        <div className="absolute inset-0 opacity-60" style={{ backgroundImage: 'var(--noise-svg)', backgroundSize: '260px 260px', mixBlendMode: 'overlay' }} />
        <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_30%_20%,rgba(201,168,76,0.10),transparent_60%),radial-gradient(900px_600px_at_70%_70%,rgba(0,212,255,0.06),transparent_55%)]" />
        {label ? (
          <div className="absolute bottom-6 left-6 right-6 text-label text-mist tracking-widest uppercase">
            {label}
          </div>
        ) : null}
      </div>
    )
  }, [className, fallbackLabel])

  if (!src) return fallback

  return (
    <div className="relative w-full h-full">
      {status !== 'loaded' ? (
        <div className={`absolute inset-0 ${className}`}>
          <div className="absolute inset-0 bg-carbon/70" />
          <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_0%,rgba(255,255,255,0.06)_18%,transparent_36%)] animate-[shimmer_1.2s_ease-in-out_infinite]" />
        </div>
      ) : null}

      {status === 'error' ? (
        fallback
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding={decoding}
          className={className}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      )}

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes shimmer {
            0% { transform: translateX(-30%); }
            100% { transform: translateX(30%); }
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-\\[shimmer_1\\.2s_ease-in-out_infinite\\] { animation: none !important; }
          }
        `,
        }}
      />
    </div>
  )
}
