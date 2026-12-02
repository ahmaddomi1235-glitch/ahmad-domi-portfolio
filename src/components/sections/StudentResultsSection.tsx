"use client";

import { useState } from "react";
import type { Dictionary } from "@/content/dictionary";
import type { Locale } from "@/lib/i18n";
import { studentResults } from "@/content/studentResults";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { StudentResultCard } from "@/components/results/StudentResultCard";
import { StudentResultLightbox } from "@/components/results/StudentResultLightbox";
import { TestimonialQuotes } from "@/components/kb/Testimonials";
import { testimonials } from "@/content/testimonials";

export function StudentResultsSection({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const results = studentResults.filter((r) => r.category === "result");
  const messages = studentResults.filter((r) => r.category === "message");

  return (
    <section id="results" className="bg-white py-20 sm:py-24">
      <Container>
        <SectionHeading kicker={dict.studentResults.kicker} heading={dict.studentResults.heading} intro={dict.studentResults.description} />

        {results.length > 0 && (
          <div className="mt-10">
            <Reveal>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">{dict.studentResults.groupResults}</h3>
            </Reveal>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {results.map((result, i) => {
                const globalIndex = studentResults.indexOf(result);
                return (
                  <Reveal key={result.id} delay={i * 0.05}>
                    <StudentResultCard result={result} locale={locale} onOpen={() => setOpenIndex(globalIndex)} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {messages.length > 0 && (
          <div className="mt-12">
            <Reveal>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">{dict.studentResults.groupMessages}</h3>
            </Reveal>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {messages.map((result, i) => {
                const globalIndex = studentResults.indexOf(result);
                return (
                  <Reveal key={result.id} delay={i * 0.05}>
                    <StudentResultCard result={result} locale={locale} onOpen={() => setOpenIndex(globalIndex)} />
                  </Reveal>
                );
              })}
            </div>
          </div>
        )}

        {locale === "ar" && (
          <div className="mt-12">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-gold">رسائل الطلاب في الفصل الأول 2026/2027 (نصًا)</h3>
            <p className="mt-3 max-w-3xl leading-8 text-ink/80">
              منقولة من محادثات WhatsApp وInstagram بكلمات الطلاب بعد حذف الأسماء وأرقام الهواتف. كل الرسائل والنتائج، بما فيها Merit، في صفحة{" "}
              <a href="/btec-it/report-checking" className="font-medium text-navy underline decoration-gold underline-offset-4">
                تدقيق تقارير BTEC IT
              </a>
              .
            </p>
            <div className="mt-5">
              <TestimonialQuotes items={testimonials.filter((t) => t.kind !== "result")} />
            </div>
          </div>
        )}

        {openIndex !== null && (
          <StudentResultLightbox
            results={studentResults}
            index={openIndex}
            locale={locale}
            dict={dict}
            onClose={() => setOpenIndex(null)}
            onNavigate={setOpenIndex}
          />
        )}
      </Container>
    </section>
  );
}
