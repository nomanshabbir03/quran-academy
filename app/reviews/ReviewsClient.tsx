"use client"

import OrnamentDivider from '@/components/ui/OrnamentDivider'
import TestimonialCard from '@/components/ui/TestimonialCard'

const allTestimonials = [
  {
    id: 1,
    stars: 5,
    quote: 'My daughter went from knowing nothing to reading fluently in 4 months. The tutor is so patient and encouraging. Absolute best decision we made.',
    initials: 'SA',
    name: 'Sister Aisha M.',
    location: 'Birmingham, UK',
    avatarBg: '#E6F4ED',
    avatarColor: '#1A6B3C',
    featured: true,
  },
  {
    id: 2,
    stars: 5,
    quote: "Evening slots around school pickup — perfect. My son has memorised 5 Juz in under a year. SubhanAllah, we couldn't be prouder.",
    initials: 'MK',
    name: 'Brother Mohammed',
    location: 'Bradford, UK',
    avatarBg: '#EEF2FF',
    avatarColor: '#3B4ED8',
    featured: false,
  },
  {
    id: 3,
    stars: 5,
    quote: 'Living in Dubai, I struggled to find quality teachers. Noor Academy solved everything. My kids love their sessions — truly excellent tutors.',
    initials: 'HM',
    name: 'Hind Al-Mansouri',
    location: 'Dubai, UAE',
    avatarBg: '#FFF3CD',
    avatarColor: '#856404',
    featured: false,
  },
  {
    id: 4,
    stars: 5,
    quote: 'I was an adult beginner — felt nervous at first. The tutor made me feel so welcome. Within 6 months I was reading the Quran independently. Incredible.',
    initials: 'FR',
    name: 'Fatima R.',
    location: 'London, UK',
    avatarBg: '#FCE4EC',
    avatarColor: '#BE123C',
    featured: false,
  },
  {
    id: 5,
    stars: 5,
    quote: "We're in Toronto and finding a good Quran teacher locally was nearly impossible. Noor Academy is everything we needed — flexible, professional, caring.",
    initials: 'ZA',
    name: 'Zara Anjum',
    location: 'Toronto, Canada',
    avatarBg: '#E8F5E9',
    avatarColor: '#1A6B3C',
    featured: false,
  },
  {
    id: 6,
    stars: 5,
    quote: 'The monthly progress reports are outstanding. I always know exactly what my children are learning. The transparency builds enormous trust as a parent.',
    initials: 'NU',
    name: 'Mrs. N. Umar',
    location: 'Manchester, UK',
    avatarBg: '#EDE7F6',
    avatarColor: '#7C3AED',
    featured: false,
  },
]

function ReviewsHero() {
  return (
    <section style={{
      background: 'var(--forest)',
      minHeight: '40vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
      padding: '80px 5% 64px',
      textAlign: 'center',
    }}>
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cg fill='none' stroke='%23B8892A' stroke-width='0.9' opacity='0.07'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z'/%3E%3Cpath d='M30 10 L50 30 L30 50 L10 30 Z'/%3E%3Ccircle cx='30' cy='30' r='8'/%3E%3C/g%3E%3C/svg%3E\")",
        pointerEvents: 'none', zIndex: 0,
      }}/>
      <div style={{
        position: 'relative', zIndex: 1,
        textAlign: 'center',
        maxWidth: '720px',
        margin: '0 auto',
      }}>
        <OrnamentDivider />
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '11px', fontWeight: 700,
          letterSpacing: '2px',
          textTransform: 'uppercase',
          color: 'var(--gold-light)',
          marginBottom: '10px',
        }}>
          Student Stories
        </p>
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(36px, 5vw, 52px)',
          fontWeight: 700,
          color: 'var(--cream)',
          lineHeight: 1.2,
          marginBottom: '16px',
        }}>
          What Families <span style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Say About Us</span>
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '16px',
          fontWeight: 300,
          color: 'rgba(249,244,236,0.55)',
          lineHeight: 1.78,
          maxWidth: '580px',
          margin: '0 auto',
        }}>
          Real words from real families across the UK, Gulf, Canada, Australia and beyond. These are their stories.
        </p>
      </div>
    </section>
  )
}

export default function ReviewsClient() {
  return (
    <>
      <ReviewsHero />

      <section style={{ background: 'var(--cream-warm)', padding: '80px 5%' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px] mb-16">
            {allTestimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial.id}
                quote={testimonial.quote}
                stars={testimonial.stars}
                initials={testimonial.initials}
                name={testimonial.name}
                location={testimonial.location}
                avatarBg={testimonial.avatarBg}
                avatarColor={testimonial.avatarColor}
                featured={testimonial.featured}
              />
            ))}
          </div>

          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '32px', color: 'var(--gold)', letterSpacing: '4px', marginBottom: '8px' }}>
              ★★★★★
            </div>
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '36px',
              fontWeight: 700,
              color: 'var(--ink)',
              marginBottom: '6px',
              lineHeight: 1,
            }}>
              4.9 out of 5
            </p>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              fontWeight: 300,
              color: 'var(--muted)',
            }}>
              Based on 500+ family reviews across the UK, Gulf, and worldwide
            </p>
          </div>
        </div>
      </section>
    </>
  )
}