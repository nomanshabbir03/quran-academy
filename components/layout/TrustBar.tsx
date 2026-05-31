"use client";

import React from "react";
import { usePathname } from "next/navigation";

export default function TrustBar() {
  const pathname = usePathname();

  if (pathname !== "/") return null;

  const items = [
    <span
      key="tasmiyah"
      className="font-heading whitespace-nowrap flex-shrink-0"
      style={{
        color: "var(--gold-light)",
        fontSize: "13px",
        letterSpacing: "1px",
        padding: "0 24px",
      }}
    >
      بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
    </span>,

    <span
      key="sep1"
      className="whitespace-nowrap flex-shrink-0"
      style={{
        color: "var(--gold)",
        opacity: 0.4,
        fontSize: "10px",
        padding: "0 8px",
      }}
    >
      ◆
    </span>,

    <span
      key="taawwudh"
      className="font-heading whitespace-nowrap flex-shrink-0"
      style={{
        color: "var(--gold-light)",
        fontSize: "13px",
        letterSpacing: "1px",
        padding: "0 24px",
      }}
    >
      أَعُوذُ بِٱللَّٰهِ مِنَ ٱلشَّيْطَٰنِ ٱلرَّجِيمِ
    </span>,

    <span
      key="sep2"
      className="whitespace-nowrap flex-shrink-0"
      style={{
        color: "var(--gold)",
        opacity: 0.4,
        fontSize: "10px",
        padding: "0 8px",
      }}
    >
      ◆
    </span>,

    <span
      key="iqra"
      className="font-body whitespace-nowrap flex-shrink-0"
      style={{
        color: "rgba(249,244,236,0.75)",
        padding: "0 24px",
      }}
    >
      <span style={{ color: "var(--gold-light)", fontWeight: 600 }}>Read</span>
      <span>&nbsp;</span>
      in the name of your Lord who created
      &nbsp;—&nbsp;Surah Al-Alaq 96:1
    </span>,

    <span
      key="sep3"
      className="whitespace-nowrap flex-shrink-0"
      style={{
        color: "var(--gold)",
        opacity: 0.5,
        fontSize: "14px",
        padding: "0 24px",
      }}
    >
      ✦ ── ✦
    </span>,

    <span
      key="journey"
      className="font-body whitespace-nowrap flex-shrink-0"
      style={{
        color: "rgba(249,244,236,0.75)",
        padding: "0 24px",
      }}
    >
      Start Your Journey with the
      <span>&nbsp;</span>
      <span style={{ color: "var(--gold-light)", fontWeight: 600 }}>Quran</span>
      <span>&nbsp;</span>
      Today
    </span>,

    <span
      key="sep4"
      className="whitespace-nowrap flex-shrink-0"
      style={{
        color: "var(--gold)",
        opacity: 0.4,
        fontSize: "10px",
        padding: "0 8px",
      }}
    >
      ◆
    </span>,

    <span
      key="trial"
      className="font-body whitespace-nowrap flex-shrink-0"
      style={{
        color: "rgba(249,244,236,0.75)",
        padding: "0 24px",
      }}
    >
      <span style={{ color: "var(--gold-light)", fontWeight: 600 }}>7-Day Free Trial</span>
      <span>&nbsp;</span>
      — No Credit Card Required
    </span>,

    <span
      key="sep5"
      className="whitespace-nowrap flex-shrink-0"
      style={{
        color: "var(--gold)",
        opacity: 0.4,
        fontSize: "10px",
        padding: "0 8px",
      }}
    >
      ◆
    </span>,
  ] as const;

  return (
    <div
      className="relative overflow-hidden border-b border-gold bg-forest-deep py-2 px-[5%] font-body text-[11px] font-normal"
      style={{ color: "rgba(249, 244, 236, 0.65)" }}
    >
      <div className="relative w-full overflow-hidden">
        <div className="marquee-track inline-flex items-center">
          {items.map((item, index) => (
            <React.Fragment key={`set-1-${index}`}>
              {item}
            </React.Fragment>
          ))}
          {items.map((item, index) => (
            <React.Fragment key={`set-2-${index}`}>
              {item}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
}
