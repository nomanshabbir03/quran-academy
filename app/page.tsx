import FloatingButtons from "@/components/layout/FloatingButtons";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import TrustBar from "@/components/layout/TrustBar";
import Contact from "@/components/sections/Contact";
import Courses from "@/components/sections/Courses";
import FeaturesRow from "@/components/sections/FeaturesRow";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import ParentConcerns from "@/components/sections/ParentConcerns";
import Pricing from "@/components/sections/Pricing";
import StatsBar from "@/components/sections/StatsBar";
import StudentVideos from "@/components/sections/StudentVideos";
import Testimonials from "@/components/sections/Testimonials";
import TrialBanner from "@/components/sections/TrialBanner";
import WhyChooseUs from "@/components/sections/WhyChooseUs";

export default function Home() {
  return (
    <main>
      <TrustBar />
      <Navbar />
      <Hero />
      <StatsBar />
      <FeaturesRow />
      <HowItWorks />
      <Courses />
      <StudentVideos />
      <WhyChooseUs />
      <ParentConcerns />
      <TrialBanner />
      <Testimonials />
      <Pricing />
      <Contact />
      <Footer />
      <FloatingButtons />
    </main>
  );
}
