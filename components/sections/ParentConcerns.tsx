"use client";

import { useState } from "react";

import OrnamentDivider from "@/components/ui/OrnamentDivider";

const concerns = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="rgba(184,137,42,0.7)"
        strokeWidth="1.5"
        style={{ width: 36, height: 36, marginBottom: 14, display: "block" }}
        aria-hidden="true"
      >
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    heading: "My Child's Safety",
    intro:
      "Every parent's first concern when enrolling for online classes. We've built our entire system around child safety.",
    bullets: [
      "<strong>All sessions recorded</strong> — parents can review any class at any time, without notice.",
      "<strong>Parents may sit in</strong> on any session, whenever they wish — fully open policy.",
      "<strong>Background-checked tutors</strong> — every tutor vetted before joining our team.",
    ],
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="rgba(184,137,42,0.7)"
        strokeWidth="1.5"
        style={{ width: 36, height: 36, marginBottom: 14, display: "block" }}
        aria-hidden="true"
      >
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
    heading: "Real, Visible Progress",
    intro:
      "You're investing your family's time and money. You deserve clear, honest progress you can actually see.",
    bullets: [
      "<strong>Monthly written reports</strong> — detailed, honest progress updates every single month.",
      "<strong>Post-session feedback</strong> — you know exactly what was covered after every class.",
      "<strong>Milestone certificates</strong> issued at every major learning achievement.",
    ],
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="rgba(184,137,42,0.7)"
        strokeWidth="1.5"
        style={{ width: 36, height: 36, marginBottom: 14, display: "block" }}
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    heading: "Fitting Into Family Life",
    intro:
      "Between school, work, and everything in between — Islamic education should add joy, not stress.",
    bullets: [
      "<strong>Sessions 6am–10pm UK time</strong> — weekdays and weekends, every day of the week.",
      "<strong>Reschedule with 24hrs notice</strong> — no penalties, no stress, no rigid rules.",
      "<strong>Pause or adjust anytime</strong> — no long contracts, full flexibility always.",
    ],
  },
];

export default function ParentConcerns() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-24 px-[5%]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mx-auto mb-14 max-w-[560px] text-center">
          <OrnamentDivider />

          <span className="mb-2.5 block text-center font-body text-[11px] font-bold uppercase tracking-[2px] text-gold">
            What Parents Care About
          </span>

          <h2 className="mb-3.5 text-center font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-ink">
            We Address Every <em className="italic text-gold-light">Concern</em> You Have
          </h2>

          <p className="mx-auto mb-14 max-w-[560px] text-center font-body text-[15px] font-light leading-[1.78] text-muted">
            Three things every parent worries about — and exactly how Noor Academy solves each one.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[22px] sm:grid-cols-2 lg:grid-cols-3">
          {concerns.map((concern, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <article
                key={concern.heading}
                className="overflow-hidden rounded-sm border border-parchment transition-all duration-280"
                style={{
                  transform: isHovered ? "translateY(-4px)" : "translateY(0)",
                  boxShadow: isHovered ? "0 16px 48px rgba(184,137,42,0.08)" : "none",
                  borderColor: isHovered ? "rgba(184,137,42,0.25)" : "var(--parchment)",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div
                  className="relative overflow-hidden px-7 py-7"
                  style={{
                    background: "linear-gradient(135deg, var(--forest-mid) 0%, var(--forest) 100%)",
                  }}
                >
                  <div
                    className="pointer-events-none absolute inset-0 z-0"
                    style={{
                      backgroundImage:
                        'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\'%3E%3Cg fill=\'none\' stroke=\'%23B8892A\' stroke-width=\'0.9\' opacity=\'0.13\'%3E%3Cpath d=\'M30 0 L60 30 L30 60 L0 30 Z\'/%3E%3Cpath d=\'M30 10 L50 30 L30 50 L10 30 Z\'/%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'8\'/%3E%3Cpath d=\'M30 0 L30 60 M0 30 L60 30\'/%3E%3Cpath d=\'M10 10 L50 50 M50 10 L10 50\'/%3E%3C/g%3E%3C/svg%3E")',
                    }}
                  />

                  <div className="relative z-[1]">
                    {concern.icon}
                    <h3 className="mb-2.5 font-heading text-[21px] font-semibold leading-[1.3] text-cream">
                      {concern.heading}
                    </h3>
                    <p className="font-body text-[13px] font-light leading-[1.65]" style={{ color: "rgba(249,244,236,0.45)" }}>
                      {concern.intro}
                    </p>
                  </div>
                </div>

                <div className="bg-cream px-7 py-5">
                  {concern.bullets.map((bullet, bulletIndex) => {
                    const isLast = bulletIndex === concern.bullets.length - 1;

                    return (
                      <div key={bullet} className={`flex gap-[10px] ${isLast ? "mb-0" : "mb-2.5"}`}>
                        <span
                          className="mt-[1px] grid h-[18px] min-h-[18px] w-[18px] min-w-[18px] place-items-center rounded-full text-[9px] font-extrabold"
                          style={{ background: "rgba(184,137,42,0.12)", color: "var(--gold-dark)" }}
                        >
                          ✓
                        </span>
                        <p
                          className="font-body text-[13px] leading-[1.6] text-muted"
                          dangerouslySetInnerHTML={{ __html: bullet }}
                        />
                      </div>
                    );
                  })}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
