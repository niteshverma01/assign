import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Ticket, Play, Pause, ChevronRight, ChevronLeft } from 'lucide-react'
import useNavigationStore from '../../store/navigationStore'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'
import VideoPlayer from '../ui/VideoPlayer'
import AnimatedCounter from '../ui/AnimatedCounter'
import SmartImage from '../ui/SmartImage'
import SectionAtmosphere from '../ui/SectionAtmosphere'

const ATTRACTIONS = [
  {
    title: 'Nickelodeon Universe',
    headline: '7-ACRE INDOOR THEME PARK',
    desc: "The nation's largest indoor theme park. 30+ rides and attractions including roller coasters, SpongeBob, Dora, and PAW Patrol — all under one climate-controlled roof.",
    stat: '4M+ RIDERS/YEAR',
    image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&q=80&w=1600'
  },
  {
    title: 'Dubai Aquarium & Underwater Zoo',
    headline: 'WALK AMONG 10,000 SEA CREATURES',
    desc: "An immersive underwater experience featuring sharks, rays, and a world-class tunnel — one of the most iconic attractions in Downtown Dubai.",
    stat: 'ICONIC AQUARIUM EXPERIENCE',
    image: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&q=80&w=1600'
  },
  {
    title: 'FlyOver America',
    headline: 'SOAR ABOVE THE CONTINENT',
    desc: "A cutting-edge flight simulation ride that takes visitors on a sweeping aerial journey across North America.",
    stat: 'FLYING THEATER EXPERIENCE',
    image: 'https://images.unsplash.com/photo-1538374972580-0a3ceba2c24d?auto=format&fit=crop&q=80&w=1600'
  },
  {
    title: 'Crayola Experience',
    headline: '25 HANDS-ON CREATIVITY STATIONS',
    desc: "Interactive, immersive experience for families built entirely around the Crayola brand.",
    stat: 'FAMILY IMMERSION',
    image: 'https://images.unsplash.com/photo-1565506041648-5226ecba2db9?auto=format&fit=crop&q=80&w=1600'
  },
  {
    title: 'Mini Golf + Bowling + AMC',
    headline: 'ENTERTAINMENT BEYOND RETAIL',
    desc: "World-class bowling, mini golf, and a 14-screen cinema — multiple reasons to stay, return, and spend.",
    stat: 'EXTENDED DWELL TIME',
    image: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1600'
  }
]

export default function Attractions() {
  const setActiveSection = useNavigationStore(state => state.setActiveSection)
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (isIntersecting) {
      setActiveSection('attractions')
    }
  }, [isIntersecting, setActiveSection])

  useEffect(() => {
    let interval;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % ATTRACTIONS.length)
      }, 5000)
    }
    return () => clearInterval(interval)
  }, [isAutoPlaying])

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % ATTRACTIONS.length)
    setIsAutoPlaying(false)
  }

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + ATTRACTIONS.length) % ATTRACTIONS.length)
    setIsAutoPlaying(false)
  }

  return (
    <section id="attractions" ref={ref} className="relative w-full bg-[#0a0a0a] flex flex-col justify-center">
      <SectionAtmosphere accent="crimson" />
      
      {/* Cinematic Opening */}
      <div className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <VideoPlayer 
            src="https://cdn.coverr.co/videos/coverr-rollercoaster-loop-4740/1080p.mp4" 
            poster="https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&q=80&w=2000"
          />
          {/* Crimson-tinted overlay for higher energy */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#4A0E17]/40 via-obsidian/70 to-[#0a0a0a] mix-blend-multiply z-10" />
        </div>

        <div className="relative z-20 text-center flex flex-col items-center">
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="text-display text-hero text-platinum font-bold uppercase italic leading-none tracking-tighter"
          >
            THIS IS <span className="text-crimson">NOT</span> A MALL.
          </motion.h2>
          
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: "easeOut", delay: 1.5 }}
            className="text-display text-hero text-platinum font-bold uppercase italic leading-none tracking-tighter mt-4"
          >
            THIS IS A DESTINATION.
          </motion.h2>
        </div>
      </div>

      {/* Content Area */}
      <div className="w-full max-w-[1440px] px-6 md:px-12 xl:px-32 mx-auto py-32 -mt-32 relative z-30">
        
        {/* Carousel */}
        <div className="relative w-full aspect-[4/5] md:aspect-[2/1] rounded-sm overflow-hidden border-2 border-graphite bg-carbon shadow-2xl group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 w-full h-full flex flex-col md:flex-row"
            >
              <div className="w-full md:w-3/5 h-1/2 md:h-full relative">
                <SmartImage
                  src={ATTRACTIONS[currentIndex].image}
                  alt={ATTRACTIONS[currentIndex].title}
                  fallbackLabel={ATTRACTIONS[currentIndex].title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-carbon via-carbon/50 to-transparent" />
              </div>
              
              <div className="w-full md:w-2/5 h-1/2 md:h-full p-8 md:p-12 flex flex-col justify-center bg-carbon relative z-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-crimson/20 border border-crimson/50 text-crimson text-xs uppercase font-bold tracking-widest mb-6 w-max rounded-full">
                  <Ticket size={14} /> {ATTRACTIONS[currentIndex].stat}
                </div>
                
                <h3 className="text-mist uppercase tracking-widest text-sm mb-2">{ATTRACTIONS[currentIndex].title}</h3>
                <h4 className="text-platinum text-3xl md:text-4xl font-display font-bold uppercase italic leading-tight mb-4">
                  {ATTRACTIONS[currentIndex].headline}
                </h4>
                <p className="text-mist leading-relaxed">
                  {ATTRACTIONS[currentIndex].desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="absolute bottom-6 right-6 z-20 flex gap-2">
            <button onClick={handlePrev} className="w-10 h-10 bg-obsidian/80 hover:bg-crimson text-platinum rounded-full flex items-center justify-center transition-colors backdrop-blur-sm border border-graphite">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => setIsAutoPlaying(!isAutoPlaying)} className="w-10 h-10 bg-obsidian/80 hover:bg-crimson text-platinum rounded-full flex items-center justify-center transition-colors backdrop-blur-sm border border-graphite">
              {isAutoPlaying ? <Pause size={18} /> : <Play size={18} className="ml-1" />}
            </button>
            <button onClick={handleNext} className="w-10 h-10 bg-obsidian/80 hover:bg-crimson text-platinum rounded-full flex items-center justify-center transition-colors backdrop-blur-sm border border-graphite">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Why This Matters Panel */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="w-12 h-1 bg-crimson mb-8" />
            <h3 className="text-3xl font-display text-platinum mb-6">Why This Matters for Partners</h3>
            <p className="text-xl text-mist leading-relaxed italic">
              "Attractions are the engine that generates traffic. Every ride ticket, every aquarium entry, every cinema visit is a visitor who then shops, eats, and spends — on your brand's doorstep."
            </p>
          </motion.div>

          {/* Dwell Time Stat */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex flex-col items-center justify-center p-12 border border-graphite bg-carbon/50 rounded-sm"
          >
            <div className="text-label text-mist uppercase tracking-widest mb-4">Average Dwell Time</div>
            <AnimatedCounter value={3.4} suffix=" HOURS" duration={2500} />
          </motion.div>
        </div>

      </div>
    </section>
  )
}
