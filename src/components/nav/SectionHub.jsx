import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import useNavigationStore from '../../store/navigationStore'
import SmartImage from '../ui/SmartImage'

const SECTIONS = [
  { id: 'arrival', title: 'Arrival', subtitle: 'The Experience Begins', image: 'https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&q=80&w=800' },
  { id: 'property', title: 'The Property', subtitle: 'Scale & Magnitude', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800' },
  { id: 'retail', title: 'Retail', subtitle: 'Curated Ecosystem', image: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800' },
  { id: 'luxury', title: 'Luxury', subtitle: 'The Avenue', image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?auto=format&fit=crop&q=80&w=800' },
  { id: 'dining', title: 'Dining', subtitle: 'Culinary Destination', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&q=80&w=800' },
  { id: 'attractions', title: 'Attractions', subtitle: 'Beyond Shopping', image: 'https://images.unsplash.com/photo-1513889961551-628c1e5e2ee9?auto=format&fit=crop&q=80&w=800' },
  { id: 'events', title: 'Events', subtitle: 'The Platform', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=800' },
]

export default function SectionHub() {
  const { isSectionHubOpen, closeSectionHub } = useNavigationStore()
  const navigate = useNavigate()

  return (
    <AnimatePresence>
      {isSectionHubOpen && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[100] bg-obsidian overflow-y-auto overflow-x-hidden hide-scrollbar"
        >
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute inset-0 bg-[radial-gradient(900px_600px_at_20%_10%,rgba(201,168,76,0.10),transparent_60%),radial-gradient(900px_600px_at_80%_20%,rgba(0,212,255,0.08),transparent_55%)]" />
            <div className="absolute inset-0 opacity-50 mix-blend-overlay" style={{ backgroundImage: 'var(--noise-svg)', backgroundSize: '260px 260px' }} />
          </div>
          <div className="min-h-screen px-8 py-20 md:px-20 lg:px-40 xl:pl-96 xl:pr-24 flex flex-col justify-center">
            
            <button 
              onClick={closeSectionHub}
              className="cursor-interactive absolute top-8 right-8 md:top-12 md:right-12 p-4 rounded-full bg-obsidian/70 border border-graphite/60 backdrop-blur-md text-platinum hover:text-champagne transition-colors z-50 group flex items-center gap-4"
              aria-label="Close section hub"
            >
              <span className="text-label tracking-wide uppercase hidden md:block">Close Hub</span>
              <X size={24} className="group-hover:rotate-90 transition-transform duration-medium" />
            </button>

            <div className="mb-16">
              <h2 className="text-display text-section text-platinum mb-4">The Collection</h2>
              <p className="text-body text-mist max-w-xl">Explore the dimensions of The Dubai Mall. Select a perspective to continue your journey.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {SECTIONS.map((section, index) => (
                <motion.div 
                  key={section.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 + 0.2, duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                  onClick={() => {
                    const isHome = window.location.hash === '#/' || window.location.hash === '#'
                    if (!isHome) {
                      navigate('/')
                      setTimeout(() => {
                        document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })
                      }, 100)
                    } else {
                      document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })
                    }
                    closeSectionHub()
                  }}
                  className="group relative aspect-[3/4] rounded-md overflow-hidden cursor-pointer border border-graphite/50 hover:border-champagne/30 transition-colors"
                >
                  <div className="absolute inset-0 bg-carbon z-0" />
                  <motion.div className="absolute inset-0">
                    <SmartImage
                      src={section.image}
                      alt={section.title}
                      fallbackLabel={section.title}
                      className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-80 transition-opacity duration-slow group-hover:scale-105"
                      loading="lazy"
                      decoding="async"
                    />
                  </motion.div>
                  <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent z-10" />
                  
                  <div className="absolute bottom-0 left-0 w-full p-8 z-20 flex flex-col items-start">
                    <span className="text-label text-champagne mb-3">{section.subtitle}</span>
                    <h3 className="text-display text-subsection text-platinum group-hover:text-champagne-light transition-colors duration-fast">
                      {section.title}
                    </h3>
                  </div>

                  <div className="absolute top-8 right-8 z-20 opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-medium">
                    <div className="w-10 h-10 rounded-full bg-champagne text-obsidian flex items-center justify-center">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
