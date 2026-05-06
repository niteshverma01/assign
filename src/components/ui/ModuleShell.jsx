import React from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import VideoPlayer from './VideoPlayer'
import Button from './Button'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const item = {
  hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
}

export default function ModuleShell({
  eyebrow = 'Module',
  title,
  accent,
  subtitle,
  video,
  poster,
  stats = [],
  bullets = [],
  primaryCta = { label: 'Start a conversation', onClick: () => {} },
  secondaryCta,
}) {
  return (
    <div className="relative min-h-screen bg-obsidian overflow-hidden">
      <div className="absolute inset-0">
        {video ? (
          <VideoPlayer src={video} poster={poster} />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-b from-carbon via-obsidian to-obsidian" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/35 via-obsidian/70 to-obsidian z-10" />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-20 max-w-[1440px] mx-auto px-8 md:px-12 xl:px-32 py-24 md:py-28"
      >
        <motion.div variants={item} className="text-label text-champagne tracking-widest uppercase">
          {eyebrow}
        </motion.div>

        <motion.h1 variants={item} className="mt-6 font-display font-medium text-platinum text-[52px] md:text-[76px] leading-[0.95]">
          {title} {accent ? <span className="text-champagne italic">{accent}</span> : null}
        </motion.h1>

        {subtitle ? (
          <motion.p variants={item} className="mt-6 text-mist max-w-2xl text-lg md:text-xl">
            {subtitle}
          </motion.p>
        ) : null}

        {stats?.length ? (
          <motion.div variants={item} className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {stats.slice(0, 4).map((s, idx) => (
              <div key={idx} className="border border-carbon bg-obsidian/55 backdrop-blur-md px-5 py-4">
                <div className="text-champagne font-display text-2xl leading-none">{s.value}</div>
                <div className="mt-2 text-label text-mist">{s.label}</div>
              </div>
            ))}
          </motion.div>
        ) : null}

        {bullets?.length ? (
          <motion.div variants={item} className="mt-10 border border-carbon bg-obsidian/55 backdrop-blur-md p-6 md:p-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              {bullets.slice(0, 6).map((b, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="mt-2 w-1.5 h-1.5 rounded-full bg-champagne/80" />
                  <div className="text-platinum/90">{b}</div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}

        <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 items-start">
          <Button variant="ghost" onClick={primaryCta.onClick} className="cursor-interactive">
            {primaryCta.label}
          </Button>
          {secondaryCta ? (
            <button
              onClick={secondaryCta.onClick}
              className="cursor-interactive inline-flex items-center gap-2 text-label tracking-widest uppercase text-mist hover:text-champagne transition-colors"
            >
              {secondaryCta.label} <ArrowUpRight size={16} />
            </button>
          ) : null}
        </motion.div>
      </motion.div>
    </div>
  )
}

