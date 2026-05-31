"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function Hero() {
  const [isOutlineHovered, setIsOutlineHovered] = useState(false);

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-forest"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'%3E%3Cg fill='none' stroke='%23B8892A' stroke-width='0.9' opacity='0.07'%3E%3Cpath d='M30 0 L60 30 L30 60 L0 30 Z'/%3E%3Cpath d='M30 10 L50 30 L30 50 L10 30 Z'/%3E%3Ccircle cx='30' cy='30' r='8'/%3E%3Cpath d='M30 0 L30 60 M0 30 L60 30'/%3E%3Cpath d='M10 10 L50 50 M50 10 L10 50'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      <svg
        viewBox="0 0 300 340"
        className="pointer-events-none absolute bottom-0 right-0 top-0 z-[1] w-[42%]"
        style={{ opacity: 0.18 }}
        aria-hidden="true"
      >
        <polygon
          points="150,10 290,87 290,253 150,330 10,253 10,87"
          stroke="#B8892A"
          strokeWidth="1.5"
          fill="none"
        />
        <polygon
          points="150,40 260,105 260,235 150,300 40,235 40,105"
          stroke="#B8892A"
          strokeWidth="1"
          fill="none"
        />
        <polygon
          points="150,70 230,122 230,218 150,270 70,218 70,122"
          stroke="#B8892A"
          strokeWidth="0.8"
          fill="none"
        />
        <circle
          cx="150"
          cy="170"
          r="60"
          stroke="#B8892A"
          strokeWidth="1.2"
          fill="none"
        />
        <circle
          cx="150"
          cy="170"
          r="35"
          stroke="#B8892A"
          strokeWidth="0.8"
          fill="none"
        />
        <circle
          cx="150"
          cy="170"
          r="10"
          stroke="#B8892A"
          strokeWidth="1.5"
          fill="#B8892A"
          fillOpacity="0.4"
        />
        <line
          x1="150"
          y1="10"
          x2="150"
          y2="330"
          stroke="#B8892A"
          strokeWidth="0.5"
        />
        <line
          x1="10"
          y1="170"
          x2="290"
          y2="170"
          stroke="#B8892A"
          strokeWidth="0.5"
        />
        <line
          x1="10"
          y1="87"
          x2="290"
          y2="253"
          stroke="#B8892A"
          strokeWidth="0.5"
        />
        <line
          x1="290"
          y1="87"
          x2="10"
          y2="253"
          stroke="#B8892A"
          strokeWidth="0.5"
        />
        <polygon
          points="150,90 200,120 200,220 150,250 100,220 100,120"
          stroke="#B8892A"
          strokeWidth="0.5"
          fill="none"
          opacity="0.5"
        />
      </svg>

      <div className="relative z-[2] mx-auto grid min-h-screen w-full max-w-[1280px] grid-cols-1 items-center gap-14 px-[5%] md:grid-cols-[1fr_400px]">
        <div>
          <span
            className="mb-5 block font-heading text-[26px] tracking-[2px] text-gold-light"
            style={{ opacity: 0.9 }}
          >
            بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </span>

          <h1
            className="mb-5 font-heading text-[clamp(38px,5vw,56px)] font-bold leading-[1.15] text-cream"
          >
            Learn Quran from
            <br />
            the World&apos;s Best
            <br />
            <em className="italic text-gold-light">Certified Scholars</em>
          </h1>

          <p
            className="mb-[34px] max-w-[510px] font-body text-[15px] font-light leading-[1.8]"
            style={{ color: "rgba(249, 244, 236, 0.65)", letterSpacing: "0.3px" }}
          >
            Expert one-on-one Quran & Islamic education for all ages. Flexible
            timings for busy families across the UK and beyond. 7-Day free trial
            — no card needed.
          </p>

          <div className="mb-11 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-sm bg-gold py-[13px] px-[26px] font-body text-[12px] font-medium uppercase tracking-[1.5px] text-forest transition-all duration-200 hover:-translate-y-0.5 hover:bg-gold-light"
            >
              Start Free 7-Day Trial
            </a>
            <a
              href="#courses"
              className="rounded-sm py-3 px-6 font-body text-[12px] font-normal uppercase tracking-[1.5px] text-cream transition-all duration-200"
              style={{
                border: isOutlineHovered
                  ? "1px solid var(--gold-light)"
                  : "1px solid rgba(249, 244, 236, 0.3)",
                background: isOutlineHovered
                  ? "rgba(184, 137, 42, 0.07)"
                  : "transparent",
              }}
              onMouseEnter={() => setIsOutlineHovered(true)}
              onMouseLeave={() => setIsOutlineHovered(false)}
            >
              View All Courses
            </a>
          </div>

          <div className="flex flex-wrap gap-[18px]">
            <div className="flex items-center gap-2">
              <div>
                <strong
                  style={{
                    color: "rgba(255, 255, 255, 0.75)",
                    fontSize: "13px",
                    display: "block",
                  }}
                >
                  United Kingdom
                </strong>
                <span
                  style={{ color: "rgba(255, 255, 255, 0.4)", fontSize: "12px" }}
                >
                  All cities
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div>
                <strong
                  style={{
                    color: "rgba(255, 255, 255, 0.75)",
                    fontSize: "13px",
                    display: "block",
                  }}
                >
                  Gulf & GCC
                </strong>
                <span
                  style={{ color: "rgba(255, 255, 255, 0.4)", fontSize: "12px" }}
                >
                  UAE, KSA, Qatar
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div>
                <strong
                  style={{
                    color: "rgba(255, 255, 255, 0.75)",
                    fontSize: "13px",
                    display: "block",
                  }}
                >
                  Worldwide
                </strong>
                <span
                  style={{ color: "rgba(255, 255, 255, 0.4)", fontSize: "12px" }}
                >
                  Any timezone
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="relative hidden md:block">
          <div className="relative flex h-full w-full flex-col items-center justify-center">
            <div
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "340px",
                height: "340px",
                background:
                  "radial-gradient(ellipse, rgba(184,137,42,0.08) 0%, transparent 70%)",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />

            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 120, ease: "linear", repeat: Infinity }}
              style={{
                position: "relative",
                width: "100%",
                maxWidth: "460px",
                margin: "0 auto",
              }}
            >
              <svg
                viewBox="0 0 400 400"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ width: "100%", opacity: 0.82 }}
              >
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  stroke="#B8892A"
                  strokeWidth="0.6"
                  strokeOpacity="0.3"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="182"
                  stroke="#B8892A"
                  strokeWidth="0.3"
                  strokeOpacity="0.2"
                />

                <polygon
                  points="200,18 222,82 288,60 266,124 330,146
            282,196 330,246 266,268 288,332 222,310
            200,374 178,310 112,332 134,268 70,246
            118,196 70,146 134,124 112,60 178,82"
                  fill="none"
                  stroke="#B8892A"
                  strokeWidth="0.8"
                  strokeOpacity="0.5"
                />

                <polygon
                  points="200,60 220,140 300,120 260,188
            340,200 260,212 300,280 220,260
            200,340 180,260 100,280 140,212
            60,200 140,188 100,120 180,140"
                  fill="none"
                  stroke="#CFA03A"
                  strokeWidth="0.7"
                  strokeOpacity="0.45"
                />

                <polygon
                  points="200,80 270,120 270,200 200,240 130,200 130,120"
                  fill="none"
                  stroke="#B8892A"
                  strokeWidth="1"
                  strokeOpacity="0.35"
                />

                <polygon
                  points="200,100 265,137.5 265,212.5 200,250 135,212.5 135,137.5"
                  fill="none"
                  stroke="#CFA03A"
                  strokeWidth="0.6"
                  strokeOpacity="0.25"
                  transform="rotate(30 200 200)"
                />

                <rect
                  x="152"
                  y="152"
                  width="96"
                  height="96"
                  fill="none"
                  stroke="#B8892A"
                  strokeWidth="0.8"
                  strokeOpacity="0.4"
                  transform="rotate(0 200 200)"
                />
                <rect
                  x="152"
                  y="152"
                  width="96"
                  height="96"
                  fill="none"
                  stroke="#CFA03A"
                  strokeWidth="0.6"
                  strokeOpacity="0.3"
                  transform="rotate(45 200 200)"
                />

                <circle
                  cx="200"
                  cy="200"
                  r="44"
                  fill="rgba(184,137,42,0.06)"
                  stroke="#B8892A"
                  strokeWidth="1"
                  strokeOpacity="0.5"
                />
                <circle
                  cx="200"
                  cy="200"
                  r="32"
                  fill="none"
                  stroke="#CFA03A"
                  strokeWidth="0.6"
                  strokeOpacity="0.4"
                />
                <circle cx="200" cy="200" r="10" fill="#B8892A" fillOpacity="0.35" />
                <circle cx="200" cy="200" r="4" fill="#CFA03A" fillOpacity="0.7" />

                <line
                  x1="200"
                  y1="20"
                  x2="200"
                  y2="380"
                  stroke="#B8892A"
                  strokeWidth="0.3"
                  strokeOpacity="0.15"
                />
                <line
                  x1="20"
                  y1="200"
                  x2="380"
                  y2="200"
                  stroke="#B8892A"
                  strokeWidth="0.3"
                  strokeOpacity="0.15"
                />
                <line
                  x1="62"
                  y1="62"
                  x2="338"
                  y2="338"
                  stroke="#B8892A"
                  strokeWidth="0.3"
                  strokeOpacity="0.12"
                />
                <line
                  x1="338"
                  y1="62"
                  x2="62"
                  y2="338"
                  stroke="#B8892A"
                  strokeWidth="0.3"
                  strokeOpacity="0.12"
                />

                <polygon
                  points="200,14 204,20 200,26 196,20"
                  fill="#B8892A"
                  fillOpacity="0.5"
                />
                <polygon
                  points="200,374 204,380 200,386 196,380"
                  fill="#B8892A"
                  fillOpacity="0.5"
                />
                <polygon
                  points="14,200 20,196 26,200 20,204"
                  fill="#B8892A"
                  fillOpacity="0.5"
                />
                <polygon
                  points="374,200 380,196 386,200 380,204"
                  fill="#B8892A"
                  fillOpacity="0.5"
                />
                <polygon
                  points="62,62 68,58 72,64 66,68"
                  fill="#B8892A"
                  fillOpacity="0.4"
                />
                <polygon
                  points="338,338 344,334 348,340 342,344"
                  fill="#B8892A"
                  fillOpacity="0.4"
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
