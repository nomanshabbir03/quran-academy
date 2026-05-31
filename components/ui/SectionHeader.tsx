'use client'

import type { ReactNode } from 'react'

import OrnamentDivider from '@/components/ui/OrnamentDivider'

interface SectionHeaderProps {
  tag: string
  title: ReactNode
  subtitle?: string
  dark?: boolean
  centered?: boolean
}

export default function SectionHeader({
  tag,
  title,
  subtitle,
  dark = false,
  centered = true,
}: SectionHeaderProps) {
  return (
    <div className={centered ? 'text-center' : ''}>
      <OrnamentDivider />
      <p
        className="font-body text-[11px] font-bold uppercase tracking-[2px] mb-2.5"
        style={{ color: dark ? 'var(--gold-light)' : 'var(--gold)' }}
      >
        {tag}
      </p>
      <h2
        className="font-heading font-bold leading-[1.2] mb-3.5"
        style={{
          fontSize: 'clamp(28px, 3.8vw, 44px)',
          color: dark ? 'var(--cream)' : 'var(--ink)',
        }}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className="font-body text-[15px] font-light leading-[1.78] max-w-[560px] mx-auto"
          style={{ color: dark ? 'rgba(249,244,236,0.55)' : 'var(--muted)' }}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
