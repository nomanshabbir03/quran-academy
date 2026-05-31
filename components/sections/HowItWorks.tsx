"use client";

import { useEffect, useRef, useState } from "react";
import OrnamentDivider from "@/components/ui/OrnamentDivider";

const steps = [
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        style={{ width: 26, height: 26 }}
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    title: "Contact Us",
    description:
      "WhatsApp or fill the form — takes under 2 minutes. No payment needed at all.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        style={{ width: 26, height: 26 }}
        aria-hidden="true"
      >
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
    title: "Select a Course",
    description:
      "Pick from our full range of Quran and Islamic courses for any age or level.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        style={{ width: 26, height: 26 }}
        aria-hidden="true"
      >
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    title: "Meet Your Tutor",
    description:
      "We match you with the ideal tutor based on gender preference, age, and timing.",
  },
  {
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        style={{ width: 26, height: 26 }}
        aria-hidden="true"
      >
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
    title: "Start Learning",
    description:
      "Live sessions begin on Zoom or Skype. Monthly reports keep you always informed.",
  },
];

export default function HowItWorks() {
  const cardsRef = useRef<HTMLDivElement | null>(null);
  const lineFillRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useEffect(() => {
    const node = cardsRef.current;
    if (!node) {
      return;
    }

    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setIsVisible(true);
          visibilityObserver.unobserve(node);
        }
      },
      { threshold: 0.2 }
    );

    visibilityObserver.observe(node);

    return () => {
      visibilityObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    const node = cardsRef.current;
    const fillNode = lineFillRef.current;
    if (!node || !fillNode) {
      return;
    }

    const lineObserver = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          fillNode.style.width = "75%";
          lineObserver.unobserve(node);
        }
      },
      { threshold: 0.3 }
    );

    lineObserver.observe(node);

    return () => {
      lineObserver.disconnect();
    };
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-24 px-[5%]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-3 flex items-center justify-center">
          <OrnamentDivider />
        </div>

        <div className="mb-3 flex items-center justify-center gap-3">
          <span className="w-12 h-px bg-gold opacity-60" />
          <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
          <span className="w-12 h-px bg-gold opacity-60" />
        </div>

        <div className="mb-2.5 text-center font-body text-[11px] font-bold uppercase tracking-[2px] text-gold">
          How It Works
        </div>

        <h2 className="mb-3.5 text-center font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-ink">
          Start Learning in <em className="italic text-gold-light">4 Simple Steps</em>
        </h2>

        <p className="mx-auto mb-16 max-w-[500px] text-center font-body text-[15px] font-light leading-[1.78] text-muted">
          From first contact to your first lesson — it takes less than 24 hours.
        </p>

        <div ref={cardsRef} className="relative">
          <div
            className="hidden md:block absolute top-[72px] left-[12.5%] right-[12.5%] z-0 h-px"
            style={{ background: "var(--parchment)" }}
          />
          <div
            ref={lineFillRef}
            className="hidden md:block absolute top-[72px] left-[12.5%] z-[1] h-px"
            style={{
              width: "0%",
              background: "var(--gold)",
              transition: "width 1.5s ease 0.2s",
            }}
          />

          <div className="relative z-[2] grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
            {steps.map((step, index) => {
              const hovered = hoveredIndex === index;
              const delay = `${index * 100}ms`;

              return (
                <div
                  key={step.title}
                  className="flex flex-col overflow-hidden rounded-xl border border-parchment bg-white transition-all duration-280"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={
                    isVisible
                      ? {
                          opacity: 1,
                          transform: "translateY(0)",
                          transition: `opacity 0.5s ease ${delay}, transform 0.5s ease ${delay}, border-color 280ms ease, box-shadow 280ms ease`,
                          borderColor: hovered
                            ? "rgba(184,137,42,0.3)"
                            : "var(--parchment)",
                          boxShadow: hovered
                            ? "0 20px 60px rgba(184,137,42,0.1)"
                            : "none",
                          transformOrigin: "center",
                          translate: "0",
                        }
                      : {
                          opacity: 0,
                          transform: "translateY(20px)",
                          transition: `opacity 0.5s ease ${delay}, transform 0.5s ease ${delay}, border-color 280ms ease, box-shadow 280ms ease`,
                          borderColor: hovered
                            ? "rgba(184,137,42,0.3)"
                            : "var(--parchment)",
                          boxShadow: hovered
                            ? "0 20px 60px rgba(184,137,42,0.1)"
                            : "none",
                        }
                  }
                >
                  <div
                    className="relative flex h-36 items-center justify-center overflow-hidden bg-cream"
                    style={{
                      background: "linear-gradient(135deg, var(--cream) 0%, var(--gold-pale) 100%)",
                    }}
                  >
                    <span
                      className="pointer-events-none absolute bottom-[-10px] right-4 select-none font-heading font-bold leading-none"
                      style={{
                        color: "var(--parchment)",
                        fontSize: "96px",
                        opacity: 0.8,
                      }}
                    >
                      {index + 1}
                    </span>

                    <div
                      className="relative z-[1] flex h-[72px] w-[72px] items-center justify-center rounded-full bg-white text-[28px]"
                      style={{
                        border: "2px solid rgba(184,137,42,0.3)",
                        boxShadow: hovered
                          ? "0 8px 30px rgba(184,137,42,0.25)"
                          : "0 4px 20px rgba(184,137,42,0.15)",
                        background: hovered ? "var(--forest-mid)" : "white",
                        borderColor: hovered ? "var(--gold)" : "rgba(184,137,42,0.2)",
                        transition: "all 300ms",
                      }}
                    >
                      <span
                        style={{
                          color: hovered ? "var(--cream)" : "var(--forest-mid)",
                        }}
                      >
                        {step.icon}
                      </span>
                    </div>

                    <div
                      className="absolute left-3 top-3 rounded-full border bg-emerald-tint px-2.5 py-1 font-body text-[10px] font-bold uppercase tracking-[0.5px] text-forest-light"
                      style={{
                        background: "rgba(184,137,42,0.08)",
                        border: "1px solid rgba(184,137,42,0.2)",
                        color: "var(--gold-dark)",
                      }}
                    >
                      Step {index + 1}
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col bg-white px-5 py-5">
                    <h3 className="mb-2 font-heading text-[17px] font-semibold leading-[1.3] text-ink">
                      {step.title}
                    </h3>
                    <p className="font-body text-[13px] font-light leading-[1.7] text-muted">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
