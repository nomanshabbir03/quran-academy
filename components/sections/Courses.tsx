"use client";

import { useEffect, useMemo, useState } from "react";
import OrnamentDivider from "@/components/ui/OrnamentDivider";
import CourseCard from "@/components/ui/CourseCard";

const courses = [
  {
    id: 1,
    tag: "Beginner",
    tagStyle: "beginner",
    title: "Noorani Qaida",
    description:
      "The ideal first step for children and adult beginners starting from zero Arabic knowledge.",
    duration: "⏱ 30 min/session",
    ages: "Ages 4+",
    length: "Ability-based",
    includes: [
      "Arabic letter recognition & sounds",
      "Basic Tajweed from day one",
      "Completion certificate",
    ],
    level: "Beginner",
    categories: ["kids", "quran", "adult"],
  },
  {
    id: 2,
    tag: "Most Popular",
    tagStyle: "popular",
    title: "Quran with Tajweed",
    description:
      "Master correct and beautiful Quranic recitation with full Tajweed rules from qualified tutors.",
    duration: "⏱ 30 min/session",
    ages: "Ages 7+",
    length: "6–12 months",
    includes: [
      "Full Tajweed rules — Ghunna, Ikhfa, Izhaar",
      "Makhaarij al-Huroof training",
      "Signed completion certificate",
    ],
    level: "All levels",
    categories: ["quran", "adult", "kids"],
  },
  {
    id: 3,
    tag: "Hifz / Memorisation",
    tagStyle: "advanced",
    title: "Quran Hifz Course",
    description:
      "A dedicated, structured programme for students aiming to become a Hafiz-e-Quran.",
    duration: "⏱ 1 hour/session",
    ages: "Ages 6+",
    length: "Ability-based",
    includes: [
      "Systematic daily memorisation plan",
      "Built-in daily revision sessions",
      "Qualified Hafiz tutors only",
    ],
    level: "Advanced",
    categories: ["hifz", "kids", "adult"],
  },
  {
    id: 4,
    tag: "Islamic Studies",
    tagStyle: "islamic",
    title: "Islamic Essentials",
    description:
      "Aqeedah, Fiqh, Salah, and daily Islamic knowledge — the complete foundation for every Muslim.",
    duration: "⏱ 30 min/session",
    ages: "All ages",
    length: "4 months",
    includes: [
      "Fundamentals of Aqeedah & Tawhid",
      "Practical Salah training",
      "Seerah of the Prophet ﷺ",
    ],
    level: "All levels",
    categories: ["islamic", "adult", "kids"],
  },
  {
    id: 5,
    tag: "Arabic Language",
    tagStyle: "advanced",
    title: "Arabic Grammar Course",
    description:
      "Learn to read, understand and communicate in Arabic — the language of the Quran and Deen.",
    duration: "⏱ 30 min/session",
    ages: "Ages 10+",
    length: "9 months",
    includes: [
      "Nahw & Sarf (Arabic grammar)",
      "Quranic Arabic focus",
      "Reading & comprehension skills",
    ],
    level: "Intermediate",
    categories: ["arabic", "adult"],
  },
  {
    id: 6,
    tag: "Quran",
    tagStyle: "islamic",
    title: "Quran Tafseer Course",
    description:
      "Deep understanding of the meaning and context of the Quran — taught in clear, accessible English.",
    duration: "⏱ 30 min/session",
    ages: "Adults",
    length: "10 months",
    includes: [
      "Verse-by-verse explanation",
      "Historical context & Asbab al-Nuzool",
      "English & Urdu medium available",
    ],
    level: "Advanced",
    categories: ["quran", "adult"],
  },
  {
    id: 7,
    tag: "Hadith",
    tagStyle: "hadith",
    title: "Hifz e Hadith Course",
    description:
      "Memorise and understand the most important Ahadith of the Prophet ﷺ for everyday Muslim life.",
    duration: "⏱ 30 min/session",
    ages: "Ages 8+",
    length: "2 months",
    includes: [
      "40 essential Ahadith covered",
      "Meaning & application explained",
      "Memorisation techniques provided",
    ],
    level: "All levels",
    categories: ["islamic", "adult", "kids"],
  },
  {
    id: 8,
    tag: "New Muslims",
    tagStyle: "kids",
    title: "New Muslim Course",
    description:
      "Specially designed for those who have embraced Islam — a warm, judgement-free foundation in the Deen.",
    duration: "⏱ 30 min/session",
    ages: "Adults",
    length: "3 months",
    includes: [
      "Kalimah, Salah & basics of Islam",
      "Gentle, supportive environment",
      "Multi-lingual tutors available",
    ],
    level: "Beginner",
    categories: ["new", "adult"],
  },
  {
    id: 9,
    tag: "For Children",
    tagStyle: "kids",
    title: "Islamic Studies for Kids",
    description:
      "Fun, age-appropriate Islamic education covering Dua, Salah, Aqeedah, and good character.",
    duration: "⏱ 30 min/session",
    ages: "Ages 4–12",
    length: "1 month+",
    includes: [
      "Daily Duas & Salah taught",
      "Islamic manners & character",
      "Taharah & Fiqh basics for kids",
    ],
    level: "Beginner",
    categories: ["kids", "islamic"],
  },
] as const;

