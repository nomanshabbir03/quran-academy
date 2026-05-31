"use client";

import { useState } from "react";

import OrnamentDivider from "@/components/ui/OrnamentDivider";

const studentVideos = [
  {
    avatarInitials: "MA",
    avatarBg: "#E6F4ED",
    avatarColor: "#1A6B3C",
    duration: "▶ 1:24",
    studentName: "Muhammad Al-Rashid",
    location: "Sydney, Australia",
    course: "Quran Hifz Programme",
    description:
      "Muhammad started his Hifz journey with Noor Academy at age 10. Within 18 months he had memorised 15 Juz with proper Tajweed.",
    quote: "My son's progress has been beyond anything we imagined. JazakAllah Khair to his tutor.",
  },
  {
    avatarInitials: "AA",
    avatarBg: "#FFF3CD",
    avatarColor: "#856404",
    duration: "▶ 2:07",
    studentName: "Aisha Al-Amin",
    location: "London, UK",
    course: "Quran with Tajweed",
    description:
      "Aisha came to Noor Academy as a complete beginner at age 8. She can now recite beautifully with full Tajweed rules applied.",
    quote: "She looks forward to every single class. The tutor has been so patient and kind with her.",
  },
] as const;

export default function StudentVideos() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="bg-white py-24 px-[5%]">
      <div className="mx-auto max-w-[960px]">
        <div className="mx-auto mb-14 max-w-[500px] text-center">
          <OrnamentDivider />

          <div className="mb-2.5 font-body text-[11px] font-bold uppercase tracking-[2px] text-center text-gold">
            Student Stories
          </div>

          <h2 className="mb-3.5 font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-ink text-center">
            Hear From Our <em className="italic text-gold-light">Students</em>
          </h2>

          <p className="mx-auto mb-14 max-w-[500px] font-body text-[15px] font-light leading-[1.78] text-muted text-center">
            Real families, real results. See what our students have to say about learning with Noor Academy.
          </p>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-7 sm:grid-cols-2">
          {studentVideos.map((student, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <article
                key={student.studentName}
                className="overflow-hidden rounded-xl border border-parchment transition-all duration-280"
                style={{
                  transform: isHovered ? "translateY(-6px)" : "translateY(0)",
                  boxShadow: isHovered ? "0 20px 60px rgba(184,137,42,0.1)" : "none",
                  borderColor: isHovered ? "rgba(184,137,42,0.3)" : "var(--parchment)",
                  transition: "all 280ms ease",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative h-[240px] cursor-pointer overflow-hidden">
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(135deg, var(--forest) 0%, var(--forest-mid) 50%, var(--forest-deep) 100%)",
                    }}
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-[1]"
                    style={{
                      backgroundImage:
                        'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\'%3E%3Cg fill=\'none\' stroke=\'%23B8892A\' stroke-width=\'0.9\' opacity=\'0.12\'%3E%3Cpath d=\'M30 0 L60 30 L30 60 L0 30 Z\'/%3E%3Cpath d=\'M30 10 L50 30 L30 50 L10 30 Z\'/%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'8\'/%3E%3C/g%3E%3C/svg%3E")',
                    }}
                  />

                  <svg
                    viewBox="0 0 200 200"
                    fill="none"
                    aria-hidden="true"
                    style={{
                      position: "absolute",
                      top: "50%",
                      left: "50%",
                      transform: "translate(-50%,-50%)",
                      width: "180px",
                      height: "180px",
                      opacity: 0.15,
                      zIndex: 1,
                    }}
                  >
                    <circle cx="100" cy="100" r="90" stroke="#B8892A" strokeWidth="1" />
                    <polygon
                      points="100,15 120,80 188,80 133,122 153,187 100,148 47,187 67,122 12,80 80,80"
                      fill="none"
                      stroke="#B8892A"
                      strokeWidth="1"
                    />
                    <circle cx="100" cy="100" r="40" fill="none" stroke="#CFA03A" strokeWidth="0.8" />
                    <circle cx="100" cy="100" r="8" fill="#B8892A" fillOpacity="0.5" />
                  </svg>

                  <div
                    className="absolute left-1/2 top-1/2 z-[2] flex h-[64px] w-[64px] items-center justify-center rounded-full"
                    style={{
                      background: isHovered ? "var(--gold)" : "rgba(184,137,42,0.9)",
                      transform: isHovered ? "translate(-50%,-50%) scale(1.1)" : "translate(-50%,-50%)",
                      boxShadow: isHovered ? "0 8px 32px rgba(184,137,42,0.5)" : "none",
                      transition: "all 280ms ease",
                    }}
                  >
                    <svg viewBox="0 0 24 24" fill="white" style={{ width: 24, height: 24, marginLeft: 3 }} aria-hidden="true">
                      <polygon points="5,3 19,12 5,21" />
                    </svg>
                  </div>

                  <div className="absolute bottom-4 left-4 z-[2] flex items-center gap-2 rounded-full px-3 py-1.5" style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}>
                    <div
                      className="grid h-[28px] w-[28px] shrink-0 place-items-center rounded-full font-body text-[10px] font-bold"
                      style={{ background: student.avatarBg, color: student.avatarColor }}
                    >
                      {student.avatarInitials}
                    </div>
                    <div>
                      <span className="block font-body text-[12px] font-semibold text-white">
                        {student.studentName}
                      </span>
                      <span className="block font-body text-[10px]" style={{ color: "rgba(255,255,255,0.7)" }}>
                        {student.location}
                      </span>
                    </div>
                  </div>

                  <div
                    className="absolute right-3 top-3 z-[2] rounded-full px-2.5 py-1 font-body text-[10px] font-bold tracking-[0.5px]"
                    style={{ background: "rgba(184,137,42,0.85)", color: "var(--forest)" }}
                  >
                    {student.duration}
                  </div>
                </div>

                <div className="bg-white px-6 py-5">
                  <h3 className="mb-1 font-heading text-[18px] font-semibold leading-[1.3] text-ink">
                    {student.studentName}
                  </h3>

                  <div className="mb-3 inline-flex items-center rounded-full bg-emerald-tint px-3 py-1 font-body text-[11px] font-semibold tracking-[0.5px]" style={{ color: "var(--forest-light)" }}>
                    {student.course}
                  </div>

                  <p className="font-body text-[13px] font-light leading-[1.7] text-muted">
                    {student.description}
                  </p>

                  <div className="mt-3 flex items-start gap-2.5 border-t pt-3" style={{ borderTopColor: "var(--cream-warm)" }}>
                    <span className="shrink-0 font-heading text-[24px] font-bold leading-none" style={{ color: "var(--gold)" }}>
                      &ldquo;
                    </span>
                    <p className="font-heading text-[13px] italic leading-[1.65] text-muted">
                      {student.quote}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="text-center">
          <p className="mb-4 font-body text-[13px] font-light text-muted">
            Join hundreds of students already learning with Noor Academy
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-sm bg-gold px-8 py-3.5 font-body text-[12px] font-bold uppercase tracking-[1.5px] text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
          >
            Enrol Now — 1 Week Free
          </a>
        </div>
      </div>
    </section>
  );
}
