import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import useNavigationStore from '../../store/navigationStore'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'
import VideoPlayer from '../ui/VideoPlayer'
import Button from '../ui/Button'
import AnimatedCounter from '../ui/AnimatedCounter'
import dubaiVideo from '../../assets/dubai.mp4'
import heroPoster from '../../assets/hero.png'
import SectionAtmosphere from '../ui/SectionAtmosphere'

export default function Arrival() {
  const setActiveSection = useNavigationStore(state => state.setActiveSection)
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.5 })

  useEffect(() => {
    if (isIntersecting) {
      setActiveSection('arrival')
    }
  }, [isIntersecting, setActiveSection])

  return (
    <section id="arrival" ref={ref} className="relative w-full h-screen flex flex-col items-center justify-center bg-obsidian overflow-hidden">
      <SectionAtmosphere accent="champagne" />
      {/* Video Layer */}
      <div className="absolute inset-0 z-0">
        <VideoPlayer
          src={dubaiVideo}
          poster={heroPoster}
        />
        <div className="absolute inset-0 bg-obsidian/55 mix-blend-multiply z-10" />
      </div>

      {/* Text Overlay */}
      <div className="relative z-20 w-full max-w-[1440px] px-6 md:px-12 xl:px-32 flex flex-col items-center text-center mt-[-4rem]">

        {/* Line 1 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-[10px] md:text-label text-champagne mb-6 md:mb-8 tracking-widest uppercase font-body"
        >
          BLOOMINGTON, MINNESOTA — EST. 1992
        </motion.div>

        {/* Line 2 & 3 */}
        <div className="flex flex-col items-center leading-[0.85] mb-8">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 1.0 }}
            className="text-hero text-platinum font-display font-medium uppercase -ml-2"
          >
            AMERICA'S
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 1.3 }}
            className="text-hero text-platinum font-display font-medium uppercase"
          >
            STAGE
          </motion.h1>
        </div>

        {/* Line 4 */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          className="text-body text-mist text-lg md:text-xl font-body max-w-2xl mb-12"
        >
          40 Million Visitors. 530+ Brands. One Address.
        </motion.p>

        {/* CTA Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
          className="flex flex-col sm:flex-row gap-4 sm:gap-6"
        >
          <Button variant="ghost" onClick={() => document.getElementById('property')?.scrollIntoView({ behavior: 'smooth' })}>
            EXPLORE THE PROPERTY
          </Button>
          <Button variant="ghost">
            START A CONVERSATION
          </Button>
        </motion.div>
      </div>

      {/* Bottom HUD - Pinned to bottom */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-0 left-0 w-full z-20 border-t border-carbon bg-obsidian/40 backdrop-blur-md hidden lg:block"
      >
        <div className="max-w-[1440px] mx-auto xl:pl-20 px-6 flex items-center justify-between py-6">
          <AnimatedCounter value={5.6} suffix="M" label="SQ FT" duration={2000} />
          <div className="w-[1px] h-8 bg-graphite" />
          <AnimatedCounter value={530} suffix="+" label="TENANTS" duration={2000} />
          <div className="w-[1px] h-8 bg-graphite" />
          <AnimatedCounter value={40} suffix="M" label="ANNUAL VISITORS" duration={2000} />
          <div className="w-[1px] h-8 bg-graphite" />
          <div className="flex flex-col gap-2">
            <div className="text-display text-section text-champagne leading-none flex items-baseline">
              <span className="text-subsection mr-1">#</span>1
            </div>
            <div className="text-label text-mist uppercase tracking-wide">
              TOURIST DESTINATION IN MN
            </div>
          </div>
          <div className="w-[1px] h-8 bg-graphite" />
          <AnimatedCounter value={2} prefix="$" suffix="B" label="ECONOMIC IMPACT" duration={2000} />
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 3.5 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 lg:hidden flex flex-col items-center gap-2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="text-champagne/70" size={24} />
        </motion.div>
      </motion.div>
    </section>
  )
}
