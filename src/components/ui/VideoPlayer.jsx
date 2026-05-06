import React, { useEffect, useMemo, useRef, useState } from 'react'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'

export default function VideoPlayer({ src, poster = '', autoPlay = true, loop = true, muted = true, className = '' }) {
  const videoRef = useRef(null)
  const [wrapperRef, isInView] = useIntersectionObserver({ threshold: 0.25 })
  const [shouldLoadYouTube, setShouldLoadYouTube] = useState(false)
  const [ytLoaded, setYtLoaded] = useState(false)
  const [videoError, setVideoError] = useState(false)

  const isYouTube = useMemo(() => src?.includes('youtube.com') || src?.includes('youtu.be'), [src])
  
  let youtubeId = ''
  if (isYouTube) {
    try {
      const url = new URL(src)
      if (src.includes('youtu.be')) {
        youtubeId = url.pathname.slice(1)
      } else {
        youtubeId = url.searchParams.get('v')
      }
    } catch (e) {
      console.error('Invalid YouTube URL', e)
    }
  }

  useEffect(() => {
    if (!isYouTube && videoRef.current && autoPlay) {
      videoRef.current.play().catch(error => {
        console.warn("Autoplay was prevented:", error)
      })
    }
  }, [autoPlay, src, isYouTube])

  useEffect(() => {
    if (!isYouTube) return
    if (!isInView) return

    let cancelled = false
    const load = () => {
      if (cancelled) return
      setShouldLoadYouTube(true)
    }

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(load, { timeout: 1200 })
      return () => {
        cancelled = true
        window.cancelIdleCallback?.(id)
      }
    }

    const t = window.setTimeout(load, 300)
    return () => {
      cancelled = true
      window.clearTimeout(t)
    }
  }, [isInView, isYouTube])

  useEffect(() => {
    if (!isYouTube) return
    if (!shouldLoadYouTube) return

    setYtLoaded(false)
    const t = window.setTimeout(() => {
      // If embed is blocked/unavailable, keep UX alive via poster + open-on-youtube CTA.
      setYtLoaded((v) => v)
    }, 2500)
    return () => window.clearTimeout(t)
  }, [isYouTube, shouldLoadYouTube, src])

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden bg-obsidian ${className} w-full h-full`}>
      {isYouTube ? (
        <>
          {/* Poster layer (first paint / when offscreen) */}
          {poster ? (
            <img
              src={poster}
              alt=""
              className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${shouldLoadYouTube ? 'opacity-20' : 'opacity-60'}`}
              loading="eager"
              decoding="async"
            />
          ) : null}

          {/* YouTube only mounts once in-view to keep Lighthouse healthier */}
          {shouldLoadYouTube ? (
            <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
              <iframe
                loading="lazy"
                src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=${autoPlay ? 1 : 0}&mute=${muted ? 1 : 0}&loop=${loop ? 1 : 0}&playlist=${youtubeId}&controls=0&showinfo=0&rel=0&iv_load_policy=3&modestbranding=1&playsinline=1&origin=${typeof window !== 'undefined' ? window.location.origin : ''}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                onLoad={() => setYtLoaded(true)}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ width: '100vw', height: '56.25vw', minHeight: '100vh', minWidth: '177.77vh' }}
              />
            </div>
          ) : null}

          {/* If embed fails / blocked, user still gets a working action. */}
          <div className="absolute inset-0 z-20 pointer-events-none flex items-end">
            <div className="pointer-events-auto m-5 md:m-7 px-4 py-3 border border-carbon bg-obsidian/60 backdrop-blur-md">
              <button
                type="button"
                className="cursor-interactive text-label tracking-widest uppercase text-mist hover:text-champagne transition-colors"
                onClick={() => window.open(src, '_blank', 'noopener,noreferrer')}
              >
                {ytLoaded ? 'Open full video' : 'Video blocked? Open on YouTube'}
              </button>
            </div>
          </div>
        </>
      ) : (
        <>
          {videoError && poster ? (
            <img src={poster} alt="" className="absolute inset-0 w-full h-full object-cover opacity-70" />
          ) : null}
          <video
            ref={videoRef}
            src={src}
            poster={poster}
            autoPlay={autoPlay}
            loop={loop}
            muted={muted}
            playsInline
            preload="metadata"
            onError={() => setVideoError(true)}
            className={`w-full h-full object-cover ${videoError ? 'opacity-0' : 'opacity-100'}`}
          />
        </>
      )}
      {/* Overlay to ensure text readability over video */}
      <div className="absolute inset-0 bg-obsidian/30 mix-blend-multiply pointer-events-none" />
    </div>
  )
}
