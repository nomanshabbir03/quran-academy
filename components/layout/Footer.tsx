"use client";

import type { MouseEvent } from "react";

const quickLinks = [
  ["Home", "#home"],
  ["Courses", "#courses"],
  ["About Us", "#about"],
  ["Pricing", "#pricing"],
  ["Reviews", "#testimonials"],
  ["FAQ", "#faq"],
  ["Contact", "#contact"],
] as const;

const programmes = [
  "Noorani Qaida",
  "Tajweed Classes",
  "Hifz Programme",
  "Quran Tafseer",
  "Arabic Grammar",
  "New Muslim Course",
  "Islamic Studies",
] as const;

const weServe = [
  "United Kingdom",
  "UAE & Gulf",
  "Canada",
  "United States",
  "Australia",
  "Worldwide",
] as const;

export default function Footer() {
  const handleNavClick = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#") && href !== "#") {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <footer
      className="relative overflow-hidden pt-16 px-[5%] pb-0"
      style={{
        background: "linear-gradient(160deg, #0F2318 0%, #0D1F15 40%, #0A1A11 100%)",
      }}
    >
      <div
        className="pointer-events-none absolute left-0 right-0 top-0 h-[3px]"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--gold), var(--gold-light), var(--gold), transparent)",
        }}
      />

      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          opacity: 1,
          backgroundImage:
            'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'60\' height=\'60\'%3E%3Cg fill=\'none\' stroke=\'%23B8892A\' stroke-width=\'0.9\' opacity=\'0.04\'%3E%3Cpath d=\'M30 0 L60 30 L30 60 L0 30 Z\'/%3E%3Cpath d=\'M30 10 L50 30 L30 50 L10 30 Z\'/%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'8\'/%3E%3Cpath d=\'M30 0 L30 60 M0 30 L60 30\'/%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <div className="relative z-[1] pb-12" style={{ borderBottom: "1px solid rgba(184,137,42,0.2)" }}>
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr] lg:gap-12">
          <div>
            <div className="mb-3.5 flex items-center gap-3">
              <svg
                viewBox="0 0 38 38"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: 36, height: 36 }}
                aria-hidden="true"
              >
                <polygon
                  points="19,2 36,11 36,27 19,36 2,27 2,11"
                  fill="none"
                  stroke="#B8892A"
                  strokeWidth="1"
                />
                <polygon
                  points="19,8 30,13.5 30,24.5 19,30 8,24.5 8,13.5"
                  fill="none"
                  stroke="#B8892A"
                  strokeWidth="0.6"
                  opacity="0.5"
                />
                <circle cx="19" cy="19" r="4" fill="#B8892A" opacity="0.7" />
                <circle cx="19" cy="19" r="7" fill="none" stroke="#B8892A" strokeWidth="0.5" opacity="0.4" />
              </svg>

              <span className="font-heading text-[20px] font-bold" style={{ color: "var(--gold-light)" }}>
                Noor Academy
              </span>
            </div>

            <p className="mb-5 max-w-[260px] font-body text-[13.5px] leading-[1.75]" style={{ color: "rgba(249,244,236,0.5)" }}>
              Authentic one-on-one Quran & Islamic education for Muslim families worldwide. UK-based, globally trusted, since 2016.
            </p>

            <div className="mb-5 pl-3.5" style={{ borderLeft: "2px solid rgba(184,137,42,0.2)" }}>
              <span className="mb-1 block font-heading text-[16px] italic leading-[1.5]" style={{ color: "rgba(184,137,42,0.65)" }}>
                وَقُل رَّبِّ زِدْنِي عِلْمًا
              </span>
              <p className="font-body text-[11px]" style={{ color: "rgba(249,244,236,0.25)" }}>
                &ldquo;My Lord, increase me in knowledge.&rdquo; — Taha: 114
              </p>
            </div>

            <div className="mb-4 flex flex-col gap-2">
              <a
                href="mailto:info@nooracademy.co.uk"
                className="flex items-center gap-2 font-body text-[13px] no-underline transition-colors duration-200"
                style={{ color: "rgba(249,244,236,0.6)" }}
              >
                info@nooracademy.co.uk
              </a>
              <a
                href="https://wa.me/447XXXXXXXXX"
                className="flex items-center gap-2 font-body text-[13px] no-underline transition-colors duration-200"
                style={{ color: "rgba(249,244,236,0.6)" }}
              >
                WhatsApp Us
              </a>
            </div>

            <div className="mt-3.5 flex flex-wrap gap-2">
              {[
                "Ijazah Certified",
                "UK Based",
                "Worldwide",
                "Certified Courses",
              ].map((badge) => (
                <span
                  key={badge}
                  className="rounded-sm px-2.5 py-1 font-body text-[10.5px] font-semibold"
                  style={{
                    background: "rgba(184,137,42,0.08)",
                    border: "1px solid rgba(184,137,42,0.2)",
                    color: "var(--gold-light)",
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-4 border-b pb-2.5 font-body text-[11px] font-bold uppercase tracking-[2px]" style={{ borderBottomColor: "rgba(184,137,42,0.25)", color: "var(--gold-light)" }}>
              Quick Links
            </div>
            <ul className="list-none">
              {quickLinks.map(([label, href]) => (
                <li key={label} className="mb-2.5">
                  <a
                    href={href}
                    className="flex items-center gap-1.5 font-body text-[13px] no-underline transition-all duration-200 hover:pl-1"
                    style={{ color: "rgba(249,244,236,0.6)" }}
                    onClick={(e) => handleNavClick(e, href)}
                  >
                    <span style={{ color: "rgba(184,137,42,0.35)", fontSize: "15px" }}>›</span>
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 border-b pb-2.5 font-body text-[11px] font-bold uppercase tracking-[2px]" style={{ borderBottomColor: "rgba(184,137,42,0.25)", color: "var(--gold-light)" }}>
              Programmes
            </div>
            <ul className="list-none">
              {programmes.map((programme) => (
                <li key={programme} className="mb-2.5">
                  <a
                    href="#courses"
                    className="flex items-center gap-1.5 font-body text-[13px] no-underline transition-all duration-200 hover:pl-1"
                    style={{ color: "rgba(249,244,236,0.6)" }}
                    onClick={(e) => handleNavClick(e, "#courses")}
                  >
                    <span style={{ color: "rgba(184,137,42,0.35)", fontSize: "15px" }}>›</span>
                    <span>{programme}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="mb-4 border-b pb-2.5 font-body text-[11px] font-bold uppercase tracking-[2px]" style={{ borderBottomColor: "rgba(184,137,42,0.25)", color: "var(--gold-light)" }}>
              We Serve
            </div>
            <ul className="list-none">
              {weServe.map((place) => (
                <li key={place} className="mb-2.5">
                  <a
                    href="#contact"
                    className="flex items-center gap-1.5 font-body text-[13px] no-underline transition-all duration-200 hover:pl-1"
                    style={{ color: "rgba(249,244,236,0.6)" }}
                    onClick={(e) => handleNavClick(e, "#contact")}
                  >
                    <span style={{ color: "rgba(184,137,42,0.35)", fontSize: "15px" }}>›</span>
                    <span>{place}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative z-[1] flex flex-wrap items-center justify-between gap-3 py-5" style={{ borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <p className="font-body text-[12px]" style={{ color: "rgba(249,244,236,0.35)" }}>
          © 2025 Noor Academy. All rights reserved.
        </p>

        <div className="flex gap-5">
          {[
            ["Privacy Policy", "#"],
            ["Terms of Use", "#"],
            ["Enrol Now", "#contact"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="font-body text-[12px] no-underline transition-colors duration-200"
              style={{ color: "rgba(249,244,236,0.38)" }}
              onClick={(e) => handleNavClick(e, href)}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
