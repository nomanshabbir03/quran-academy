import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'
import TrialBanner from '@/components/sections/TrialBanner'
import ReviewsClient from './ReviewsClient'

export const metadata = {
  title: 'Reviews — Noor Academy',
  description: 'Read reviews from hundreds of families who have learned Quran and Islamic studies with Noor Academy.',
}

export default function ReviewsPage() {
  return (
    <main>
      <Navbar />
      <ReviewsClient />
      <TrialBanner />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
