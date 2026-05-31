"use client";

import { useMemo, useState } from "react";
import OrnamentDivider from "../ui/OrnamentDivider";

const faqs = [
  { id: 1, category: 'getting-started', question: 'How do I get started with Noor Academy?', answer: 'Getting started is simple. Fill in our contact form or message us on WhatsApp, and our team will get back to you within 1 hour. We will discuss your goals, recommend the right course, and match you with a suitable tutor. Your first 7 days are completely free — no payment required.' },
  { id: 2, category: 'getting-started', question: 'What is included in the 7-day free trial?', answer: 'Your free trial includes full live one-on-one sessions with a qualified tutor, exactly as you would receive as a paying student. There is no credit card required, no commitment, and no hidden terms. If you are happy after the trial, you simply choose a plan and continue.' },
  { id: 3, category: 'getting-started', question: 'What age groups do you teach?', answer: 'We teach students of all ages — from children as young as 4 years old to adults of any age. Each course is tailored to the age and level of the student. We have dedicated tutors for young children and separate tutors experienced with adult learners.' },
  { id: 4, category: 'getting-started', question: 'Do I need any prior knowledge to join?', answer: 'Not at all. We welcome complete beginners with zero knowledge of Arabic or the Quran. Our Noorani Qaida course is specifically designed to take students from the very beginning. We also have courses for intermediate and advanced students.' },
  { id: 5, category: 'getting-started', question: 'Which countries do you teach in?', answer: 'We teach students in over 20 countries including the UK, UAE, Saudi Arabia, Canada, USA, Australia, Malaysia, and many more. Since all classes are online via Zoom or Skype, we can teach anyone anywhere in the world as long as you have an internet connection.' },
  { id: 6, category: 'courses', question: 'What courses do you offer?', answer: 'We offer a full range of Quran and Islamic courses including: Noorani Qaida (beginners), Quran with Tajweed, Quran Hifz (memorisation), Quran Tafseer, Islamic Essentials, Arabic Grammar, Hifz e Hadith, New Muslim Course, and Islamic Studies for Kids.' },
  { id: 7, category: 'courses', question: 'How long does each course take to complete?', answer: "Course duration varies depending on the programme and the student's pace. Noorani Qaida typically takes 3-6 months. Quran with Tajweed takes 6-12 months. Hifz is ability-based and can take several years. Islamic Essentials takes around 4 months. We always work at the student's own pace." },
  { id: 8, category: 'courses', question: 'Do you provide certificates upon completion?', answer: "Yes. We issue official completion certificates signed by the tutor at every major milestone. For Tajweed and Hifz completions, certificates carry the tutor's Ijazah chain. These are recognised certificates that carry genuine Islamic academic weight." },
  { id: 9, category: 'courses', question: 'Can adults join Quran courses or is it only for children?', answer: "All our courses are available for adults. In fact, we have many adult students who are learning the Quran for the first time or improving their recitation. Our tutors are experienced with adult learners and create a comfortable, judgement-free environment." },
  { id: 10, category: 'tutors', question: 'What qualifications do your tutors have?', answer: "All Noor Academy tutors hold an Ijazah — a certified chain of Quranic transmission that connects directly back to the Prophet Muhammad ﷺ. Our tutors are graduates of renowned Islamic institutions and have undergone thorough vetting before joining our team." },
  { id: 11, category: 'tutors', question: 'Can I choose a male or female tutor?', answer: 'Yes, absolutely. We have both male and female qualified tutors available. You can specify your preference when you sign up and we will match you accordingly. This is especially important to many of our families and we always accommodate this request.' },
  { id: 12, category: 'tutors', question: 'What happens if I am not happy with my tutor?', answer: 'If you are not satisfied with your assigned tutor for any reason, simply let us know and we will arrange a replacement immediately, completely free of charge. We want every student to feel comfortable and thrive — tutor compatibility matters enormously.' },
  { id: 13, category: 'tutors', question: 'Are tutors native Arabic speakers?', answer: "Many of our tutors are native Arabic speakers and graduates of Al-Azhar University and other leading Islamic institutions. We also have non-native tutors who are fully Ijazah-certified and experienced in teaching students from English-speaking backgrounds." },
  { id: 14, category: 'pricing', question: 'How much do classes cost?', answer: "Our plans start from £25/month for the Starter plan (2 sessions per week), £45/month for the Family plan (4 sessions per week, up to 2 students), and £70/month for the Intensive plan (daily sessions). All plans include a free 7-day trial before any payment." },
  { id: 15, category: 'pricing', question: 'Do you offer pricing in USD or AED?', answer: 'Yes. While our listed prices are in GBP, we accommodate students from the Gulf, USA, Canada, and Australia with local currency pricing. Please WhatsApp us directly for current USD or AED rates as these are updated periodically.' },
  { id: 16, category: 'pricing', question: 'Is there a long-term contract or lock-in period?', answer: 'No. There are no long-term contracts, no lock-in periods, and no cancellation fees. You can pause, adjust, or cancel your subscription at any time. We believe our quality speaks for itself — you stay because you want to, not because you are locked in.' },
  { id: 17, category: 'pricing', question: 'What payment methods do you accept?', answer: 'We accept all major payment methods including bank transfer, debit/credit cards, and online payment links. For Gulf students, we also arrange convenient local payment options. Our team will confirm the easiest payment method for your region when you sign up.' },
  { id: 18, category: 'schedule', question: 'What time slots are available for classes?', answer: "Classes are available 7 days a week from 6am to 10pm UK time. This covers morning, afternoon, and evening slots to accommodate students across all time zones — from Australia and the Far East to the Americas." },
  { id: 19, category: 'schedule', question: 'Can I reschedule a class if something comes up?', answer: 'Yes. You can reschedule any class with at least 24 hours notice at no charge. We understand that family life is unpredictable. Simply message your tutor or our support team and we will arrange an alternative slot that works for you.' },
  { id: 20, category: 'schedule', question: 'How long is each class session?', answer: "Standard sessions are 30 minutes long, which is ideal for children and for regular Quran recitation practice. Hifz (memorisation) students typically have 1-hour sessions. Session length can be adjusted based on the student's age, concentration level, and course requirements." },
  { id: 21, category: 'safety', question: 'How do you ensure child safety in online classes?', answer: 'Child safety is our highest priority. All sessions are conducted on Zoom or Skype in a transparent, recorded environment. Parents are welcome to sit in on any class at any time without prior notice. All tutors are background-checked before joining Noor Academy. Sessions are recorded and available for parents to review.' },
  { id: 22, category: 'safety', question: 'Can parents monitor or sit in on classes?', answer: 'Absolutely. Parents are encouraged to sit in on any session at any time. There is no need to give notice — this is a completely open policy. All sessions are also recorded so parents can review classes at their convenience. Full transparency is a core principle of how we operate.' },
  { id: 23, category: 'technical', question: 'What technology do I need for classes?', answer: "All you need is a device with a camera and microphone (smartphone, tablet, laptop, or desktop) and a stable internet connection. Classes are conducted via Zoom or Skype, both of which are free to download. Our team will help you set up before your first session if needed." },
  { id: 24, category: 'technical', question: 'What if I have technical issues during a class?', answer: 'If you experience technical issues during a session, simply contact your tutor or our support team via WhatsApp. The session will be rescheduled or extended at no cost to you. We also recommend having the WhatsApp number of your tutor saved so you can quickly communicate any issues.' },
];

