import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import OrnamentDivider from '@/components/ui/OrnamentDivider'
import FeaturesRow from '@/components/sections/FeaturesRow'
import WhyChooseUs from '@/components/sections/WhyChooseUs'
import ParentConcerns from '@/components/sections/ParentConcerns'
import Testimonials from '@/components/sections/Testimonials'

export const metadata = {
  title: 'About Us — Noor Academy',
  description: 'Learn about Noor Academy, our mission, our scholars, and why families trust us for Quran education.',
}

function AboutHero() {
  return (
    <section
      style={{
        background: 'var(--forest)',
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '80px 5% 64px',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cg fill='none' stroke='%23B8892A' stroke-width='0.9' opacity='0.07'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z'/%3E%3Cpath d='M30 10 L50 30 L30 50 L10 30 Z'/%3E%3Ccircle cx='30' cy='30' r='8'/%3E%3C/g%3E%3C/svg%3E\")",
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: '35%',
          opacity: 0.1,
          pointerEvents: 'none',
          zIndex: 0,
        }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 420 520" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g stroke="var(--gold)" strokeWidth="1.2">
            <path d="M210 24 L356 108 L356 272 L210 356 L64 272 L64 108 Z" />
            <path d="M210 72 L312 130 L312 250 L210 308 L108 250 L108 130 Z" opacity="0.7" />
            <path d="M210 120 L268 154 L268 226 L210 260 L152 226 L152 154 Z" opacity="0.55" />
            <circle cx="210" cy="190" r="18" opacity="0.55" />
          </g>
        </svg>
      </div>

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          maxWidth: '680px',
        }}
      >
        <OrnamentDivider />

        <p
          style={{
            fontFamily: 'var(--font-body)',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '2px',
            textTransform: 'uppercase',
            color: 'var(--gold-light)',
            marginBottom: '10px',
          }}
        >
          About Noor Academy
        </p>

        <h1
          style={{
            fontFamily: 'var(--font-heading)',
            fontSize: 'clamp(36px, 5vw, 52px)',
            fontWeight: 700,
            color: 'var(--cream)',
            lineHeight: 1.2,
            marginBottom: '20px',
          }}
        >
          Authentic Islamic Education for <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Every Muslim</em>
        </h1>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', fontWeight: 300, color: 'rgba(249,244,236,0.65)', lineHeight: 1.8, marginBottom: '16px', maxWidth: '580px' }}>
          Noor Academy was founded in 2016 with a single mission: to make authentic, Ijazah-certified Quran and Islamic education accessible to every Muslim family — regardless of where they live in the world.
        </p>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', fontWeight: 300, color: 'rgba(249,244,236,0.65)', lineHeight: 1.8, marginBottom: '32px', maxWidth: '580px' }}>
          Every tutor at Noor Academy holds a verified Ijazah — a direct chain of Quranic transmission going back to the Prophet Muhammad ﷺ. We are not just another online platform. We are a community of scholars and families united by a love of the Quran.
        </p>

        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>500+</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 300, color: 'rgba(249,244,236,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Families Taught</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>8+</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 300, color: 'rgba(249,244,236,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Years of Excellence</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '36px', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>20+</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 300, color: 'rgba(249,244,236,0.5)', textTransform: 'uppercase', letterSpacing: '1px' }}>Countries Served</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <AboutHero />
      <FeaturesRow />
      <WhyChooseUs />
      <ParentConcerns />
      <Testimonials />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
