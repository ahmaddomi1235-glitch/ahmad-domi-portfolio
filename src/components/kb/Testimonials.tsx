import type { Testimonial } from "@/content/testimonials";

function GradeChip({ grade }: { grade?: string }) {
  if (!grade) return null;
  const tone = grade === "D" ? "border-gold/40 bg-gold/10 text-[#7a5c24]" : "border-line bg-ivory text-ink";
  return (
    <span lang="en" dir="ltr" className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${tone}`}>
      {grade === "D" ? "Distinction" : grade === "M" ? "Merit" : "Pass"}
    </span>
  );
}

/** Student messages as readable text (transcribed from screenshots; names removed). */
export function TestimonialQuotes({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((t) => (
        <li key={t.id} className="flex flex-col rounded-2xl border border-line bg-white p-5">
          <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-muted">
            <GradeChip grade={t.grade} />
            {t.subject && <span>{t.subject}</span>}
            {t.from === "parent" && <span>رسالة من أحد الأهالي</span>}
          </div>
          {t.context && <p className="mb-2 text-sm text-muted">({t.context})</p>}
          <blockquote className="leading-8 text-ink/90">
            <p>«{t.text}»</p>
          </blockquote>
        </li>
      ))}
    </ul>
  );
}

/** Short result messages (one line each), including Merits the students were not happy with. */
export function TestimonialResults({ items }: { items: Testimonial[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <li key={t.id} className="flex items-start gap-2 rounded-xl border border-line bg-white p-3 text-sm leading-7">
          <GradeChip grade={t.grade} />
          <span className="text-ink/85">
            «{t.text}»{t.subject ? <span className="text-muted"> — {t.subject}</span> : null}
          </span>
        </li>
      ))}
    </ul>
  );
}
