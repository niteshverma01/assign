import React, { useEffect, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import useNavigationStore from '../../store/navigationStore'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'
import Card from '../ui/Card'
import Button from '../ui/Button'
import SmartImage from '../ui/SmartImage'
import SectionAtmosphere from '../ui/SectionAtmosphere'

const EventCard = ({ title, desc, image }) => (
  <div className="relative shrink-0 w-[300px] md:w-[400px] aspect-[4/5] rounded-sm overflow-hidden group cursor-pointer border border-graphite hover:border-electric transition-colors duration-medium">
    <div className="absolute inset-0 bg-obsidian z-0" />
    <SmartImage
      src={image}
      alt={title}
      fallbackLabel={title}
      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-medium"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent z-10" />
    <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col justify-end">
      <h4 className="text-electric text-xl font-display uppercase tracking-wide mb-3">{title}</h4>
      <p className="text-mist text-sm leading-relaxed">{desc}</p>
    </div>
  </div>
)

const VenueRow = ({ venue, capacity, desc }) => (
  <div className="flex flex-col md:flex-row items-start md:items-center py-6 border-b border-graphite/50 group hover:bg-carbon/50 transition-colors">
    <div className="w-full md:w-1/3 mb-2 md:mb-0">
      <h5 className="text-platinum font-display text-xl uppercase tracking-wide group-hover:text-electric transition-colors">{venue}</h5>
    </div>
    <div className="w-full md:w-1/3 mb-2 md:mb-0">
      <span className="inline-flex items-center px-3 py-1 bg-obsidian border border-electric/30 text-electric text-xs tracking-widest uppercase rounded-sm">
        {capacity}
      </span>
    </div>
    <div className="w-full md:w-1/3">
      <p className="text-mist text-sm">{desc}</p>
    </div>
  </div>
)

const SponsorTier = ({ title, desc }) => (
  <Card className="flex-1 border-graphite bg-obsidian hover:border-electric/50 hover:bg-carbon transition-all group flex flex-col">
    <div className="w-full h-1 bg-electric/20 group-hover:bg-electric transition-colors mb-8 rounded-full" />
    <h4 className="text-platinum text-xl font-display uppercase tracking-wide mb-4 group-hover:text-electric transition-colors">{title}</h4>
    <p className="text-mist leading-relaxed text-sm flex-1">{desc}</p>
  </Card>
)

export default function Events() {
  const setActiveSection = useNavigationStore(state => state.setActiveSection)
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })
  const scrollContainerRef = useRef(null)

  useEffect(() => {
    if (isIntersecting) {
      setActiveSection('events')
    }
  }, [isIntersecting, setActiveSection])

  const eventTypes = [
    { title: "Concerts & Live Music", desc: "Outdoor rotunda stage + interior performance spaces. 5,000+ capacity configurations.", image: "https://images.unsplash.com/photo-1540039155732-d68f11b22e1b?auto=format&fit=crop&q=80&w=800" },
    { title: "Brand Activations", desc: "Premium foot-traffic zones with custom build capability. Every major brand has activated here.", image: "https://images.unsplash.com/photo-1511556820780-d912e42b4980?auto=format&fit=crop&q=80&w=800" },
    { title: "Product Launches", desc: "Global scale reach from a single midwestern address. Press, influencers, consumers — all in one place.", image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=800" },
    { title: "Corporate Events", desc: "Convention-scale spaces with full A/V, catering, and hospitality infrastructure.", image: "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=800" },
    { title: "Pop-Up Shops", desc: "Turnkey short-term retail for DTC brands, seasonal launches, and exclusive collaborations.", image: "https://images.unsplash.com/photo-1555529771-835f59bfc50c?auto=format&fit=crop&q=80&w=800" },
    { title: "Celebrity Appearances", desc: "The Dubai Mall has hosted global icons, major campaigns, and headline moments — built for reach and impact.", image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800" },
  ]

  return (
    <section id="events" ref={ref} className="relative w-full bg-obsidian flex flex-col items-center">
      <SectionAtmosphere accent="electric" />
      
      {/* Sphere Las Vegas Energy Opening */}
      <div className="w-full h-screen relative flex items-center justify-center overflow-hidden">
        {/* Deep electric blue glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-electric/10 blur-[150px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 w-full max-w-[1440px] px-6 md:px-12 xl:px-32 flex flex-col">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-display text-4xl sm:text-5xl md:text-6xl text-platinum uppercase tracking-tight leading-none mb-6"
          >
            400 EVENTS <span className="text-electric italic">PER YEAR.</span>
          </motion.h2>
          
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-display text-4xl sm:text-5xl md:text-6xl text-platinum uppercase tracking-tight leading-none mb-6"
          >
            10,000 SQUARE FEET OF <span className="text-electric italic">ACTIVATION SPACE.</span>
          </motion.h2>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.8 }}
            className="text-display text-4xl sm:text-5xl md:text-6xl text-platinum uppercase tracking-tight leading-none"
          >
            40 MILLION <span className="text-electric italic">POTENTIAL WITNESSES.</span>
          </motion.h2>
        </div>
      </div>

      <div className="w-full max-w-[1440px] mx-auto pb-32">
        
        {/* Horizontal Event Gallery */}
        <div className="mb-32">
          <h3 className="text-label text-mist uppercase tracking-widest mb-8 px-6 md:px-12">The Platform</h3>
          <div className="flex overflow-x-auto gap-6 px-6 md:px-12 pb-8 hide-scrollbar cursor-grab active:cursor-grabbing snap-x snap-mandatory">
            {eventTypes.map((event, idx) => (
              <div key={idx} className="snap-center">
                <EventCard title={event.title} desc={event.desc} image={event.image} />
              </div>
            ))}
            {/* Spacer for ending scroll nicely */}
            <div className="shrink-0 w-6 md:w-12" />
          </div>
        </div>

        {/* Venue Specifications */}
        <div className="px-6 md:px-12 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="bg-carbon border border-graphite p-8 md:p-12 rounded-sm"
          >
            <h3 className="text-display text-3xl text-platinum mb-10 uppercase tracking-wide">Venue Specifications</h3>
            
            <div className="flex flex-col">
              <VenueRow venue="Rotunda Stage" capacity="5,000+ Capacity" desc="Permanent stage infrastructure with multi-level viewing." />
              <VenueRow venue="Central Garden" capacity="2,500 Standing" desc="Flexible activation zone perfect for product drops." />
              <VenueRow venue="East / West Courts" capacity="800 Each" desc="Brand pop-up and immersive sampling environments." />
              <VenueRow venue="Premium Halls" capacity="10,000+ Sq Ft" desc="Convention-ready private spaces with full hospitality." />
            </div>
          </motion.div>
        </div>

        {/* Sponsorship Tiers */}
        <div className="px-6 md:px-12 mb-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <h3 className="text-display text-3xl text-platinum mb-10 uppercase tracking-wide text-center">Partnership Tiers</h3>
            <div className="flex flex-col lg:flex-row gap-6">
              <SponsorTier title="Presenting Sponsor" desc="Category exclusivity, naming rights on events, fully integrated digital and physical presence." />
              <SponsorTier title="Experience Partner" desc="Dedicated activation space, content licensing rights, and direct audience data acquisition." />
              <SponsorTier title="Community Partner" desc="Seasonal on-property presence, curated sampling opportunities, and localized digital reach." />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Closing CTA (Full-Screen) */}
      <div className="w-full h-screen bg-obsidian flex flex-col items-center justify-center text-center px-6 border-t border-graphite/30 relative">
        <div className="absolute inset-0 bg-gradient-to-t from-champagne/5 to-transparent pointer-events-none" />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative z-10 flex flex-col items-center"
        >
          <h2 className="text-display text-[40px] md:text-[60px] lg:text-[80px] text-platinum leading-none mb-16 font-medium">
            Ready to be part of this?
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-6 mb-12">
            <Button variant="primary" className="py-5 px-10 text-sm">SCHEDULE A CALL</Button>
            <Button variant="ghost" className="py-5 px-10 border border-mist text-mist hover:text-platinum hover:border-platinum text-sm">DOWNLOAD THE DECK</Button>
          </div>

          <p className="text-mist text-sm font-light tracking-wide">
            Contact our commercial team at <a href="mailto:partnerships@thedubaimall.com" className="text-champagne hover:text-champagne-light underline decoration-champagne/30 underline-offset-4 transition-colors">partnerships@thedubaimall.com</a>
          </p>
        </motion.div>
      </div>
      
    </section>
  )
}
