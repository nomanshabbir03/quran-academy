import Navbar from '@/components/layout/Navbar'
import Faq from '@/components/sections/Faq'
import Footer from '@/components/layout/Footer'
import FloatingButtons from '@/components/layout/FloatingButtons'

export const metadata = {
  title: 'FAQ — Noor Academy',
  description: "Frequently asked questions about Noor Academy's Quran and Islamic education courses, pricing, tutors, and free trial.",
}

export default function FaqPage() {
  return (
    <main>
      <Navbar />
      <Faq />
      <Footer />
      <FloatingButtons />
    </main>
  )
}
