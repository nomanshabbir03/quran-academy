"use client";

import { useState } from "react";

import OrnamentDivider from "@/components/ui/OrnamentDivider";

const plans = [
  {
    featured: false,
    name: "Starter",
    price: "25",
    currency: "£",
    perMonth: "/month",
    description: "Perfect start — 2 sessions per week for one student.",
    features: [
      { text: "2 sessions per week", included: true },
      { text: "1 student, dedicated tutor", included: true },
      { text: "Monthly progress report", included: true },
      { text: "Session recordings", included: false },
      { text: "Priority scheduling", included: false },
    ],
    cta: "Get Started →",
  },
  {
    featured: true,
    name: "Family",
    price: "45",
    currency: "£",
    perMonth: "/month",
    description: "The complete package — most popular with UK families.",
    features: [
      { text: "4 sessions per week", included: true },
      { text: "Up to 2 students", included: true },
      { text: "Weekly feedback + report", included: true },
      { text: "Session recordings included", included: true },
      { text: "Reschedule anytime", included: true },
    ],
    cta: "Enrol Now →",
  },
  {
    featured: false,
    name: "Intensive",
    price: "70",
    currency: "£",
    perMonth: "/month",
    description: "Daily classes for Hifz students and dedicated learners.",
    features: [
      { text: "Daily sessions (5–6/week)", included: true },
      { text: "Dedicated Hifz tutor", included: true },
      { text: "All recordings + reports", included: true },
      { text: "Priority scheduling", included: true },
      { text: "Milestone certificates", included: true },
    ],
    cta: "Get Started →",
  },
];

export default function Pricing() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [hoveredBtnIndex, setHoveredBtnIndex] = useState<number | null>(null);

  return (
    <>
      <div id="faq" className="sr-only" aria-hidden="true" />
      <section id="pricing" className="bg-cream py-24 px-[5%]">
        <div className="mx-auto max-w-[1280px]">
          <div className="mx-auto mb-14 max-w-[520px] text-center">
          <OrnamentDivider />

          <span className="mb-2.5 block font-body text-[11px] font-bold uppercase tracking-[2px] text-center text-gold">
            Transparent Pricing
          </span>

          <h2 className="mb-3.5 font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-ink text-center">
            Simple, Honest <em className="italic text-gold-light">Plans</em>
          </h2>

          <p className="mx-auto mb-14 max-w-[520px] font-body text-[15px] font-light leading-[1.78] text-muted text-center">
            No hidden fees. No lock-in. Start free, then choose what works for your family.
          </p>
        </div>

          <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => {
            const isHovered = hoveredIndex === index;
            const isButtonHovered = hoveredBtnIndex === index;

            return (
              <article
                key={plan.name}
                className="relative rounded-sm p-8 transition-all duration-280"
                style={{
                  background: plan.featured ? "var(--forest)" : "white",
                  border: plan.featured
                    ? "1px solid rgba(184,137,42,0.18)"
                    : "1px solid var(--parchment)",
                  transform: isHovered ? "translateY(-4px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? plan.featured
                      ? "0 16px 48px rgba(184,137,42,0.15)"
                      : "0 16px 48px rgba(184,137,42,0.08)"
                    : "none",
                  transition: "all 280ms ease",
                  borderColor: isHovered
                    ? plan.featured
                      ? "rgba(184,137,42,0.18)"
                      : "rgba(184,137,42,0.2)"
                    : plan.featured
                    ? "rgba(184,137,42,0.18)"
                    : "var(--parchment)",
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {plan.featured ? (
                  <div
                    className="absolute left-1/2 top-[-1px] -translate-x-1/2 whitespace-nowrap rounded-b-[8px] bg-gold px-4 py-1 font-body text-[10.5px] font-extrabold tracking-[0.5px] text-forest"
                  >
                    MOST POPULAR
                  </div>
                ) : null}

                <div
                  className="mb-2.5 font-body text-[12px] font-bold uppercase tracking-[1px]"
                  style={{
                    color: plan.featured ? "rgba(249,244,236,0.4)" : "rgba(136,146,164,0.9)",
                  }}
                >
                  {plan.name}
                </div>

                <div className="mb-1 flex items-start">
                  <sup
                    className="mt-[7px] inline-block font-body text-[20px] font-bold"
                    style={{ color: plan.featured ? "var(--gold)" : "var(--ink)" }}
                  >
                    {plan.currency}
                  </sup>
                  <span
                    className="font-heading text-[46px] font-bold leading-none"
                    style={{ color: plan.featured ? "var(--gold)" : "var(--ink)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="mb-1 self-end font-body text-[13px] font-normal"
                    style={{
                      marginLeft: "2px",
                      color: plan.featured ? "rgba(249,244,236,0.35)" : "rgba(136,146,164,0.9)",
                    }}
                  >
                    {plan.perMonth}
                  </span>
                </div>

                <p
                  className="mb-5 border-b pb-5 font-body text-[13px] leading-[1.6]"
                  style={{
                    color: plan.featured ? "rgba(249,244,236,0.45)" : "var(--muted)",
                    borderBottomColor: plan.featured
                      ? "rgba(255,255,255,0.07)"
                      : "var(--cream-warm)",
                  }}
                >
                  {plan.description}
                </p>

                <ul className="mb-6 list-none">
                  {plan.features.map((feature, featureIndex) => {
                    const isLast = featureIndex === plan.features.length - 1;

                    return (
                      <li
                        key={feature.text}
                        className={`flex items-center gap-2 py-1.5 font-body text-[13px] ${isLast ? "border-b-0" : "border-b"}`}
                        style={{
                          color: plan.featured ? "rgba(249,244,236,0.6)" : "var(--muted)",
                          borderBottomColor: plan.featured
                            ? "rgba(255,255,255,0.06)"
                            : "#F5F0E8",
                        }}
                      >
                        <span
                          style={{
                            color: feature.included
                              ? plan.featured
                                ? "var(--gold)"
                                : "var(--forest-light)"
                              : "rgba(136,146,164,0.5)",
                          }}
                        >
                          {feature.included ? "✓" : "—"}
                        </span>
                        <span>{feature.text}</span>
                      </li>
                    );
                  })}
                </ul>

                <a
                  href="#contact"
                  className="block rounded-sm border py-3 text-center font-body text-[12px] font-medium uppercase tracking-[1.5px] transition-all duration-200"
                  style={{
                    borderWidth: "1.5px",
                    borderColor: plan.featured
                      ? isButtonHovered
                        ? "var(--gold-light)"
                        : "var(--gold)"
                      : isButtonHovered
                      ? "var(--gold)"
                      : "rgba(184,137,42,0.28)",
                    background: plan.featured
                      ? isButtonHovered
                        ? "var(--gold-light)"
                        : "var(--gold)"
                      : isButtonHovered
                      ? "var(--gold)"
                      : "transparent",
                    color: plan.featured
                      ? isButtonHovered
                        ? "var(--forest)"
                        : "var(--forest)"
                      : isButtonHovered
                      ? "var(--forest)"
                      : "var(--gold-dark)",
                  }}
                  onMouseEnter={() => setHoveredBtnIndex(index)}
                  onMouseLeave={() => setHoveredBtnIndex(null)}
                >
                  {plan.cta}
                </a>
              </article>
            );
          })}
        </div>

          <p className="mt-6 text-center font-body text-[13px]" style={{ color: "rgba(136,146,164,0.9)" }}>
            Prices in GBP. Gulf & international students: USD/AED pricing available. WhatsApp for details.
          </p>
        </div>
      </section>
    </>
  );
}
