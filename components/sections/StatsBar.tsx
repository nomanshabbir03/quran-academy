"use client";

import { useEffect, useRef, useState } from "react";

function useCounterAnimation(
  target: number,
  duration: number = 1800,
  shouldStart: boolean = false
): number {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!shouldStart) {
      return;
    }

    const steps = 60;
    const increment = target / steps;
    const intervalMs = duration / steps;

    let value = 0;
    const timer = setInterval(() => {
      value += increment;

      if (value >= target) {
        setCurrent(target);
        clearInterval(timer);
        return;
      }

      setCurrent(Math.round(value));
    }, intervalMs);

    return () => {
      clearInterval(timer);
    };
  }, [duration, shouldStart, target]);

  return current;
}

type StatItemProps = {
  target: number;
  suffix: string;
  label: string;
  shouldStart: boolean;
  isLast: boolean;
};

function StatItem({
  target,
  suffix,
  label,
  shouldStart,
  isLast,
}: StatItemProps) {
  const count = useCounterAnimation(target, 1800, shouldStart);

  return (
    <div
      className="flex flex-1 flex-col gap-2 py-10 px-8 text-center"
      style={{
        borderRight: isLast ? "none" : "1px solid rgba(27,58,45,0.25)",
      }}
    >
      <span className="font-heading text-[52px] font-bold leading-none text-forest">
        {count}
        {suffix}
      </span>
      <span
        className="font-body text-[12px] font-medium uppercase tracking-[1.5px] text-forest"
        style={{ opacity: 0.75 }}
      >
        {label}
      </span>
    </div>
  );
}

export default function StatsBar() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || started) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setStarted(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [started]);

  return (
    <div ref={containerRef} className="hidden items-stretch bg-gold sm:flex">
      <StatItem
        target={500}
        suffix="+"
        label="Active Students"
        shouldStart={started}
        isLast={false}
      />
      <StatItem
        target={8}
        suffix="+"
        label="Years of Excellence"
        shouldStart={started}
        isLast={false}
      />
      <StatItem
        target={15}
        suffix="+"
        label="Expert Tutors"
        shouldStart={started}
        isLast={false}
      />
      <StatItem
        target={20}
        suffix="+"
        label="Countries Served"
        shouldStart={started}
        isLast={true}
      />
    </div>
  );
}
