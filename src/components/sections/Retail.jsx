import React, { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, TrendingUp, Store, Target } from 'lucide-react'
import useNavigationStore from '../../store/navigationStore'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'
import Button from '../ui/Button'
import Card from '../ui/Card'
import SectionAtmosphere from '../ui/SectionAtmosphere'

const BrandRow = ({ title, brands, direction = 'left', seconds = 26 }) => {
  return (
    <div className="mb-10">
      <h3 className="text-label text-mist uppercase tracking-widest mb-4 px-6 md:px-12 xl:px-32">{title}</h3>
      <div className="flex overflow-x-hidden relative w-full group">
        <div
          className={`marquee-track flex gap-4 px-4 w-max ${direction === 'right' ? 'reverse' : ''}`}
          style={{ ['--marquee-duration']: `${seconds}s` }}
        >
          {[...brands, ...brands].map((brand, i) => (
            <div 
              key={`${brand}-${i}`}
              className="relative overflow-hidden bg-obsidian/55 backdrop-blur-md px-8 py-6 rounded-md border border-graphite/60 transition-all duration-medium hover:-translate-y-2 hover:border-champagne/40 hover:bg-carbon/60 hover:shadow-[0_30px_90px_rgba(0,0,0,0.55)] min-w-[200px] flex items-center justify-center cursor-pointer group"
            >
              <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-medium pointer-events-none">
                <span className="absolute -inset-x-12 inset-y-0 bg-[linear-gradient(110deg,transparent_0%,rgba(201,168,76,0.14)_18%,transparent_36%)] translate-x-[-30%] group-hover:translate-x-[30%] transition-transform duration-[900ms] ease-dramatic" />
              </span>
              <span className="text-platinum font-display text-xl">{brand}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Retail() {
  const setActiveSection = useNavigationStore(state => state.setActiveSection)
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })
  const containerRef = useRef(null)

  useEffect(() => {
    if (isIntersecting) {
      setActiveSection('retail')
    }
  }, [isIntersecting, setActiveSection])

  return (
    <section id="retail" ref={ref} className="relative w-full bg-carbon py-32 flex flex-col justify-center overflow-x-hidden">
      <SectionAtmosphere accent="champagne" />
      
      {/* Opening */}
      <div className="w-full max-w-[1440px] px-6 md:px-12 xl:px-32 mx-auto mb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <span className="text-label text-champagne mb-4 block tracking-widest uppercase">RETAIL</span>
          <h2 className="text-display text-section text-platinum mb-6 leading-tight">
            WHERE BRANDS<br />COME TO LEAD
          </h2>
          <p className="text-body text-mist text-lg leading-relaxed">
            From global flagships to direct-to-consumer pioneers, The Dubai Mall’s tenant mix spans every tier of commerce — and every category of growth.
          </p>
        </motion.div>
      </div>

      {/* Brand Tier Visual (Horizontal Scrolling Galleries) */}
      <div className="w-full xl:pl-48 mb-24" ref={containerRef}>
        <BrandRow 
          title="Anchor & Flagship" 
          brands={["Nordstrom", "Macy's", "Bloomingdale's", "Lululemon", "Nike", "Apple"]} 
          direction="left"
          seconds={24}
        />
        <BrandRow 
          title="Specialty Retail" 
          brands={["Zara", "H&M", "Coach", "Levi's", "Sephora", "Aritzia"]} 
          direction="right"
          seconds={26}
        />
        <BrandRow 
          title="Emerging & DTC" 
          brands={["Warby Parker", "Allbirds", "Fabletics", "Vuori", "Alo Yoga", "Rowan"]} 
          direction="left"
          seconds={25}
        />
      </div>

      {/* Growth Opportunity Panel */}
      <div className="w-full bg-obsidian py-24">
        <div className="w-full max-w-[1440px] px-6 md:px-12 xl:px-32 mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
          >
            <h3 className="text-display text-subsection text-platinum mb-16 text-center md:text-left">
              RETAIL IS EVOLVING.<br className="hidden md:block" /> THIS IS WHERE IT LANDS.
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-graphite pb-20">
              <div className="flex flex-col gap-4">
                <Store size={32} className="text-champagne mb-2" />
                <h4 className="text-platinum text-xl font-medium font-body">Flagship Platform</h4>
                <p className="text-mist">More trial, more discovery, and more conversion than online. The ultimate physical showroom for global brands.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <TrendingUp size={32} className="text-champagne mb-2" />
                <h4 className="text-platinum text-xl font-medium font-body">Pop-Up to Permanent</h4>
                <p className="text-mist">Our pop-up incubator accelerates direct-to-consumer brands into highly profitable long-term physical leases.</p>
              </div>
              
              <div className="flex flex-col gap-4">
                <Target size={32} className="text-champagne mb-2" />
                <h4 className="text-platinum text-xl font-medium font-body">Category Innovation</h4>
                <p className="text-mist">Targeted leasing strategies to fill market gaps and satisfy an affluent, high-intent tourist demographic.</p>
              </div>
            </div>
          </motion.div>

          {/* Leasing CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mt-20 max-w-2xl"
          >
            <Card className="border-champagne bg-obsidian/50 hover:bg-carbon relative overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-gradient-to-r from-champagne/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-medium" />
              <div className="relative z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                  <div className="text-label text-champagne mb-2">OPPORTUNITY</div>
                  <h3 className="text-platinum text-2xl font-display">Ready to find your space?</h3>
                </div>
                <div className="flex items-center gap-3 text-mist group-hover:text-champagne transition-colors whitespace-nowrap">
                  <span className="text-label">EXPLORE LEASING OPTIONS</span>
                  <ArrowRight size={16} />
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
      
    </section>
  )
}