const filterButtons = [
  { label: "All Courses", key: "all" },
  { label: "For Children", key: "kids" },
  { label: "For Adults", key: "adult" },
  { label: "Quran", key: "quran" },
  { label: "Hifz / Memorisation", key: "hifz" },
  { label: "Islamic Studies", key: "islamic" },
  { label: "Arabic Language", key: "arabic" },
  { label: "New Muslims", key: "new" },
] as const;

type CourseCategory =
  | "kids"
  | "adult"
  | "quran"
  | "hifz"
  | "islamic"
  | "arabic"
  | "new";

type FilterKey = CourseCategory | "all";

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    setShowAll(false);
  }, [activeFilter]);

  const filteredCourses = useMemo(() => {
    if (activeFilter === "all") {
      return courses;
    }

    return courses.filter((course) =>
      (course.categories as readonly CourseCategory[]).includes(
        activeFilter as CourseCategory
      )
    );
  }, [activeFilter]);

  const visibleCourses = showAll ? filteredCourses : filteredCourses.slice(0, 6);

  return (
    <section id="courses" className="bg-cream-warm py-24 px-[5%]">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-3 flex flex-col items-center justify-center">
          <OrnamentDivider />
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold opacity-60" />
            <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
            <span className="h-px w-12 bg-gold opacity-60" />
          </div>
        </div>

        <div className="mb-2.5 text-center font-body text-[11px] font-bold uppercase tracking-[2px] text-gold">
          All Programmes
        </div>

        <h2 className="mb-3.5 text-center font-heading text-[clamp(28px,3.8vw,44px)] font-bold leading-[1.2] text-ink">
          Choose Your <em className="italic text-gold-light">Course</em>
        </h2>

        <p className="mx-auto mb-8 max-w-[560px] text-center font-body text-[15px] font-light leading-[1.78] text-muted">
          From complete beginners to advanced scholars — a course for every Muslim at every level.
        </p>

        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {filterButtons.map((button) => {
            const isActive = activeFilter === button.key;

            return (
              <button
                key={button.key}
                type="button"
                className="cursor-pointer rounded-sm border px-4 py-2 font-body text-[12.5px] font-medium transition-all duration-200"
                style={{
                  borderWidth: "1.5px",
                  borderColor: isActive ? "var(--gold)" : "var(--parchment)",
                  background: isActive ? "var(--gold)" : "white",
                  color: isActive ? "var(--forest)" : "var(--muted)",
                  fontWeight: isActive ? 700 : 500,
                }}
                onClick={() => {
                  setActiveFilter(button.key);
                  setShowAll(false);
                }}
              >
                {button.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleCourses.map((course) => (
            <CourseCard
              key={course.id}
              tag={course.tag}
              tagStyle={course.tagStyle}
              title={course.title}
              description={course.description}
              duration={course.duration}
              ages={course.ages}
              length={course.length}
              includes={[...course.includes]}
              level={course.level}
            />
          ))}
        </div>

        {filteredCourses.length > 6 ? (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              className="cursor-pointer rounded-sm border px-8 py-3 font-body text-[12px] font-semibold uppercase tracking-[1.5px] transition-all duration-200 hover:bg-forest-mid hover:text-cream"
              style={{
                border: "1.5px solid var(--forest-mid)",
                color: "var(--forest-mid)",
              }}
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "← Show Less" : "View All Courses →"}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
