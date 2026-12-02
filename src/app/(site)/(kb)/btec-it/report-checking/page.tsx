import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuthorCard } from "@/components/kb/AuthorCard";
import { ContactCta } from "@/components/kb/ContactCta";
import { PageHeader, Section } from "@/components/kb/Layout";
import { TestimonialQuotes, TestimonialResults } from "@/components/kb/Testimonials";
import { serviceGraph } from "@/lib/seo/jsonld";
import { intentFor, seoMeta } from "@/lib/seo/intent";
import { reportCheckStats, testimonialsByKind } from "@/content/testimonials";
import { lessonsPath } from "@/config/services";

const path = "/btec-it/report-checking";
export const metadata = seoMeta(path);

const crumbs = [
  { name: "الرئيسية", path: "/" },
  { name: "BTEC IT", path: "/btec-it" },
  { name: "تدقيق تقارير BTEC IT", path },
];

const link = "font-medium text-navy underline decoration-gold underline-offset-4";

export default function ReportCheckingPage() {
  const intent = intentFor(path)!;
  const n = reportCheckStats.versions;
  const description = `تدقيق تقارير BTEC IT مع أحمد دومي: الطالب يكتب تقريره بنفسه، وأحمد يقرأه ويقارنه بمعايير التقييم ويعطيه ملاحظات، ثم يعدّل الطالب بنفسه. أكثر من ${n} نسخة تقرير دقّقها خلال ${reportCheckStats.period}.`;

  return (
    <>
      <JsonLd
        data={serviceGraph({
          path,
          name: "تدقيق تقارير BTEC IT مع أحمد دومي",
          description,
          serviceType: "Feedback on BTEC IT student reports (the student writes; feedback only)",
          crumbs,
        })}
      />
      <PageHeader
        crumbs={crumbs}
        title={intent.h1}
        titleEn="BTEC IT report checking with Ahmad Domi — the student writes, Ahmad gives feedback"
        lead={
          <p>
            <strong>الطالب يكتب تقريره بنفسه، وأحمد دومي يدقّقه.</strong> يقرأ أحمد التقرير ويقارنه بمعايير التقييم (Pass وMerit وDistinction)، ويكتب للطالب ملاحظات: ما الناقص، وأين لم يحقق
            المعيار، وكيف يحسّنه. ثم يعدّل الطالب بنفسه ويعيد الإرسال إن احتاج. أحمد لا يكتب أي جزء من التقرير.
          </p>
        }
      >
        <dl className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gold/40 bg-gold/10 p-4">
            <dt className="text-sm text-muted">نسخ تقارير دقّقها أحمد</dt>
            <dd className="mt-1 text-2xl font-bold">أكثر من {n}</dd>
            <dd className="text-sm text-muted">خلال {reportCheckStats.period}، شاملةً النسخ المعدّلة التي أعاد الطلاب إرسالها.</dd>
          </div>
          <div className="rounded-2xl border border-line bg-white p-4">
            <dt className="text-sm text-muted">خبرة في تدريس BTEC IT وتدقيق التقارير</dt>
            <dd className="mt-1 text-2xl font-bold">سنتان</dd>
            <dd className="text-sm text-muted">على منصة أساس التعليمية (سنة، ولا يزال مستمرًا) وكمدرّس مستقل.</dd>
          </div>
          <div className="rounded-2xl border border-line bg-white p-4">
            <dt className="text-sm text-muted">المواد</dt>
            <dd className="mt-1 text-2xl font-bold">جميع مواد BTEC IT</dd>
            <dd className="text-sm text-muted">الأمن السيبراني، الذكاء الاصطناعي، نمذجة البيانات، البرمجة، إدارة المشاريع وغيرها.</dd>
          </div>
        </dl>
      </PageHeader>

      <Section title="كيف يتم التدقيق؟" id="how">
        <ol className="list-decimal space-y-3 ps-6 leading-8">
          <li>الطالب يكتب تقريره كاملًا بنفسه، ويرسل الملف إلى أحمد.</li>
          <li>أحمد يقرأ التقرير ويقارن كل جزء بمعيار التقييم المطلوب في المهمة الرسمية.</li>
          <li>
            يرسل أحمد للطالب ملاحظات محددة، مثلًا: «وضّح شو بتعمل الدالة»، أو «هذا الجزء وصف وليس تحليلًا، والمعيار يطلب Analyse».
          </li>
          <li>الطالب يعدّل تقريره بنفسه، ويرسل النسخة الجديدة إن أراد تدقيقًا آخر.</li>
        </ol>
        <p className="mt-4 leading-8 text-ink/85">
          لهذا يتجاوز عدد النسخ المدقّقة عدد الطلاب: التقرير الواحد قد يمر بأكثر من نسخة حتى يحقق الطالب المعيار الذي يريده.
        </p>
      </Section>

      <Section title="ما الذي لا يفعله أحمد" id="limits" className="pt-0">
        <ul className="list-disc space-y-2 ps-6 leading-8">
          <li>لا يكتب التقرير ولا أي جزء منه، ولا يحل المهمة عن الطالب.</li>
          <li>لا يضمن علامة معيّنة: العلامة يضعها معلم الطالب في المدرسة، ثم المدقق الداخلي.</li>
          <li>ليس مقيّمًا (Assessor) ولا مدققًا داخليًا (IV) في مدرسة الطالب، وملاحظاته تعليمية فقط.</li>
          <li>الخدمة ليست معتمدة من Pearson ولا مرتبطة بها رسميًا.</li>
        </ul>
      </Section>

      <Section title="ماذا قال الطلاب عن التعديلات؟" id="feedback" className="pt-0">
        <p className="mb-5 max-w-3xl leading-8 text-ink/85">
          رسائل أرسلها طلاب إلى أحمد في الفصل الأول من العام الدراسي 2026/2027، منقولة من محادثات WhatsApp وInstagram بكلماتهم، بعد حذف الأسماء وأرقام الهواتف.
        </p>
        <TestimonialQuotes items={[...testimonialsByKind("report"), ...testimonialsByKind("card")]} />
      </Section>

      <Section title="رسائل أخرى عن الشرح والدروس" id="teaching" className="pt-0">
        <TestimonialQuotes items={testimonialsByKind("teaching")} />
      </Section>

      <Section title="نتائج أرسلها الطلاب كما هي" id="results" className="pt-0">
        <p className="mb-5 max-w-3xl leading-8 text-ink/85">
          ليست كل النتائج Distinction: بعض الطلاب حصلوا على Merit، وبعضهم لم يكن راضيًا عنها. ننقلها كما وصلت.
        </p>
        <TestimonialResults items={testimonialsByKind("result")} />
      </Section>

      <Section title="كيف تحصل على تدقيق تقريرك؟" id="how-to-get" className="pt-0">
        <p className="leading-8 text-ink/85">
          تدقيق التقرير مشمول مع{" "}
          <Link href="/btec-it-card" className={link}>
            بطاقة أحمد دومي التعليمية لـ BTEC IT
          </Link>
          ، ومع{" "}
          <Link href={lessonsPath} className={link}>
            الدروس الخصوصية
          </Link>{" "}
          (أونلاين، أو وجاهيًا في إربد وعمّان والزرقاء). وإن أردت أن تفهم معايير التقييم قبل أن تكتب فاقرأ{" "}
          <Link href="/btec-it/assessment" className={link}>
            دليل كتابة تقارير BTEC
          </Link>
          .
        </p>
        <div className="mt-6">
          <ContactCta track="report-checking-page" kind="card" />
        </div>
      </Section>

      <Section id="author" className="pt-0">
        <AuthorCard lastReviewed="2026-12-02" sources={[]} />
      </Section>
    </>
  );
}
