"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar() {
  const pathname = usePathname();
  const [activeSection, setActiveSection] = useState("home");
  const [pagesOpen, setPagesOpen] = useState(false);

  const isActive = (key: string) => {
    if (pathname === "/") {
      return activeSection === key;
    }

    if (key === "home") return pathname === "/";
    if (key === "courses") return pathname === "/courses";
    if (key === "pricing") return pathname === "/pricing";
    if (key === "pages") {
      return ["/about", "/courses", "/reviews", "/faq", "/pricing", "/contact"].includes(pathname);
    }

    return false;
  };

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  useEffect(() => {
    const sections = ["home", "courses", "pricing"];

    const observers: IntersectionObserver[] = [];

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { threshold: 0.3 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target.closest(".pages-dropdown")) {
        setPagesOpen(false);
      }
    };

    if (pagesOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [pagesOpen]);

  return (
    <nav className="sticky top-0 z-[300] flex h-[66px] items-center justify-between border-b-2 border-gold bg-forest px-[5%]">
      <a href="#home" className="flex items-center gap-3">
        <svg
          viewBox="0 0 38 38"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          width="38"
          height="38"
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
          <circle
            cx="19"
            cy="19"
            r="7"
            fill="none"
            stroke="#B8892A"
            strokeWidth="0.5"
            opacity="0.4"
          />
        </svg>

        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-heading text-[20px] font-bold tracking-[0.5px] text-gold-light">
              Noor Academy
            </span>
            <span
              className="font-body text-[9px] font-light uppercase tracking-[2px]"
              style={{ color: "rgba(212, 168, 67, 0.6)" }}
            >
              Islamic Education
            </span>
          </div>
        </div>
      </a>

      <div className="flex items-center gap-8">
        <ul className="hidden list-none items-center gap-7 md:flex">
          <li>
            <Link href="/" className="font-body text-[13px] font-normal uppercase tracking-[1px] transition-colors duration-200" style={{ color: isActive("home") ? "var(--gold-light)" : "rgba(249,244,236,0.75)" }}>
              Home
            </Link>
          </li>
          <li>
            <Link href="/#courses" className="font-body text-[13px] font-normal uppercase tracking-[1px] transition-colors duration-200" style={{ color: isActive("courses") ? "var(--gold-light)" : "rgba(249,244,236,0.75)" }}>
              Courses
            </Link>
          </li>
          <li>
            <Link href="/#pricing" className="font-body text-[13px] font-normal uppercase tracking-[1px] transition-colors duration-200" style={{ color: isActive("pricing") ? "var(--gold-light)" : "rgba(249,244,236,0.75)" }}>
              Pricing
            </Link>
          </li>

          <li>
            <div className="pages-dropdown relative inline-flex items-center">
              <button
                type="button"
                onClick={() => setPagesOpen(!pagesOpen)}
                className="font-body text-[13px] uppercase tracking-[1px] transition-colors duration-200 flex items-center gap-1"
                style={{
                  color: isActive("pages") ? "var(--gold-light)" : "rgba(249,244,236,0.75)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textDecoration: isActive("pages") ? "underline" : "none",
                  textDecorationColor: "rgba(184,137,42,0.5)",
                  textUnderlineOffset: "4px",
                }}
                onMouseEnter={(e) => {
                  if (!isActive("pages")) {
                    e.currentTarget.style.color = "var(--gold-light)";
                  }
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = isActive("pages") ? "var(--gold-light)" : "rgba(249,244,236,0.75)";
                }}
              >
                Pages
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  style={{
                    width: 12,
                    height: 12,
                    transition: "transform 200ms",
                    transform: pagesOpen ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div
                className="absolute"
                style={{
                  top: "calc(100% + 12px)",
                  left: "50%",
                  transform: "translateX(-50%)",
                  background: "var(--forest)",
                  border: "1px solid rgba(184,137,42,0.2)",
                  borderRadius: "0.75rem",
                  paddingTop: "0.5rem",
                  minWidth: "180px",
                  zIndex: 400,
                  boxShadow: "0 16px 48px rgba(0,0,0,0.3)",
                  display: pagesOpen ? "block" : "none",
                }}
              >
                <div style={{ position: "absolute", top: -5, left: "50%", transform: "translateX(-50%) rotate(45deg)", width: 10, height: 10, background: "var(--forest)", borderLeft: "1px solid rgba(184,137,42,0.2)", borderTop: "1px solid rgba(184,137,42,0.2)" }} />

                <div>
                  {[
                    { label: "About Us", href: "/about" },
                    { label: "Courses", href: "/courses" },
                    { label: "Reviews", href: "/reviews" },
                    { label: "FAQ", href: "/faq" },
                    { label: "Pricing", href: "/pricing" },
                    { label: "Contact", href: "/contact" },
                  ].map((p) => (
                    <Link
                      key={p.href}
                      href={p.href}
                      className="flex items-center gap-2.5 px-4 py-2.5 font-body text-[13px] font-normal transition-all duration-150"
                      style={{ color: "rgba(249,244,236,0.7)", textDecoration: "none", paddingLeft: '16px' }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "var(--gold-light)";
                        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.05)";
                        (e.currentTarget as HTMLElement).style.paddingLeft = "20px";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLElement).style.color = "rgba(249,244,236,0.7)";
                        (e.currentTarget as HTMLElement).style.background = "transparent";
                        (e.currentTarget as HTMLElement).style.paddingLeft = "16px";
                      }}
                    >
                      <span style={{ width: 4, height: 4, borderRadius: "50%", background: "rgba(184,137,42,0.4)", flexShrink: 0, transition: "background 150ms" }} />
                      {p.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </li>
        </ul>

        <a
          href="#contact"
          className="whitespace-nowrap rounded-sm border border-gold bg-transparent py-2 px-[18px] font-body text-[12px] font-medium uppercase tracking-[1.5px] text-gold-light transition-all duration-200 hover:bg-gold hover:text-forest"
        >
          Free Trial →
        </a>
      </div>
    </nav>
  );
}
