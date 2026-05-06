import React from 'react'

export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyles = "group relative overflow-hidden px-8 py-4 rounded-sm font-body text-label tracking-wide uppercase transition-all duration-medium inline-flex items-center justify-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-champagne/60 focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
  
  const variants = {
    primary: "bg-champagne text-obsidian hover:bg-champagne-light hover:scale-[1.02]",
    secondary: "border border-champagne text-champagne hover:bg-champagne/10",
    ghost: "text-mist hover:text-platinum border border-transparent hover:border-graphite hover:bg-carbon/60",
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-medium pointer-events-none">
        <span className="absolute -inset-x-12 inset-y-0 bg-[linear-gradient(110deg,transparent_0%,rgba(255,255,255,0.14)_18%,transparent_36%)] translate-x-[-30%] group-hover:translate-x-[30%] transition-transform duration-[900ms] ease-dramatic" />
      </span>
      <span className="relative z-10">{children}</span>
    </button>
  )
}
