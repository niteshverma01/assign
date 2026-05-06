import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import useNavigationStore from '../../store/navigationStore'
import { Grid, ChevronRight, PanelLeftClose, PanelLeftOpen } from 'lucide-react'

const SECTIONS = [
  { id: 'arrival', label: 'Arrival' },
  { id: 'property', label: 'The Property' },
  { id: 'retail', label: 'Retail' },
  { id: 'luxury', label: 'Luxury' },
  { id: 'dining', label: 'Dining & Lifestyle' },
  { id: 'attractions', label: 'Attractions' },
  { id: 'events', label: 'Events Platform' },
]

const CTAS = [
  { label: 'Lease Space', path: '/leasing-module' },
  { label: 'Partner With Us', path: '/sponsorship-module' },
  { label: 'Book a Venue', path: '/venue-module' },
]

export default function SideNav() {
  const { activeSection, toggleSectionHub, isSidebarMinimized, toggleSidebar } = useNavigationStore()
  const navigate = useNavigate()

  const handleDotClick = (id) => {
    // If not on home page, navigate to home first, then scroll
    const isHome = window.location.hash === '#/' || window.location.hash === '#'
    if (!isHome) {
      navigate('/')
      setTimeout(() => {
        const element = document.getElementById(id)
        if (element) element.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    } else {
      const element = document.getElementById(id)
      if (element) element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <nav className={`fixed left-0 top-0 h-screen z-50 flex flex-col justify-between py-7 transition-all duration-300 ${isSidebarMinimized ? 'w-20 md:w-24' : 'w-20 md:w-24 xl:w-80'}`}>
      {/* Keep overflow visible so active-dot glow never gets clipped */}
      <div className={`h-full mx-3 my-3 lux-panel overflow-visible flex flex-col ${isSidebarMinimized ? 'px-2' : 'px-2 xl:px-4'}`}>
      
      {/* Top section: Logo and Hub Trigger */}
      <div className={`shrink-0 flex flex-col items-center gap-5 pt-5 ${isSidebarMinimized ? '' : 'xl:items-start xl:px-6'}`}>
        <button
          type="button"
          onClick={() => navigate('/')}
          className={`cursor-interactive select-none text-champagne font-display font-medium tracking-wide uppercase hover:text-champagne-light transition-colors focus:outline-none ${isSidebarMinimized ? 'w-full flex justify-center text-center text-lg tracking-[0.22em]' : 'text-2xl hidden xl:block text-left'}`}
          aria-label="Go to overview"
        >
          {isSidebarMinimized ? 'DBM' : <>The Dubai<br />Mall</>}
          {!isSidebarMinimized ? (
            <div className="mt-3 lux-hairline w-40 opacity-70 hidden xl:block" />
          ) : null}
        </button>
        <button
          type="button"
          onClick={() => navigate('/')}
          className={`cursor-interactive text-champagne font-display text-2xl hover:text-champagne-light transition-colors focus:outline-none ${isSidebarMinimized ? 'hidden' : 'xl:hidden text-center w-full'}`}
          aria-label="Go to overview"
        >
          DUBAI
        </button>
        
        <div className={`flex items-center ${isSidebarMinimized ? '-gap-2' : 'gap-3'}`}>
          <button 
            onClick={toggleSectionHub}
            className={`cursor-interactive flex items-center justify-center rounded-full hover:bg-carbon/70 transition-colors text-platinum hover:text-champagne group border border-transparent hover:border-graphite/60 ${isSidebarMinimized ? 'w-10 h-10' : 'w-11 h-11'}`}
            aria-label="Open section hub"
            title="Overview"
          >
            <Grid size={24} />
            {!isSidebarMinimized && <span className="hidden xl:block text-label tracking-wide group-hover:text-champagne transition-colors">Overview</span>}
          </button>

          <button
            onClick={toggleSidebar}
            className={`cursor-interactive hidden xl:flex items-center justify-center rounded-full hover:bg-carbon/70 transition-colors text-platinum/70 hover:text-platinum border border-transparent hover:border-graphite/60 ${isSidebarMinimized ? 'w-10 h-10' : 'w-11 h-11'}`}
            aria-label={isSidebarMinimized ? 'Expand sidebar' : 'Minimize sidebar'}
            title={isSidebarMinimized ? 'Expand' : 'Collapse'}
          >
            {isSidebarMinimized ? <PanelLeftOpen size={20} /> : <PanelLeftClose size={20} />}
          </button>
        </div>
      </div>

      {/* Middle section: Dot Indicators */}
      <div className={`relative flex-1 min-h-0 -mt-5 mb-5 px-2 ${isSidebarMinimized ? '' : 'xl:px-8'}`}>
        {/* Fade overlays sit BEHIND dots/text (so nothing gets clipped/hidden). */}
        <div className="absolute top-0 left-0 right-0 h-10 bg-gradient-to-b from-obsidian/85 to-transparent pointer-events-none z-0" />
        <div className="absolute bottom-0 left-0 right-0 h-10 bg-gradient-to-t from-obsidian/85 to-transparent pointer-events-none z-0" />

        <div className={`h-full overflow-y-auto overflow-x-visible overscroll-contain hide-scrollbar flex flex-col items-center gap-5 relative py-8 ${isSidebarMinimized ? '' : 'xl:items-start'}`}>
        {SECTIONS.map((section) => (
          <button
            key={section.id}
            type="button"
            className="cursor-interactive relative group flex items-center focus:outline-none z-10"
            onClick={() => handleDotClick(section.id)}
            aria-label={`Go to ${section.label}`}
          >
            <div className="absolute -inset-y-3 -inset-x-4 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-medium bg-[radial-gradient(90px_44px_at_30%_50%,rgba(201,168,76,0.18),transparent_72%)]" />

            <div className={`w-3 h-3 rounded-full transition-all duration-medium relative z-10 ${activeSection === section.id ? 'bg-champagne scale-125' : 'bg-graphite group-hover:bg-mist'}`} />
            
            {activeSection === section.id && (
              <motion.div 
                layoutId="activeDot"
                className="absolute w-3 h-3 rounded-full bg-champagne blur-sm z-0"
                transition={{ ease: "easeInOut", duration: 0.3 }}
              />
            )}
            
            {!isSidebarMinimized && (
              <span className={`hidden xl:block ml-6 text-label transition-colors duration-fast ${activeSection === section.id ? 'text-champagne' : 'text-mist group-hover:text-platinum'}`}>
                {section.label}
              </span>
            )}

            {/* Tooltip for small screens or minimized state */}
            <div className={`absolute left-10 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity bg-obsidian/85 backdrop-blur-md border border-graphite/60 text-platinum text-xs px-3 py-2 rounded whitespace-nowrap z-20 ${!isSidebarMinimized ? 'xl:hidden' : ''}`}>
              {section.label}
            </div>
          </button>
        ))}
        {/* Connecting line */}
        <div className={`absolute left-1/2 top-0 bottom-0 w-[1px] bg-[linear-gradient(180deg,transparent,rgba(255,255,255,0.08),transparent)] -z-10 ${isSidebarMinimized ? '-translate-x-1/2' : '-translate-x-1/2 xl:left-0 xl:translate-x-[6px]'}`} />
        </div>
      </div>

      {/* Bottom section: CTAs */}
      <div className={`shrink-0 flex flex-col items-center gap-4 pb-6 ${isSidebarMinimized ? '' : 'xl:items-stretch xl:px-6'}`}>
        {CTAS.map((cta, i) => (
          <React.Fragment key={i}>
            {!isSidebarMinimized ? (
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => navigate(cta.path)}
                className="cursor-interactive hidden xl:flex items-center justify-between w-full py-4 px-5 rounded-md border border-graphite/50 bg-obsidian/50 hover:bg-carbon/60 hover:border-champagne/25 transition-all group overflow-hidden relative"
              >
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-medium pointer-events-none">
                  <span className="absolute -inset-x-12 inset-y-0 bg-[linear-gradient(110deg,transparent_0%,rgba(201,168,76,0.14)_18%,transparent_36%)] translate-x-[-30%] group-hover:translate-x-[30%] transition-transform duration-[900ms] ease-dramatic" />
                </span>
                <span className="text-label text-mist group-hover:text-platinum relative z-10">{cta.label}</span>
                <ChevronRight size={16} className="text-graphite group-hover:text-champagne transition-colors relative z-10" />
              </motion.button>
            ) : null}
          </React.Fragment>
        ))}
        
        {/* Mobile / Minimized CTA representation */}
        <div className={`flex flex-col gap-4 ${!isSidebarMinimized ? 'xl:hidden' : ''}`}>
          {CTAS.map((cta, i) => (
            <button key={i} onClick={() => navigate(cta.path)} className="cursor-interactive w-12 h-12 rounded-full bg-carbon/70 border border-graphite/60 text-platinum flex items-center justify-center hover:bg-graphite hover:text-champagne transition-all group relative">
              <ChevronRight size={20} />
              <div className="absolute left-14 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity bg-obsidian/85 backdrop-blur-md border border-graphite/60 text-platinum text-xs px-3 py-2 rounded whitespace-nowrap z-20">
                {cta.label}
              </div>
            </button>
          ))}
        </div>
      </div>
      </div>
    </nav>
  )
}
