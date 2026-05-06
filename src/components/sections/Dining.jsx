import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Utensils } from 'lucide-react'
import useNavigationStore from '../../store/navigationStore'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'
import Card from '../ui/Card'
import SmartImage from '../ui/SmartImage'
import SectionAtmosphere from '../ui/SectionAtmosphere'

const DiningCategory = ({ title, image, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="relative aspect-[4/3] rounded-sm overflow-hidden group cursor-pointer border border-graphite hover:border-champagne hover:-translate-y-2 transition-all duration-medium"
  >
    <div className="absolute inset-0 bg-obsidian z-0" />
    <SmartImage
      src={image}
      alt={title}
      fallbackLabel={title}
      className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-medium group-hover:scale-105"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/40 to-transparent z-10" />
    <div className="absolute bottom-0 left-0 w-full p-6 z-20">
      <h4 className="text-platinum text-xl font-display uppercase tracking-wide group-hover:text-champagne transition-colors">{title}</h4>
    </div>
  </motion.div>
)

export default function Dining() {
  const setActiveSection = useNavigationStore(state => state.setActiveSection)
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    if (isIntersecting) {
      setActiveSection('dining')
    }
  }, [isIntersecting, setActiveSection])

  const categories = [
    { title: "Sit-Down & Full Service", image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80&w=800" },
    { title: "Fast Casual & Counter", image: "https://images.unsplash.com/photo-1590846406792-0adc7f928a18?auto=format&fit=crop&q=80&w=800" },
    { title: "International Cuisine", image: "https://images.unsplash.com/photo-1555126634-323283e090fa?auto=format&fit=crop&q=80&w=800" },
    { title: "Bar & Nightlife", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800" },
    { title: "Food Hall Concepts", image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=800" },
    { title: "Celebrity Chef & Signature", image: "https://images.unsplash.com/photo-1577106263724-2c8e03bfe9bc?auto=format&fit=crop&q=80&w=800" },
  ]

  return (
    <section id="dining" ref={ref} className="relative w-full bg-obsidian py-32 flex flex-col justify-center">
      <SectionAtmosphere accent="champagne" />
      
      <div className="w-full max-w-[1440px] px-6 md:px-12 xl:px-32 mx-auto">
        
        {/* Opening */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-3xl mb-20"
        >
          <span className="text-label text-champagne mb-4 block tracking-widest uppercase flex items-center gap-2">
            <Utensils size={16} /> DINING & LIFESTYLE
          </span>
          <h2 className="text-display text-section text-platinum mb-6 leading-tight">
            50+ RESTAURANTS.<br />ZERO EXCUSES TO LEAVE.
          </h2>
          <p className="text-body text-mist text-lg leading-relaxed">
            From celebrity chef concepts to fast-casual innovation, The Dubai Mall’s dining is a destination within a destination.
          </p>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          {categories.map((cat, idx) => (
            <DiningCategory key={idx} title={cat.title} image={cat.image} delay={idx * 0.1} />
          ))}
        </div>

        {/* Data Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="bg-carbon border-y border-graphite py-12 mb-24"
        >
          <div className="flex flex-col md:flex-row justify-around gap-8 text-center">
            <div className="flex flex-col gap-2">
              <span className="text-display text-4xl text-champagne">$47</span>
              <span className="text-label text-mist uppercase tracking-widest">Average Visitor Dining Spend</span>
            </div>
            <div className="hidden md:block w-[1px] bg-graphite" />
            <div className="flex flex-col gap-2">
              <span className="text-display text-4xl text-champagne">1.8 hrs</span>
              <span className="text-label text-mist uppercase tracking-widest">F&B Dwell Time</span>
            </div>
            <div className="hidden md:block w-[1px] bg-graphite" />
            <div className="flex flex-col gap-2">
              <span className="text-display text-4xl text-champagne">+34%</span>
              <span className="text-label text-mist uppercase tracking-widest">Return Visit Rate (Dining Visitors)</span>
            </div>
          </div>
        </motion.div>

        {/* Leasing CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <Card className="border-graphite bg-carbon hover:border-champagne hover:bg-carbon/80 group cursor-pointer max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
              <div>
                <h3 className="text-platinum text-2xl font-display mb-2">Looking to bring your concept to America's most-visited mall?</h3>
                <p className="text-mist text-sm">Join a curated lineup of the nation's most successful F&B operators.</p>
              </div>
              <div className="flex items-center gap-3 text-champagne shrink-0 border border-champagne px-6 py-3 rounded-sm group-hover:bg-champagne/10 transition-colors uppercase text-label tracking-widest">
                <span>TALK TO OUR F&B LEASING TEAM</span>
                <ArrowRight size={16} />
              </div>
            </div>
          </Card>
        </motion.div>

      </div>
    </section>
  )
}
