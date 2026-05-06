import React, { useEffect } from 'react'
import ModuleShell from '../ui/ModuleShell'
import dubaiVideo from '../../assets/dubai.mp4'
import heroPoster from '../../assets/hero.png'

export default function EventsModule() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <ModuleShell
      eyebrow="Events Module"
      title="Events"
      accent="Platform"
      subtitle="A destination that behaves like a broadcast channel: concerts, product reveals, creator moments, conventions, and seasonal spectacles — engineered to drive foot traffic and brand heat."
      video={dubaiVideo}
      poster={heroPoster}
      stats={[
        { value: 'Year‑round', label: 'Programming' },
        { value: 'Multi‑venue', label: 'Booking Options' },
        { value: 'Turn‑key', label: 'Production Support' },
        { value: 'High‑reach', label: 'Press + Social' },
      ]}
      bullets={[
        'Concert‑ready staging and crowd flow designed for peak-volume moments.',
        'Sponsor inventory embedded in high-traffic paths and experiential zones.',
        'Brand activations that convert attention into footfall — not just impressions.',
        'Flexible load‑in / load‑out windows for fast turnarounds.',
      ]}
      primaryCta={{
        label: 'Request dates & availability',
        onClick: () => window.open('mailto:leasing@thedubaimall.com?subject=Events%20Inquiry%20-%20The%20Dubai%20Mall', '_self'),
      }}
      secondaryCta={{
        label: 'View venue options',
        onClick: () => window.location.assign('#/venue-module'),
      }}
    />
  )
}
