import React, { useEffect } from 'react'
import ModuleShell from '../ui/ModuleShell'
import dubaiVideo from '../../assets/dubai.mp4'
import heroPoster from '../../assets/hero.png'

export default function VenueModule() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <ModuleShell
      eyebrow="Venue Module"
      title="Venue"
      accent="Specifications"
      subtitle="Designed to host everything from corporate keynotes to high-volume fan events. Flexible spaces, production support, and foot traffic you can feel."
      video={dubaiVideo}
      poster={heroPoster}
      stats={[
        { value: 'Configurable', label: 'Layouts' },
        { value: 'A/V‑ready', label: 'Tech + Rigging' },
        { value: 'Crowd‑safe', label: 'Flow + Security' },
        { value: 'Turn‑key', label: 'Ops Support' },
      ]}
      bullets={[
        'Multiple venue styles: show-floor, theater, ballroom, and activation zones.',
        'Built-in power, data, and lighting considerations for fast builds.',
        'Load-in planning optimized for minimal disruption to guest experience.',
        'Packages available for staffing, ticketing, and sponsor placement.',
      ]}
      primaryCta={{
        label: 'Request technical specs',
        onClick: () => window.open('mailto:events@thedubaimall.com?subject=Venue%20Specs%20Request%20-%20The%20Dubai%20Mall', '_self'),
      }}
      secondaryCta={{
        label: 'Request event dates',
        onClick: () => window.location.assign('#/events-module'),
      }}
    />
  )
}
