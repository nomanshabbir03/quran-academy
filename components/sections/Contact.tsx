"use client";

import { useState } from "react";

import OrnamentDivider from "@/components/ui/OrnamentDivider";

export default function Contact() {
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = () => {
    setShowToast(true);
    setTimeout(() => setShowToast(false), 4000);
  };

  const fieldStyle = (fieldId: string) => ({
    width: "100%",
    background: focusedField === fieldId ? "white" : "#F8F5EF",
    border: `1.5px solid ${focusedField === fieldId ? "var(--gold)" : "var(--parchment)"}`,
    color: "var(--ink)",
    padding: "12px 14px",
    borderRadius: "0.125rem",
    fontFamily: "var(--font-body, 'Plus Jakarta Sans', sans-serif)",
    fontSize: "13.5px",
    outline: "none",
    transition: "border-color 200ms, background 200ms",
  });

  return (
    <section id="contact" className="relative overflow-hidden bg-forest py-24 px-[5%]">
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\'%3E%3Cg fill=\'none\' stroke=\'%23D4A843\' stroke-width=\'0.9\' opacity=\'0.08\'%3E%3Cpath d=\'M30 0 L60 30 L30 60 L0 30 Z\'/%3E%3Cpath d=\'M30 10 L50 30 L30 50 L10 30 Z\'/%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'8\'/%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <div
        className="pointer-events-none absolute bottom-[-60px] left-[2%] z-0 select-none font-heading font-bold leading-none"
        style={{ color: "rgba(184,137,42,0.04)", fontSize: "580px" }}
        aria-hidden="true"
      >
        ٧
      </div>

      <div
        className="pointer-events-none absolute right-0 top-1/2 z-0"
        style={{
          transform: "translateY(-50%)",
          width: "500px",
          height: "500px",
          background:
            "radial-gradient(ellipse, rgba(184,137,42,0.06) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-[1] mx-auto max-w-[1280px] text-center">
        <OrnamentDivider />

        <div className="mb-2.5 font-body text-[11px] font-bold uppercase tracking-[2px]" style={{ color: "var(--gold-light)" }}>
          Start Your Journey
        </div>

        <h2 className="mb-3.5 font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-cream">
          Book Your Free <em className="italic text-gold-light">7-Day Trial</em>
        </h2>

        <p className="mx-auto mb-14 max-w-[520px] font-body text-[15px] font-light leading-[1.78]" style={{ color: "rgba(249,244,236,0.5)" }}>
          Fill the form or WhatsApp us. We reply within 24 hours and get you started within a day.
        </p>

        <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-14 text-left lg:grid-cols-2">
          <div>
            <div className="mb-10">
              <div className="flex items-start gap-3">
                <div
                  className="min-h-[60px] w-[3px] flex-shrink-0 self-stretch"
                  style={{
                    background:
                      "linear-gradient(180deg, var(--gold) 0%, rgba(184,137,42,0.1) 100%)",
                    borderRadius: "2px",
                  }}
                />

                <div>
                  <h3
                    className="mb-2 font-heading text-[22px] font-semibold leading-[1.3]"
                    style={{ color: "var(--cream)" }}
                  >
                    We&apos;ll get back to you within the hour.
                  </h3>
                  <p
                    className="font-body text-[14px] font-light leading-[1.75]"
                    style={{ color: "rgba(249,244,236,0.5)" }}
                  >
                    Whether you have questions about a course, need help
                    choosing, or are ready to enrol — just reach out. Our team
                    is friendly, knowledgeable, and ready to help.
                  </p>
                </div>
              </div>
            </div>

            <div
              className="relative mt-12 overflow-hidden rounded-2xl p-8"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(184,137,42,0.12)",
              }}
            >
              <span
                className="pointer-events-none absolute left-[20px] top-[12px] select-none font-heading text-[80px] font-bold leading-[1]"
                style={{ color: "rgba(184,137,42,0.08)" }}
                aria-hidden="true"
              >
                &quot;
              </span>

              <p
                className="mb-5 text-right font-heading text-[28px] leading-[1.8]"
                style={{
                  color: "var(--gold-light)",
                  letterSpacing: "1px",
                  direction: "rtl",
                }}
              >
                اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ
              </p>

              <div className="mb-5 flex items-center gap-3">
                <span
                  className="h-px flex-1"
                  style={{ background: "rgba(184,137,42,0.2)" }}
                />
                <span
                  className="h-[5px] w-[5px] flex-shrink-0 rotate-45"
                  style={{ background: "var(--gold)", opacity: 0.5 }}
                />
                <span
                  className="h-px flex-1"
                  style={{ background: "rgba(184,137,42,0.2)" }}
                />
              </div>

              <p
                className="mb-3 text-center font-heading text-[15px] italic leading-[1.75]"
                style={{ color: "rgba(249,244,236,0.7)" }}
              >
                &quot;Read in the name of your Lord who created.&quot;
              </p>

              <p
                className="text-center font-body text-[11px] font-bold uppercase tracking-[2px]"
                style={{ color: "rgba(184,137,42,0.5)" }}
              >
                Surah Al-Alaq — 96:1
              </p>

              <p
                className="mt-6 text-center font-body text-[12.5px] font-light italic leading-[1.7]"
                style={{ color: "rgba(249,244,236,0.35)" }}
              >
                The very first word revealed to our Prophet ﷺ was a command to
                seek knowledge. At Noor Academy, we honour that command.
              </p>
            </div>
          </div>

          <div
            className="rounded-2xl bg-white p-8"
            style={{
              boxShadow: "0 24px 80px rgba(0,0,0,0.2)",
              border: "1px solid rgba(255,255,255,0.1)",
            }}
          >
            <span className="mb-2 block font-body text-[11px] font-bold uppercase tracking-[2px]" style={{ color: "var(--gold)" }}>
              Free 7-Day Trial
            </span>

            <h3 className="mb-1.5 font-heading text-[24px] font-bold leading-[1.2]" style={{ color: "var(--ink)" }}>
              Book Your Free Trial
            </h3>

            <p className="mb-6 font-body text-[13px] font-light" style={{ color: "var(--muted)" }}>
              No credit card. No commitment. Cancel anytime.
            </p>

            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-body text-[11.5px] font-bold uppercase tracking-[0.3px]" style={{ color: "var(--muted)" }}>
                  Your Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Full name"
                  style={fieldStyle("name")}
                  onFocus={() => setFocusedField("name")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-[11.5px] font-bold uppercase tracking-[0.3px]" style={{ color: "var(--muted)" }}>
                  WhatsApp Number
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  placeholder="+44 7XXX XXXXXX"
                  style={fieldStyle("whatsapp")}
                  onFocus={() => setFocusedField("whatsapp")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block font-body text-[11.5px] font-bold uppercase tracking-[0.3px]" style={{ color: "var(--muted)" }}>
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="your@email.com"
                style={fieldStyle("email")}
                onFocus={() => setFocusedField("email")}
                onBlur={() => setFocusedField(null)}
              />
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block font-body text-[11.5px] font-bold uppercase tracking-[0.3px]" style={{ color: "var(--muted)" }}>
                Select Course
              </label>
              <select
                id="course"
                defaultValue=""
                style={{
                  ...fieldStyle("course"),
                  appearance: "none",
                  cursor: "pointer",
                  backgroundImage:
                    'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'14\' height=\'14\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%238892A4\' stroke-width=\'2.5\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")',
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 12px center",
                  paddingRight: "32px",
                }}
                onFocus={() => setFocusedField("course")}
                onBlur={() => setFocusedField(null)}
              >
                <option value="">Choose a programme...</option>
                <option>Noorani Qaida — Beginner</option>
                <option>Quran with Tajweed</option>
                <option>Quran Hifz — Memorisation</option>
                <option>Quran Tafseer Course</option>
                <option>Islamic Essentials</option>
                <option>Arabic Grammar Course</option>
                <option>Hifz e Hadith Course</option>
                <option>New Muslim Course</option>
                <option>Islamic Studies for Kids</option>
                <option>Not sure — please advise me</option>
              </select>
            </div>

            <div className="mb-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-body text-[11.5px] font-bold uppercase tracking-[0.3px]" style={{ color: "var(--muted)" }}>
                  Your Country / City
                </label>
                <input
                  id="location"
                  type="text"
                  placeholder="e.g. Birmingham, UK"
                  style={fieldStyle("location")}
                  onFocus={() => setFocusedField("location")}
                  onBlur={() => setFocusedField(null)}
                />
              </div>
              <div>
                <label className="mb-1.5 block font-body text-[11.5px] font-bold uppercase tracking-[0.3px]" style={{ color: "var(--muted)" }}>
                  Preferred Tutor Gender
                </label>
                <select
                  id="gender"
                  defaultValue=""
                  style={{
                    ...fieldStyle("gender"),
                    appearance: "none",
                    cursor: "pointer",
                    backgroundImage:
                      'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'14\' height=\'14\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%238892A4\' stroke-width=\'2.5\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")',
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right 12px center",
                    paddingRight: "32px",
                  }}
                  onFocus={() => setFocusedField("gender")}
                  onBlur={() => setFocusedField(null)}
                >
                  <option value="">Select preference...</option>
                  <option>Male tutor preferred</option>
                  <option>Female tutor preferred</option>
                  <option>No preference</option>
                </select>
              </div>
            </div>

            <div className="mb-4">
              <label className="mb-1.5 block font-body text-[11.5px] font-bold uppercase tracking-[0.3px]" style={{ color: "var(--muted)" }}>
                Message (Optional)
              </label>
              <textarea
                id="message"
                rows={3}
                placeholder="e.g. My child is 7, complete beginner, we need evening slots after 6pm..."
                style={{
                  ...fieldStyle("message"),
                  minHeight: "86px",
                  resize: "vertical",
                }}
                onFocus={() => setFocusedField("message")}
                onBlur={() => setFocusedField(null)}
              />
            </div>

            <button
              type="button"
              className="mt-1 w-full rounded-xl border-0 bg-gold py-4 font-body text-[13px] font-bold uppercase tracking-[1.5px] text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
              onClick={handleSubmit}
            >
              Claim My Free 7-Day Trial →
            </button>

            <p className="mt-2.5 text-center font-body text-[11.5px]" style={{ color: "rgba(184,160,122,0.6)" }}>
              No credit card · No commitment · Cancel anytime · Worldwide welcome
            </p>
          </div>
        </div>
      </div>

      <div
        className="pointer-events-none fixed bottom-[80px] left-1/2 z-[9999] rounded-sm px-6 py-3.5 font-body text-[13.5px] font-semibold text-cream transition-all"
        style={{
          background: "var(--forest)",
          border: "1px solid rgba(184,137,42,0.28)",
          opacity: showToast ? 1 : 0,
          transform: showToast ? "translateX(-50%) translateY(0)" : "translateX(-50%) translateY(16px)",
          transition: "all 400ms ease",
        }}
      >
        JazakAllah Khair! We will be in touch within 24 hours ✓
      </div>
    </section>
  );
}
