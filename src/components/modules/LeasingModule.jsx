import React, { useEffect } from 'react'
import ModuleShell from '../ui/ModuleShell'
import dubaiVideo from '../../assets/dubai.mp4'
import heroPoster from '../../assets/hero.png'

export default function LeasingModule() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <ModuleShell
      eyebrow="Leasing Module"
      title="Leasing"
      accent="Options"
      subtitle="Four paths. One outcome: drive revenue with a space that feels inevitable. Flagships, luxury, specialty retail, food, and short-term pop-ups — matched to traffic, intent, and adjacency."
      video={dubaiVideo}
      poster={heroPoster}
      stats={[
        { value: 'Flagship', label: 'Destination Retail' },
        { value: 'Luxury', label: 'Premium Wing' },
        { value: 'F&B', label: 'Lifestyle Draw' },
        { value: 'Pop‑Up', label: 'Fast Launch' },
      ]}
      bullets={[
        'High-visibility frontage with tenant storytelling built into the journey.',
        'Flexible terms for seasonal concepts and limited-edition drops.',
        'Adjacency strategy designed for cross-shopping and dwell time.',
        'Dedicated support for openings, PR moments, and launch campaigns.',
      ]}
      primaryCta={{
        label: 'Request a leasing conversation',
        onClick: () => window.open('mailto:leasing@thedubaimall.com?subject=Leasing%20Inquiry%20-%20The%20Dubai%20Mall', '_self'),
      }}
      secondaryCta={{
        label: 'Explore sponsorships',
        onClick: () => window.location.assign('#/sponsorship-module'),
      }}
    />
  )
}