const categories = [
  { key: 'all', label: 'All Questions', count: 24 },
  { key: 'getting-started', label: 'Getting Started', count: 5 },
  { key: 'courses', label: 'Courses', count: 4 },
  { key: 'tutors', label: 'Our Tutors', count: 4 },
  { key: 'pricing', label: 'Pricing', count: 4 },
  { key: 'schedule', label: 'Scheduling', count: 3 },
  { key: 'safety', label: 'Safety', count: 2 },
  { key: 'technical', label: 'Technical', count: 2 },
];

export default function Faq() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [openId, setOpenId] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return faqs;
    return faqs.filter((f) => f.category === activeCategory);
  }, [activeCategory]);

  return (
    <section className="bg-cream pt-16 pb-24 px-[5%] min-h-[80vh]">
      <div className="max-w-[1100px] mx-auto">
        <div className="text-center mb-16">
          <div className="font-body text-[11px] font-bold uppercase tracking-[2px] text-gold text-center mb-2.5">Help Centre</div>
          <h1 className="font-heading text-[clamp(36px,5vw,56px)] font-bold text-ink leading-[1.2] mb-4">Frequently Asked <em className="italic" style={{ color: 'var(--gold-light)' }}>Questions</em></h1>
          <p className="font-body text-[16px] font-light text-muted mx-auto" style={{ lineHeight: 1.78, maxWidth: 580 }}>
            Everything you need to know about Noor Academy. Can&apos;t find an answer? WhatsApp us and we&apos;ll reply within the hour.
          </p>
        </div>

        <div className="text-center mb-16">
          <a href="https://wa.me/447XXXXXXXXX" className="inline-flex items-center gap-2.5" style={{ background: 'rgba(37,211,102,0.1)', border: '1px solid rgba(37,211,102,0.25)', color: '#16a34a', padding: '0.625rem 1.25rem', borderRadius: '9999px', textDecoration: 'none', transition: 'all 200ms' }}>
            <svg viewBox="0 0 24 24" fill="#16a34a" style={{ width: 18, height: 18 }}>
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            <span className="font-body text-[13px] font-semibold" style={{ color: '#16a34a' }}>Chat with us on WhatsApp</span>
          </a>
        </div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-12">
          <aside className="sticky top-[90px] self-start">
            <div className="mb-4 font-body text-[11px] font-bold uppercase tracking-[2px] text-muted">Browse by topic</div>
            <div className="flex flex-col gap-2">
              {categories.map((c) => {
                const active = c.key === activeCategory;
                return (
                  <button
                    key={c.key}
                    onClick={() => setActiveCategory(c.key)}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg text-left w-full transition-all"
                    style={{
                      background: active ? 'var(--forest)' : 'transparent',
                      color: active ? 'var(--cream)' : 'var(--muted)',
                      boxShadow: active ? '0 4px 16px rgba(22,46,34,0.2)' : 'none',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <span className="font-body text-[13px] font-medium">{c.label}</span>
                    <span style={{ marginLeft: 'auto', background: active ? 'rgba(184,137,42,0.2)' : 'rgba(184,137,42,0.1)', color: active ? 'var(--gold-light)' : 'var(--gold-dark)', fontSize: '10px', fontWeight: 700, padding: '0 8px', borderRadius: 999 }}>{c.count}</span>
                  </button>
                )
              })}
            </div>
          </aside>

          <div>
            {filtered.map((f) => {
              const isOpen = openId === f.id;
              return (
                <div key={f.id} className="mb-3 rounded-xl overflow-hidden transition-all" style={{ border: '1px solid var(--parchment)', boxShadow: isOpen ? '0 4px 20px rgba(184,137,42,0.06)' : 'none', borderColor: isOpen ? 'rgba(184,137,42,0.3)' : 'var(--parchment)' }}>
                  <button
                    className="w-full flex items-center justify-between px-6 py-5 bg-white text-left gap-4"
                    onClick={() => setOpenId(isOpen ? null : f.id)}
                    style={{ border: 'none', cursor: 'pointer' }}
                  >
                    <div className="font-body text-[15px] font-semibold text-ink" style={{ lineHeight: 1.4 }}>{f.question}</div>
                    <div className="w-8 h-8 flex items-center justify-center rounded-full transition-all" style={{ background: isOpen ? 'var(--gold)' : 'var(--emerald-tint)', color: isOpen ? 'var(--forest)' : 'var(--forest-light)', flexShrink: 0 }}>
                      {isOpen ? (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}>
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      ) : (
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}>
                          <line x1="12" y1="5" x2="12" y2="19" />
                          <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0" style={{ background: 'var(--cream)', borderTop: '1px solid var(--parchment)' }}>
                      <div className="font-body text-[14px] font-light text-muted" style={{ lineHeight: 1.8 }}>
                        {f.answer}
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        <div className="mt-20">
          <div className="bg-forest rounded-2xl py-14 px-10 mx-auto max-w-[700px] text-center relative overflow-hidden">
            <div style={{ position: 'absolute', inset: 0, opacity: 0.07, backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'80\' height=\'80\'%3E%3Cg fill=\'none\' stroke=\'%23B8892A\' stroke-width=\'0.6\' opacity=\'0.1\'%3E%3Cpath d=\'M40 0 L80 40 L40 80 L0 40 Z\'/%3E%3Ccircle cx=\'40\' cy=\'40\' r=\'15\'/%3E%3C/g%3E%3C/svg%3E")' }} />

            <div className="relative z-1">
              <OrnamentDivider />
              <h2 className="font-heading text-[32px] font-bold text-cream mb-3">Still have questions?</h2>
              <p className="font-body text-[15px] font-light" style={{ color: 'rgba(249,244,236,0.55)', lineHeight: 1.75, marginBottom: '2rem' }}>
                Our team is available 7 days a week. Reach out on WhatsApp and we will personally answer any question you have.
              </p>

              <div className="flex gap-3 justify-center flex-wrap">
                <a href="https://wa.me/447XXXXXXXXX" className="inline-flex items-center gap-2 bg-[#25D366] text-white py-3.5 px-7 rounded-xl font-body text-[13px] font-bold uppercase tracking-[1px] transition-all" style={{ textDecoration: 'none' }}>
                  WhatsApp Us Now
                </a>

                <a href="/#contact" className="inline-flex items-center gap-2 bg-gold text-forest py-3.5 px-7 rounded-xl font-body text-[13px] font-bold uppercase tracking-[1px] transition-all" style={{ textDecoration: 'none' }}>
                  Start Free Trial
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
