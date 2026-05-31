"use client";

import { useState } from "react";

import OrnamentDivider from "@/components/ui/OrnamentDivider";
import TestimonialCard from "@/components/ui/TestimonialCard";

const testimonials = [
  {
    id: 1,
    stars: 5,
    quote:
      "My daughter went from knowing nothing to reading fluently in 4 months. The tutor is so patient and encouraging. Absolute best decision we made.",
    initials: "SA",
    name: "Sister Aisha M.",
    location: "Birmingham, UK",
    avatarBg: "#E6F4ED",
    avatarColor: "#1A6B3C",
    featured: true,
  },
  {
    id: 2,
    stars: 5,
    quote:
      "Evening slots around school pickup — perfect. My son has memorised 5 Juz in under a year. SubhanAllah, we couldn't be prouder of him.",
    initials: "MK",
    name: "Brother Mohammed",
    location: "Bradford, UK",
    avatarBg: "#EEF2FF",
    avatarColor: "#3B4ED8",
    featured: false,
  },
  {
    id: 3,
    stars: 5,
    quote:
      "Living in Dubai, I struggled to find quality teachers. Noor Academy solved everything. My kids love their sessions — truly excellent tutors.",
    initials: "HM",
    name: "Hind Al-Mansouri",
    location: "Dubai, UAE",
    avatarBg: "#FFF3CD",
    avatarColor: "#856404",
    featured: false,
  },
  {
    id: 4,
    stars: 5,
    quote:
      "I was an adult beginner — felt nervous at first. The tutor made me feel so welcome. Within 6 months I was reading the Quran independently. Incredible.",
    initials: "FR",
    name: "Fatima R.",
    location: "London, UK",
    avatarBg: "#FCE4EC",
    avatarColor: "#BE123C",
    featured: false,
  },
  {
    id: 5,
    stars: 5,
    quote:
      "We're in Toronto and finding a good Quran teacher locally was nearly impossible. Noor Academy is everything we needed — flexible, professional, caring.",
    initials: "ZA",
    name: "Zara Anjum",
    location: "Toronto, Canada",
    avatarBg: "#E8F5E9",
    avatarColor: "#1A6B3C",
    featured: false,
  },
  {
    id: 6,
    stars: 5,
    quote:
      "The monthly progress reports are outstanding. I always know exactly what my children are learning. The transparency builds enormous trust as a parent.",
    initials: "NU",
    name: "Mrs. N. Umar",
    location: "Manchester, UK",
    avatarBg: "#EDE7F6",
    avatarColor: "#7C3AED",
    featured: false,
  },
];

export default function Testimonials() {
  const [showAll, setShowAll] = useState(false);

  const visibleTestimonials = showAll ? testimonials : testimonials.slice(0, 3);

  return (
    <section id="testimonials" className="bg-cream-warm py-24 px-[5%]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto mb-12 max-w-[520px] text-center">
          <OrnamentDivider />

          <div className="mb-2.5 font-body text-[11px] font-bold uppercase tracking-[2px] text-center text-gold">
            Parent & Student Reviews
          </div>

          <h2 className="mb-3.5 font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-ink text-center">
            Families Who Made the <em className="italic text-gold-light">Change</em>
          </h2>

          <p className="mx-auto max-w-[520px] text-center font-body text-[15px] font-light leading-[1.78] text-muted">
            Real words from real families across the UK, Gulf, and beyond.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
          {visibleTestimonials.map((testimonial) => (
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

        {testimonials.length > 3 ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className="cursor-pointer rounded-sm border px-8 py-3 font-body text-[12px] font-semibold uppercase tracking-[1.5px] transition-all duration-200"
              style={{
                border: "1.5px solid var(--forest-mid)",
                color: showAll ? "var(--cream)" : "var(--forest-mid)",
                background: showAll ? "var(--forest-mid)" : "transparent",
              }}
              onClick={() => setShowAll(!showAll)}
              onMouseEnter={(event) => {
                if (!showAll) {
                  event.currentTarget.style.background = "var(--forest-mid)";
                  event.currentTarget.style.color = "var(--cream)";
                }
              }}
              onMouseLeave={(event) => {
                if (!showAll) {
                  event.currentTarget.style.background = "transparent";
                  event.currentTarget.style.color = "var(--forest-mid)";
                }
              }}
            >
              {showAll ? "← Show Less" : "View More Reviews →"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
