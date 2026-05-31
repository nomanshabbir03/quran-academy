"use client";

import { useState } from "react";

export default function TrialBanner() {
  const [isHoveringForm, setIsHoveringForm] = useState(false);

  return (
    <section
      className="relative overflow-hidden bg-white"
      style={{
        borderTop: "1px solid var(--parchment)",
        borderBottom: "1px solid var(--parchment)",
      }}
    >
      <div className="relative z-[1] mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-8 px-[5%] py-16 text-center lg:grid-cols-[auto_1fr_auto] lg:gap-12 lg:text-left">
        <div className="flex flex-col items-center gap-1.5 lg:items-center">
          <span className="font-heading text-[150px] font-bold leading-none" style={{ color: "var(--forest)" }}>
            7
          </span>
          <span className="font-body text-[12px] font-bold uppercase tracking-[2px]" style={{ color: "var(--forest)" }}>
            Days Free
          </span>
        </div>

        <div className="hidden self-stretch lg:block" style={{ background: "var(--parchment)", width: "1px" }} />

        <div>
          <h2 className="mb-2.5 font-heading text-[clamp(26px,3vw,38px)] font-bold leading-[1.2] text-ink">
            Zero Risk, <em className="italic" style={{ color: "var(--forest)" }}>Zero Commitment</em>
          </h2>

          <p className="mb-5 font-body text-[15px] font-light leading-[1.7] text-muted">
            Try a full week of live one-on-one classes before paying a single penny. No credit card. No pressure. Just pure, authentic Islamic learning.
          </p>

          <div className="flex flex-wrap gap-2">
            {[
              "✓ No credit card",
              "✓ Cancel anytime",
              "✓ All ages welcome",
              "✓ Any timezone",
              "✓ Male & female tutors",
            ].map((perk) => (
              <span
                key={perk}
                className="rounded-sm px-3 py-1.5 font-body text-[11px] font-semibold tracking-[0.5px]"
                style={{
                  background: "rgba(184,137,42,0.08)",
                  border: "1px solid rgba(184,137,42,0.2)",
                  color: "var(--gold-dark)",
                }}
              >
                {perk}
              </span>
            ))}
          </div>
        </div>

        <div className="flex min-w-[200px] flex-col gap-3 text-center lg:text-left">
          <a
            href="https://wa.me/447XXXXXXXXX"
            className="block rounded-sm bg-gold px-6 py-3.5 font-body text-[12px] font-bold uppercase tracking-[1.5px] text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
          >
            WhatsApp to Enrol
          </a>

          <a
            href="#contact"
            className="block rounded-sm px-6 py-3 text-center font-body text-[12px] font-medium uppercase tracking-[1.5px] transition-all duration-200"
            style={{
              border: "1.5px solid var(--forest)",
              background: isHoveringForm ? "var(--forest)" : "transparent",
              color: isHoveringForm ? "var(--cream)" : "var(--forest)",
              borderColor: "var(--forest)",
            }}
            onMouseEnter={() => setIsHoveringForm(true)}
            onMouseLeave={() => setIsHoveringForm(false)}
          >
            Fill the Form
          </a>

          <p className="text-center font-body text-[10.5px] text-muted" style={{ opacity: 0.6 }}>
            Worldwide welcome · Free forever for 7 days
          </p>
        </div>
      </div>
    </section>
  );
}
