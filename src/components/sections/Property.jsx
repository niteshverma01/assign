import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Plane, Car, Users, Calendar, Building, Snowflake, ShieldCheck } from 'lucide-react'
import useNavigationStore from '../../store/navigationStore'
import useIntersectionObserver from '../../hooks/useIntersectionObserver'
import AnimatedCounter from '../ui/AnimatedCounter'
import Card from '../ui/Card'
import Badge from '../ui/Badge'
import SmartImage from '../ui/SmartImage'
import SectionAtmosphere from '../ui/SectionAtmosphere'

// Custom Horizontal Bar Component
const StatBar = ({ label, value, percentage, color = "bg-champagne" }) => (
  <div className="mb-4">
    <div className="flex justify-between text-label text-mist mb-2 uppercase tracking-wide">
      <span>{label}</span>
      <span className="text-platinum">{value}</span>
    </div>
    <div className="w-full h-1.5 bg-graphite rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: `${percentage}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
        className={`h-full ${color}`}
      />
    </div>
  </div>
)

export default function Property() {
  const setActiveSection = useNavigationStore(state => state.setActiveSection)
  const [ref, isIntersecting] = useIntersectionObserver({ threshold: 0.1 })

  useEffect(() => {
    if (isIntersecting) {
      setActiveSection('property')
    }
  }, [isIntersecting, setActiveSection])

  return (
    <section id="property" ref={ref} className="relative bg-carbon text-platinum">
      <SectionAtmosphere accent="champagne" />
      <div className="w-full max-w-[1440px] mx-auto relative xl:pl-20">
        
        {/* Sub-beat A: Location */}
        <div className="flex flex-col lg:flex-row border-b border-graphite min-h-screen">
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-carbon/80 lg:border-r border-graphite relative overflow-hidden min-h-[50vh] lg:min-h-screen">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              <svg viewBox="0 0 400 400" className="w-full h-full overflow-visible">
                <defs>
                  <radialGradient id="mapGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="var(--color-electric)" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="var(--color-electric)" stopOpacity="0" />
                  </radialGradient>
                </defs>
                
                {/* Concentric Rings */}
                {[1, 2, 3].map((ring, i) => (
                  <motion.circle
                    key={i}
                    cx="200"
                    cy="200"
                    r={ring * 60}
                    fill="none"
                    stroke="var(--color-graphite)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                    initial={{ r: 0, opacity: 0 }}
                    whileInView={{ r: ring * 60, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: i * 0.3, ease: "easeOut" }}
                  />
                ))}
                
                {/* Ring Labels */}
                <motion.text x="200" y="130" fill="var(--color-mist)" fontSize="10" textAnchor="middle" opacity="0" whileInView={{ opacity: 1 }} transition={{ delay: 1 }} viewport={{ once: true }}>30 MIN</motion.text>
                <motion.text x="200" y="70" fill="var(--color-mist)" fontSize="10" textAnchor="middle" opacity="0" whileInView={{ opacity: 1 }} transition={{ delay: 1.3 }} viewport={{ once: true }}>60 MIN</motion.text>
                <motion.text x="200" y="10" fill="var(--color-mist)" fontSize="10" textAnchor="middle" opacity="0" whileInView={{ opacity: 1 }} transition={{ delay: 1.6 }} viewport={{ once: true }}>90 MIN</motion.text>

                {/* Base Map Points */}
                <motion.circle cx="200" cy="200" r="100" fill="url(#mapGlow)" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 2 }} viewport={{ once: true }} />
                
                {/* DXB Airport */}
                <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }}>
                  <circle cx="220" cy="180" r="4" fill="var(--color-mist)" />
                  <text x="230" y="184" fill="var(--color-mist)" fontSize="12" fontFamily="var(--font-body)">DXB Airport</text>
                </motion.g>

                {/* The Dubai Mall */}
                <motion.g initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }} viewport={{ once: true }}>
                  <circle cx="200" cy="200" r="6" fill="var(--color-champagne)" />
                  <circle cx="200" cy="200" r="12" fill="none" stroke="var(--color-champagne)" strokeWidth="2" className="animate-ping origin-center" />
                  <text x="215" y="215" fill="var(--color-champagne)" fontSize="14" fontWeight="bold" fontFamily="var(--font-body)">The Dubai Mall</text>
                </motion.g>
              </svg>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2 p-8 lg:p-16 xl:p-24 flex flex-col justify-center py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
              <span className="text-label text-champagne mb-4 block tracking-widest uppercase">Location</span>
              <h2 className="text-display text-section mb-6 leading-tight">AT THE CENTER<br />OF EVERYTHING</h2>
              <p className="text-body text-mist text-lg leading-relaxed mb-8">
                The Dubai Mall sits at the heart of Downtown Dubai — connected by world-class roads and transit — making it one of the most accessible destination retail platforms on the planet.
              </p>
              <div className="flex flex-wrap gap-3">
                <Badge className="bg-obsidian border-graphite text-platinum"><Plane size={14} className="mr-2 text-champagne" /> DXB Airport: ~15–20 min</Badge>
                <Badge className="bg-obsidian border-graphite text-platinum"><MapPin size={14} className="mr-2 text-champagne" /> Downtown Dubai adjacency</Badge>
                <Badge className="bg-obsidian border-graphite text-platinum"><Users size={14} className="mr-2 text-champagne" /> Global tourist magnet</Badge>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sub-beat B: Scale */}
        <div className="flex flex-col lg:flex-row border-b border-graphite min-h-screen">
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:border-r border-graphite relative overflow-hidden min-h-[50vh] lg:min-h-screen">
            <SmartImage
              src="https://images.unsplash.com/photo-1555529771-835f59fc5efe?auto=format&fit=crop&q=80&w=1600"
              alt="Mall Scale"
              fallbackLabel="Scale"
              className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-normal saturate-[1.05] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/10 to-transparent" />
          </div>
          
          <div className="w-full lg:w-1/2 p-8 lg:p-16 xl:p-24 flex flex-col justify-center py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
              <span className="text-label text-champagne mb-4 block tracking-widest uppercase">Scale</span>
              <h2 className="text-display text-section mb-6 leading-tight">A DESTINATION<br />AT SCALE</h2>
              
              <div className="mb-8">
                <AnimatedCounter value={530} suffix="+" label="STORES ACROSS 3 LEVELS" duration={2000} />
              </div>
              
              <div className="bg-obsidian border border-graphite p-6 rounded-sm mt-8">
                <div className="text-label text-mist mb-6 uppercase tracking-wide">Footprint Comparison</div>
                <StatBar label="The Dubai Mall" value="AT SCALE" percentage={100} color="bg-champagne" />
                <StatBar label="Vatican City" value="4.7M Sq Ft" percentage={48} color="bg-mist" />
                <StatBar label="Avg Big-Box Store" value="180K Sq Ft (× 32)" percentage={15} color="bg-mist" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sub-beat C: Demographics */}
        <div className="flex flex-col lg:flex-row border-b border-graphite min-h-screen">
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:border-r border-graphite relative overflow-hidden min-h-[50vh] lg:min-h-screen">
            <SmartImage
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1600"
              alt="Audience Demographics"
              fallbackLabel="Demographics"
              className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-normal saturate-[1.05] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/10 to-transparent" />
          </div>
          
          <div className="w-full lg:w-1/2 p-8 lg:p-16 xl:p-24 flex flex-col justify-center py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
              <span className="text-label text-champagne mb-4 block tracking-widest uppercase">Demographics</span>
              <h2 className="text-display text-section mb-8 leading-tight">YOUR AUDIENCE IS<br />ALREADY HERE</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
                <Card className="p-6 bg-obsidian flex flex-col items-center text-center">
                  <Plane size={24} className="text-champagne mb-4" />
                  <div className="text-2xl text-platinum font-medium mb-2">60%</div>
                  <div className="text-sm text-mist">of visitors are international or inbound tourists</div>
                </Card>
                <Card className="p-6 bg-obsidian flex flex-col items-center text-center">
                  <Car size={24} className="text-champagne mb-4" />
                  <div className="text-2xl text-platinum font-medium mb-2">$78,000</div>
                  <div className="text-sm text-mist">Median HHI — above-average spending</div>
                </Card>
                <Card className="p-6 bg-obsidian flex flex-col items-center text-center sm:col-span-2 md:col-span-1 lg:col-span-1">
                  <Users size={24} className="text-champagne mb-4" />
                  <div className="text-2xl text-platinum font-medium mb-2">40M+</div>
                  <div className="text-sm text-mist">visits/year — more than Disney World</div>
                </Card>
              </div>

              <div className="bg-obsidian border border-graphite p-6 rounded-sm">
                <div className="text-label text-mist mb-6 uppercase tracking-wide">Visitor Origins</div>
                <StatBar label="UAE Local" value="40%" percentage={40} color="bg-champagne" />
                <StatBar label="GCC Regional" value="35%" percentage={35} color="bg-electric" />
                <StatBar label="International" value="25%" percentage={25} color="bg-platinum" />
              </div>
            </motion.div>
          </div>
        </div>

        {/* Sub-beat D: Infrastructure */}
        <div className="flex flex-col lg:flex-row min-h-screen">
          <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:border-r border-graphite relative overflow-hidden min-h-[50vh] lg:min-h-screen">
            <SmartImage
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1600"
              alt="Business Infrastructure"
              fallbackLabel="Infrastructure"
              className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-normal saturate-[1.05] contrast-[1.05]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/10 to-transparent" />
          </div>
          
          <div className="w-full lg:w-1/2 p-8 lg:p-16 xl:p-24 flex flex-col justify-center py-16 lg:py-24">
            <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-100px" }} transition={{ duration: 0.8 }}>
              <span className="text-label text-champagne mb-4 block tracking-widest uppercase">Infrastructure</span>
              <h2 className="text-display text-section mb-8 leading-tight">BUILT FOR<br />BUSINESS</h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <Car size={20} />, label: '12,750 free parking spaces' },
                  { icon: <Building size={20} />, label: '2 hotels on-site (Radisson Blu, JW Marriott)' },
                  { icon: <MapPin size={20} />, label: 'Light rail station on property' },
                  { icon: <Calendar size={20} />, label: '30+ years of operational excellence' },
                  { icon: <Snowflake size={20} />, label: 'Year-round climate-controlled environment' },
                  { icon: <ShieldCheck size={20} />, label: '100% occupancy in premium zones' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-4 border border-graphite bg-obsidian rounded-sm">
                    <div className="text-champagne">{item.icon}</div>
                    <div className="text-mist text-sm">{item.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  )
}
