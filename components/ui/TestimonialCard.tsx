'use client'

import { useState } from 'react'

interface TestimonialCardProps {
  quote: string
  stars: number
  initials: string
  name: string
  location: string
  avatarBg: string
  avatarColor: string
  featured: boolean
}

export default function TestimonialCard({
  quote,
  stars,
  initials,
  name,
  location,
  avatarBg,
  avatarColor,
  featured,
}: TestimonialCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <article
      className="relative rounded-sm px-6 py-6"
      style={{
        background: featured ? 'var(--cream)' : 'white',
        border: featured
          ? '2px solid rgba(184,137,42,0.3)'
          : '1px solid var(--parchment)',
        transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
        borderColor: isHovered
          ? 'rgba(184,137,42,0.28)'
          : featured
          ? 'rgba(184,137,42,0.3)'
          : 'var(--parchment)',
        boxShadow: isHovered
          ? '0 12px 36px rgba(184,137,42,0.07)'
          : 'none',
        transition: 'all 250ms ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <span
        className="absolute right-[18px] top-[16px] select-none 
          font-heading text-[50px] font-bold leading-none"
        style={{ color: 'rgba(184,137,42,0.07)' }}
        aria-hidden="true"
      >
        &ldquo;
      </span>

      <div
        className="mb-3 text-[12.5px] tracking-[3px]"
        style={{ color: 'var(--gold)' }}
      >
        {'★'.repeat(stars)}
      </div>

      <p
        className="mb-4 font-heading text-[13.5px] italic 
          leading-[1.75]"
        style={{ color: 'var(--muted)' }}
      >
        {quote}
      </p>

      <div className="flex items-center gap-2.5">
        <div
          className="grid h-[40px] w-[40px] shrink-0 
            place-items-center rounded-full font-body 
            text-[13px] font-bold"
          style={{ background: avatarBg, color: avatarColor }}
        >
          {initials}
        </div>

        <div>
          <div
            className="font-body text-[13.5px] font-bold"
            style={{ color: 'var(--ink)' }}
          >
            {name}
          </div>
          <div
            className="font-body text-[11.5px]"
            style={{ color: 'rgba(136,146,164,0.9)' }}
          >
            📍 {location}
          </div>
        </div>
      </div>
    </article>
  )
}
