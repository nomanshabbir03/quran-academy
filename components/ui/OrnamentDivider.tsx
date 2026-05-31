'use client'

export default function OrnamentDivider() {
  return (
    <div className="flex items-center justify-center gap-3 mb-3">
      <div
        className="h-px w-12"
        style={{ background: 'var(--gold)', opacity: 0.6 }}
      />
      <div
        className="h-1.5 w-1.5 rotate-45"
        style={{ background: 'var(--gold)' }}
      />
      <div
        className="h-px w-12"
        style={{ background: 'var(--gold)', opacity: 0.6 }}
      />
    </div>
  )
}
