import React, { Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import useNavigationStore from './store/navigationStore'
import SideNav from './components/nav/SideNav'
import SectionHub from './components/nav/SectionHub'
import SplashScreen from './components/ui/SplashScreen'
import CustomCursor from './components/ui/CustomCursor'
import CinematicBackdrop from './components/ui/CinematicBackdrop'
import Arrival from './components/sections/Arrival'
import Property from './components/sections/Property'
import Retail from './components/sections/Retail'
import Luxury from './components/sections/Luxury'
import Dining from './components/sections/Dining'
import Attractions from './components/sections/Attractions'
import Events from './components/sections/Events'

const EventsModule = React.lazy(() => import('./components/modules/EventsModule'))
const SponsorshipModule = React.lazy(() => import('./components/modules/SponsorshipModule'))
const LeasingModule = React.lazy(() => import('./components/modules/LeasingModule'))
const VenueModule = React.lazy(() => import('./components/modules/VenueModule'))

function Home() {
  return (
    <div className="w-full">
      <Arrival />
      <Property />
      <Retail />
      <Luxury />
      <Dining />
      <Attractions />
      <Events />
    </div>
  )
}

function Fallback() {
  return (
    <div className="flex items-center justify-center h-screen bg-obsidian text-champagne font-display text-2xl uppercase tracking-widest">
      Loading...
    </div>
  )
}

export default function App() {
  const { isSidebarMinimized } = useNavigationStore()
  const location = useLocation()

  return (
    <div className="w-full min-h-screen bg-obsidian text-platinum overflow-x-hidden flex">
      <SplashScreen />
      <CustomCursor />
      <CinematicBackdrop />
      <SideNav />
      <SectionHub />
      
      {/* Global Wrapper that adjusts padding based on sidebar state */}
      <main className={`w-full transition-all duration-300 pl-20 md:pl-24 ${isSidebarMinimized ? '' : 'xl:pl-80'}`}>
        <AnimatePresence mode="wait" initial={false}>
          <Suspense fallback={<Fallback />}>
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, filter: 'blur(10px)' }}
              animate={{ opacity: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, filter: 'blur(10px)' }}
              transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            >
              <Routes location={location}>
                <Route path="/" element={<Home />} />
                <Route path="/events-module" element={<EventsModule />} />
                <Route path="/sponsorship-module" element={<SponsorshipModule />} />
                <Route path="/leasing-module" element={<LeasingModule />} />
                <Route path="/venue-module" element={<VenueModule />} />
              </Routes>
            </motion.div>
          </Suspense>
        </AnimatePresence>
      </main>
    </div>
  )
}
