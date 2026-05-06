import React, { useEffect } from 'react'
import ModuleShell from '../ui/ModuleShell'
import dubaiVideo from '../../assets/dubai.mp4'
import heroPoster from '../../assets/hero.png'

export default function SponsorshipModule() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <ModuleShell
      eyebrow="Sponsorship Module"
      title="Partnership"
      accent="Opportunities"
      subtitle="Own a moment inside a destination that behaves like a media channel. From premium naming rights to social-first activations — build culture, not just media."
      video={dubaiVideo}
      poster={heroPoster}
      stats={[
        { value: 'Always‑on', label: 'Inventory' },
        { value: 'Tiered', label: 'Packages' },
        { value: 'High‑intent', label: 'Audience' },
        { value: 'Measurable', label: 'Outcomes' },
      ]}
      bullets={[
        'Premium placements in the highest-density circulation zones.',
        'Event-linked sponsorships that spike demand and press coverage.',
        'Co-branded experiences designed for UGC and repeat visitation.',
        'Flexible creative with fast production timelines.',
      ]}
      primaryCta={{
        label: 'Get partnership tiers',
        onClick: () => window.open('mailto:partnerships@thedubaimall.com?subject=Sponsorship%20Inquiry%20-%20The%20Dubai%20Mall', '_self'),
      }}
      secondaryCta={{
        label: 'Explore leasing paths',
        onClick: () => window.location.assign('#/leasing-module'),
      }}
    />
  )
}
