import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuthorCard } from "@/components/kb/AuthorCard";
import { ContactCta } from "@/components/kb/ContactCta";
import { PageHeader, Section } from "@/components/kb/Layout";
import { serviceGraph } from "@/lib/seo/jsonld";
import { intentFor, seoMeta } from "@/lib/seo/intent";
import { getUnits } from "@/lib/kb/queries";
import { lessonsPath } from "@/config/services";

export const metadata = seoMeta(lessonsPath);

const crumbs = [
  { name: "الرئيسية", path: "/" },
  { name: "BTEC IT", path: "/btec-it" },
  { name: "دروس خصوصية BTEC IT", path: lessonsPath },
];

export default function PrivateLessonsPage() {
  const intent = intentFor(lessonsPath)!;
  const units = getUnits();
  const description =
    "دروس خصوصية في جميع مواد BTEC IT مع أحمد دومي: أونلاين من أي مدينة، ووجاهيًا في إربد وعمّان والزرقاء، بالعربي مع المصطلحات الإنجليزية، مع فهم متطلبات التقييم وتدقيق التقرير الذي يكتبه الطالب بنفسه.";

  return (
    <>
      <JsonLd
        data={serviceGraph({
          path: lessonsPath,
          name: "دروس خصوصية BTEC IT مع أحمد دومي",
          description,
          serviceType: "Private tutoring: BTEC IT (online and in person)",
          crumbs,
          areaServed: ["Irbid", "Amman", "Zarqa"],
        })}
      />
      <PageHeader
        crumbs={crumbs}
        title={intent.h1}
        titleEn="BTEC IT private lessons with Ahmad Domi — online and in person"
        lead={
          <p>
            أحمد دومي مدرّس BTEC IT منذ سنتين، يقدّم <strong>دروسًا خصوصية في جميع مواد BTEC IT</strong>: <strong>وجاهيًا في إربد وعمّان والزرقاء</strong>، و<strong>أونلاين من أي مدينة</strong>، بالعربي مع
            المصطلحات الإنجليزية. للاستفسار عن الأسعار وتفاصيل الحجز تواصل معه مباشرة.
          </p>
        }
      />

      <Section title="خيارات الدروس" id="options">
        <ul className="grid gap-4 sm:grid-cols-2">
          <li className="rounded-2xl border border-line bg-white p-5">
            <p className="font-semibold">دروس أونلاين</p>
            <p className="mt-2 leading-8 text-ink/85">درس خصوصي في BTEC IT عن بُعد مع أحمد دومي من أي مدينة في الأردن، بالعربي مع المصطلحات الإنجليزية.</p>
          </li>
          <li className="rounded-2xl border border-line bg-white p-5">
            <p className="font-semibold">دروس وجاهية</p>
            <p className="mt-2 leading-8 text-ink/85">درس خصوصي في BTEC IT وجهًا لوجه مع أحمد دومي في إربد أو عمّان أو الزرقاء.</p>
          </li>
        </ul>
        <p className="mt-4 text-sm text-muted">
          لا تحدد هذه الصفحة الأسعار ولا العنوان الدقيق للدرس الوجاهي ولا المواعيد ولا مدة الحصة الدنيا؛ للاستفسار عنها تواصل قبل الحجز.
        </p>
      </Section>

      <Section title="ماذا يشرح أحمد؟" id="subjects" className="pt-0">
        <p className="mb-4 max-w-3xl leading-8 text-ink/85">
          يدرّس أحمد دومي جميع مواد BTEC IT للصف العاشر والأول الثانوي والتوجيهي، مع فهم مصطلحات التقييم وكيف يكتب الطالب تقريره بنفسه. هذه الوحدات التي تغطيها شروحاته المنشورة هنا؛ لتأكيد
          الوحدة والمستوى المطلوبين تواصل قبل الحجز.
        </p>
        <ul className="grid gap-3 sm:grid-cols-2">
          {units.map((u) => (
            <li key={u.id} className="rounded-xl border border-line bg-white p-4 leading-7">
              <Link href={`/btec-it/${u.slug}`} className="font-medium text-navy underline decoration-gold underline-offset-4">
                {u.title_ar}
              </Link>
              <span lang="en" dir="ltr" className="block text-sm text-muted">
                {u.title_en}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="من هو المدرّس؟" id="teacher" className="pt-0">
        <div className="kb-prose">
          <p>
            أحمد دومي (<bdi lang="en" dir="ltr">Ahmad Domi</bdi>) مدرّس BTEC IT في الأردن منذ سنتين: يدرّس على منصة أساس التعليمية منذ سنة ولا يزال، ويدرّس طلبة BTEC IT خصوصيًا. دقّق أكثر من 730 نسخة
            من تقارير الطلاب خلال تشرين الأول وتشرين الثاني 2026 (<Link href="/btec-it/report-checking">تدقيق التقارير</Link>). يحمل بكالوريوس في الأمن السيبراني من جامعة آل البيت، وشهادات CEH وeJPTv2 وCCNA. تفاصيل خبرته في صفحة <Link href="/about">عن أحمد دومي</Link>، وشروحاته المجانية في <Link href="/btec-it">قاعدة معرفة BTEC IT</Link> وعلى قناته في YouTube.
          </p>
        </div>
      </Section>

      <Section title="حدود الدروس" id="limits" className="pt-0">
        <ul className="list-disc space-y-2 ps-6 leading-8">
          <li>الدروس شرح وإرشاد تعليمي؛ أحمد لا يكتب التقارير ولا أي جزء من الأعمال المقيَّمة عن الطالب، بل يدقّق ما يكتبه الطالب ويعطيه ملاحظات.</li>
          <li>لا تضمن الدروس علامة معيّنة (Pass أو Merit أو Distinction).</li>
          <li>الدروس ليست معتمدة من Pearson ولا مرتبطة بها رسميًا.</li>
        </ul>
      </Section>

      <Section title="البطاقة التعليمية" id="card" className="pt-0">
        <p className="leading-8 text-ink/85">
          إن كنت تفضّل شرحًا مصوّرًا تعود إليه في أي وقت فتعرّف على{" "}
          <Link href="/btec-it-card" className="font-medium text-navy underline decoration-gold underline-offset-4">
            بطاقة أحمد دومي التعليمية لـ BTEC IT
          </Link>
          ، ويشمل معها تدقيق التقرير الذي يكتبه الطالب بنفسه (ملاحظات فقط). وللتعرّف على أسلوب الشرح قبل الحجز شاهد{" "}
          <Link href="/videos" className="font-medium text-navy underline decoration-gold underline-offset-4">
            فيديوهاته المجانية
          </Link>{" "}
          أو اقرأ <Link href="/btec-it/assessment" className="font-medium text-navy underline decoration-gold underline-offset-4">دليل التقييم وكتابة التقارير</Link>.
        </p>
      </Section>

      <Section title="التواصل والحجز" id="contact" className="pt-0">
        <ContactCta track="lessons-page" kind="lessons" />
      </Section>

      <Section id="author" className="pt-0">
        <AuthorCard lastReviewed="2026-12-02" sources={[]} />
      </Section>
    </>
  );
}
