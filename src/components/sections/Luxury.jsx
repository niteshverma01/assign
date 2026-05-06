import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import useNavigationStore from '../../store/navigationStore'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'
import SmartImage from '../ui/SmartImage'
import SectionAtmosphere from '../ui/SectionAtmosphere'

const StatColumn = ({ value, label }) => (
  <div className="flex flex-col gap-2">
    <div className="text-display text-4xl lg:text-5xl text-ivory tracking-tight">{value}</div>
    <div className="text-label text-mist uppercase tracking-widest">{label}</div>
  </div>
)

const ComparisonCard = ({ title, items, isMoa = false }) => (
  <div className={`p-8 lg:p-12 ${isMoa ? 'bg-carbon border border-champagne/40' : 'bg-obsidian/50 border border-graphite'} rounded-sm flex-1`}>
    <h4 className={`text-label uppercase tracking-widest mb-8 ${isMoa ? 'text-champagne' : 'text-mist'}`}>{title}</h4>
    <ul className="flex flex-col gap-6">
      {items.map((item, idx) => (
        <li key={idx} className="flex gap-4 items-start">
          <div className={`mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 ${isMoa ? 'bg-champagne' : 'bg-graphite'}`} />
          <span className={`text-body leading-relaxed ${isMoa ? 'text-ivory' : 'text-mist'}`}>{item}</span>
        </li>
      ))}
    </ul>
  </div>
)

export default function Luxury() {
  const setActiveSection = useNavigationStore(state => state.setActiveSection)
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    if (isIntersecting) {
      setActiveSection('luxury')
    }
  }, [isIntersecting, setActiveSection])

  return (
    <section id="luxury" ref={ref} className="relative w-full bg-[#0D0D0E] text-ivory flex flex-col justify-center overflow-hidden">
      <SectionAtmosphere accent="champagne" />
      
      {/* Full Bleed Background Image with Ken Burns Effect */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 0.25 }}
          viewport={{ once: true }}
          transition={{ duration: 4, ease: "easeOut" }}
          className="w-full h-full"
        >
          <SmartImage
            src="https://images.unsplash.com/photo-1541364983171-a8ba01e95cfc?auto=format&fit=crop&q=80&w=2000"
            alt="Luxury Retail Interior"
            fallbackLabel="Luxury"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0E] via-[#0D0D0E]/80 to-transparent z-10" />
      </div>

      <div className="w-full max-w-[1440px] px-6 md:px-12 xl:px-32 mx-auto relative z-20 py-32">
        
        {/* Opening Area */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-3xl mb-24"
        >
          <div className="flex items-center gap-4 mb-8">
            <span className="text-label text-champagne tracking-widest uppercase">LUXURY</span>
            <div className="h-[1px] w-24 bg-champagne" />
          </div>
          
          <h2 className="text-display text-5xl md:text-7xl lg:text-[80px] leading-[0.95] text-ivory mb-10 tracking-tight">
            Where Luxury Finds<br />a New Audience
          </h2>
          
          <p className="text-body text-mist text-lg md:text-xl leading-relaxed font-light mb-16 max-w-2xl">
            The luxury universe at The Dubai Mall operates in a different category entirely — anchored by premium flagships, refined by editorial curation, and accessed by a global consumer who travels specifically for the experience.
          </p>

          <div className="flex flex-col sm:flex-row gap-8 sm:gap-16 border-t border-graphite pt-10">
            <StatColumn value="$500+" label="AVERAGE TRANSACTION" />
            <StatColumn value="22%" label="TOP 5% INCOME BRACKET" />
            <StatColumn value="18%" label="INTERNATIONAL SHOPPERS" />
          </div>
        </motion.div>

        {/* The Luxury Advantage Feature */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
        >
          <div className="mb-12">
            <h3 className="text-display text-4xl text-ivory mb-2">The Luxury Advantage</h3>
            <p className="text-mist max-w-xl">Scale meets exclusivity. Here's how our positioning redefines the premium retail model.</p>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <ComparisonCard 
              title="Traditional Luxury Corridors" 
              items={[
                "Rely on a static, localized high-net-worth population.",
                "Intimidating, gated atmospheres that limit discovery.",
                "Vulnerable to local economic fluctuations and seasonality."
              ]}
              isMoa={false}
            />
            <ComparisonCard 
              title="The Dubai Mall Luxury" 
              items={[
                "A constantly refreshing pipeline of 40M global tourists.",
                "Approachable exclusivity that converts aspirational shoppers into loyalists.",
                "Insulated ecosystem driving consistent year-round traffic regardless of weather."
              ]}
              isMoa={true}
            />
          </div>
        </motion.div>

      </div>
    </section>
  )
}
