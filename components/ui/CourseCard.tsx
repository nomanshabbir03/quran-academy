"use client";

import { useState } from "react";

export interface CourseCardProps {
  tag: string;
  tagStyle:
    | "beginner"
    | "popular"
    | "advanced"
    | "kids"
    | "islamic"
    | "hadith";
  title: string;
  description: string;
  duration: string;
  ages: string;
  length: string;
  includes: string[];
  level: string;
}

const getTagStyle = (tagStyle: string) => {
  if (tagStyle === "popular") {
    return {
      background: "var(--gold)",
      color: "var(--forest)",
      border: "none",
    };
  }

  return {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.22)",
    color: "rgba(255,255,255,0.88)",
  };
};

export default function CourseCard({
  tag,
  tagStyle,
  title,
  description,
  duration,
  ages,
  length,
  includes,
  level,
}: CourseCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <article
      className="flex flex-col overflow-hidden rounded-sm border border-parchment bg-white transition-all duration-[280ms]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        borderTop: "3px solid var(--forest-light)",
        transform: isHovered ? "translateY(-5px)" : "translateY(0)",
        borderColor: isHovered ? "rgba(184,137,42,0.4)" : "var(--parchment)",
        boxShadow: isHovered
          ? "0 14px 44px rgba(184,137,42,0.09)"
          : "none",
      }}
    >
      <div
        className="relative overflow-hidden px-6 py-5"
        style={{
          background: "linear-gradient(135deg, var(--forest-mid) 0%, var(--forest) 100%)",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'40\' height=\'40\'%3E%3Cg fill=\'none\' stroke=\'%23B8892A\' stroke-width=\'0.5\' opacity=\'0.28\'%3E%3Cpath d=\'M20 0 L40 20 L20 40 L0 20 Z\'/%3E%3Ccircle cx=\'20\' cy=\'20\' r=\'6\'/%3E%3C/g%3E%3C/svg%3E")',
          }}
        />

        <span
          className="relative z-[1] mb-3 inline-flex items-center rounded-sm px-3 py-1 font-body text-[11px] font-bold uppercase tracking-[0.8px]"
          style={{
            ...getTagStyle(tagStyle),
          }}
        >
          {tag}
        </span>

        <h3 className="relative z-[1] mb-0 font-heading text-[20px] font-bold leading-[1.25] text-cream">
          {title}
        </h3>
      </div>

      <div className="flex flex-1 flex-col px-6 py-5">
        <p className="mb-4 font-body text-[13px] font-light leading-[1.75] text-muted">
          {description}
        </p>

        <div className="mb-4 flex flex-wrap gap-2">
          <span
            className="rounded-sm bg-emerald-tint px-2.5 py-1 font-body text-[10px] font-medium tracking-[0.8px]"
            style={{ color: "var(--forest-mid)" }}
          >
            {duration}
          </span>
          <span
            className="rounded-sm bg-emerald-tint px-2.5 py-1 font-body text-[10px] font-medium tracking-[0.8px]"
            style={{ color: "var(--forest-mid)" }}
          >
            {ages}
          </span>
          <span
            className="rounded-sm bg-emerald-tint px-2.5 py-1 font-body text-[10px] font-medium tracking-[0.8px]"
            style={{ color: "var(--forest-mid)" }}
          >
            {length}
          </span>
        </div>

        <ul className="mb-4 list-none">
          {includes.map((item, index) => (
            <li
              key={item}
              className="flex items-center gap-2 py-1.5 font-body text-[12.5px] text-muted"
              style={{
                borderBottom:
                  index === includes.length - 1
                    ? "none"
                    : "1px solid var(--cream-warm)",
              }}
            >
              <span className="text-[11px] font-bold text-forest-light">✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div
          className="mt-auto flex items-center justify-between pt-3.5"
          style={{ borderTop: "1px solid var(--cream-warm)" }}
        >
          <span className="font-body text-[11px] tracking-[0.5px] text-muted">
            {level}
          </span>

          <a
            href="#contact"
            className="flex items-center gap-1 font-body text-[11px] font-medium uppercase tracking-[1px]"
            style={{ color: "var(--forest-mid)" }}
          >
            Enrol Now
            <span style={{ color: "var(--gold)", fontSize: "13px" }}>→</span>
          </a>
        </div>
      </div>
    </article>
  );
}
