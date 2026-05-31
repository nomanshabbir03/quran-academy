"use client";

import { useState } from "react";

import OrnamentDivider from "@/components/ui/OrnamentDivider";

const features = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--gold-light)"
        strokeWidth="1.8"
        style={{ width: 20, height: 20 }}
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    title: "Ijazah-Certified Scholars",
    desc: "Every tutor holds a verified Ijazah with a direct chain to the Prophet ﷺ.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--gold-light)"
        strokeWidth="1.8"
        style={{ width: 20, height: 20 }}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Flexible Worldwide Timings",
    desc: "Morning, evening, or weekends — we fit around your family anywhere in the world.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--gold-light)"
        strokeWidth="1.8"
        style={{ width: 20, height: 20 }}
        aria-hidden="true"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: "100% One-on-One",
    desc: "No group classes, ever. Every session is entirely private and focused on your child.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--gold-light)"
        strokeWidth="1.8"
        style={{ width: 20, height: 20 }}
        aria-hidden="true"
      >
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    title: "Official Certificates",
    desc: "Completion certificates issued at every milestone, recognised and signed by tutors.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--gold-light)"
        strokeWidth="1.8"
        style={{ width: 20, height: 20 }}
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: "Safe & Transparent",
    desc: "All sessions recorded. Parents may sit in at any time, without notice.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="var(--gold-light)"
        strokeWidth="1.8"
        style={{ width: 20, height: 20 }}
        aria-hidden="true"
      >
        <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
      </svg>
    ),
    title: "Online & Worldwide",
    desc: "Learn from anywhere via Zoom or Skype. All you need is an internet connection.",
  },
];

export default function WhyChooseUs() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 px-[5%]"
      style={{
        background: "linear-gradient(160deg, var(--forest-mid) 0%, var(--forest) 40%, var(--forest-deep) 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\'%3E%3Cg fill=\'none\' stroke=\'%23B8892A\' stroke-width=\'0.9\' opacity=\'0.1\'%3E%3Cpath d=\'M30 0 L60 30 L30 60 L0 30 Z\'/%3E%3Cpath d=\'M30 10 L50 30 L30 50 L10 30 Z\'/%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'8\'/%3E%3Cpath d=\'M30 0 L30 60 M0 30 L60 30\'/%3E%3Cpath d=\'M10 10 L50 50 M50 10 L10 50\'/%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <div className="relative z-[1] mx-auto max-w-[1280px]">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          <div>
            <OrnamentDivider />

            <span className="mb-2.5 block font-body text-[11px] font-bold uppercase tracking-[2px] text-gold-light">
              Why Choose Us
            </span>

            <h2 className="mb-4 font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-cream">
              Why Thousands of Families <em className="italic text-gold-light">Trust Us</em>
            </h2>

            <p
              className="mb-8 max-w-[440px] font-body text-[15px] font-light leading-[1.78]"
              style={{ color: "rgba(249,244,236,0.55)" }}
            >
              We are not just another online Quran platform. Every element of Noor Academy has been designed with Muslim families in mind — from tutor selection to session safety to monthly progress reports.
            </p>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-sm bg-gold py-3 px-7 font-body text-[12px] font-semibold uppercase tracking-[1.5px] text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              <span>Start Free Trial</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="grid grid-cols-1 gap-[14px] lg:grid-cols-2">
            {features.map((feature, index) => {
              const isHovered = hoveredIndex === index;

              return (
                <article
                  key={feature.title}
                  className="rounded-sm p-4"
                  style={{
                    background: isHovered ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderLeft: `3px solid ${isHovered ? "var(--gold-light)" : "var(--gold)"}`,
                    transform: isHovered ? "translateX(4px)" : "translateX(0)",
                    transition: "all 280ms ease",
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <span className="mb-2 block text-[20px]">{feature.icon}</span>
                  <h3 className="mb-1 font-body text-[13.5px] font-semibold leading-[1.3] text-cream">
                    {feature.title}
                  </h3>
                  <p
                    className="font-body text-[12px] font-light leading-[1.6]"
                    style={{ color: "rgba(249,244,236,0.45)" }}
                  >
                    {feature.desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
