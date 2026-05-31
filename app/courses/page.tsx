import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import OrnamentDivider from '@/components/ui/OrnamentDivider'
import Courses from '@/components/sections/Courses'
import TrialBanner from '@/components/sections/TrialBanner'
import Contact from '@/components/sections/Contact'

export const metadata = {
  title: 'All Courses — Noor Academy',
  description: 'Browse all Quran and Islamic education courses at Noor Academy. From beginners to advanced — one-on-one live classes for all ages.',
}

function CoursesHero() {
  return (
    <section
      style={{
        background: 'var(--forest)',
        minHeight: '40vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '80px 5% 64px',
        textAlign: 'center',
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

      <div style={{ position: 'relative', zIndex: 1, maxWidth: '700px', margin: '0 auto' }}>
        <OrnamentDivider />

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--gold-light)', marginBottom: '10px' }}>
          All Programmes
        </p>

        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(36px, 5vw, 52px)', fontWeight: 700, color: 'var(--cream)', lineHeight: 1.2, marginBottom: '16px' }}>
          All Our <em style={{ fontStyle: 'italic', color: 'var(--gold-light)' }}>Courses</em>
        </h1>

        <p style={{ fontFamily: 'var(--font-body)', fontSize: '16px', fontWeight: 300, color: 'rgba(249,244,236,0.55)', lineHeight: 1.78, maxWidth: '580px', margin: '0 auto' }}>
          From complete beginners to advanced scholars — one-on-one live classes for every Muslim at every stage of their journey.
        </p>
      </div>
    </section>
  )
}

export default function CoursesPage() {
  return (
    <main>
      <Navbar />
      <CoursesHero />
      <Courses />
      <TrialBanner />
      <Contact />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
