import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { AuthorCard } from "@/components/kb/AuthorCard";
import { ContactCta } from "@/components/kb/ContactCta";
import { PageHeader, Section } from "@/components/kb/Layout";
import { TestimonialQuotes } from "@/components/kb/Testimonials";
import { testimonialsByKind } from "@/content/testimonials";
import { cardGraph } from "@/lib/seo/jsonld";
import { seoMeta } from "@/lib/seo/intent";
import { getProduct, getUnit, getUnitById } from "@/lib/kb/queries";
import { cardName, lessonsPath } from "@/config/services";

export const metadata = seoMeta("/btec-it-card");

const crumbs = [
  { name: "الرئيسية", path: "/" },
  { name: "بطاقة أحمد دومي التعليمية — BTEC IT", path: "/btec-it-card" },
];

export default function CardPage() {
  const p = getProduct("btec-it-card")!;

  return (
    <>
      <JsonLd data={cardGraph({ name: cardName, description: p.summary, crumbs })} />
      <PageHeader
        crumbs={crumbs}
        title="بطاقة أحمد دومي التعليمية — BTEC IT"
        titleEn="Ahmad Domi BTEC IT Card"
        lead={
          <p>
            بطاقة تعليمية مدفوعة لطلبة BTEC IT من أحمد دومي: شروحات مصوّرة بالعربي مع المصطلحات الإنجليزية ومواد دعم وإرشاد للواجبات، و
            <strong>تدقيق التقرير الذي يكتبه الطالب بنفسه مشمول مع البطاقة</strong>: أحمد يقرأ التقرير ويعطي ملاحظات، ولا يكتب أي جزء منه. يمكنك مشاهدة أول فيديو مجانًا قبل أن تقرر.
          </p>
        }
      />

      <Section title="الخلاصة" id="summary">
        <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          <div className="bg-white p-5">
            <dt className="text-sm text-muted">المنتج</dt>
            <dd className="mt-1 font-semibold">بطاقة أحمد دومي التعليمية — BTEC IT</dd>
          </div>
          <div className="bg-white p-5">
            <dt className="text-sm text-muted">الأسعار وتفاصيل الاشتراك</dt>
            <dd className="mt-1 font-semibold">
              <a href="#contact" className="text-navy underline decoration-gold underline-offset-4">
                تواصل لمعرفة الأسعار والتفاصيل
              </a>
            </dd>
          </div>
          <div className="bg-white p-5">
            <dt className="text-sm text-muted">تدقيق تقرير الطالب</dt>
            <dd className="mt-1 font-semibold">مشمول مع البطاقة (ملاحظات فقط، الطالب يكتب تقريره بنفسه)</dd>
          </div>
          <div className="bg-white p-5">
            <dt className="text-sm text-muted">المقدِّم</dt>
            <dd className="mt-1 font-semibold">
              <Link href="/about" className="text-navy underline decoration-gold underline-offset-4">
                أحمد دومي
              </Link>
              ، مدرّس BTEC IT في الأردن
            </dd>
          </div>
          <div className="bg-white p-5">
            <dt className="text-sm text-muted">قبل الحجز</dt>
            <dd className="mt-1 font-semibold">أول فيديو مجاني من البطاقة</dd>
          </div>
          <div className="bg-white p-5">
            <dt className="text-sm text-muted">الموقع الرسمي</dt>
            <dd className="mt-1 font-semibold">
              <bdi dir="ltr">ahmaddomiedu.com</bdi>
            </dd>
          </div>
        </dl>
      </Section>

      <Section title="ما هي البطاقة؟" id="what" className="pt-0">
        <div className="kb-prose">
          <p>
            البطاقة مادة تعليمية مدفوعة يقدّمها أحمد دومي لطلبة BTEC IT. تجمع شرحًا مصوّرًا للوحدة بالعربي مع المصطلحات الإنجليزية، ومواد دعم، وإرشادًا لمتطلبات الواجبات، ومتابعة للاستفسارات.
          </p>
          <p>
            الصفحات العامة في هذا الموقع (<Link href="/btec-it">قاعدة معرفة BTEC IT</Link>) شرح تعليمي مستقل ومجاني. أما محتوى البطاقة نفسه فلا يُنشر هنا.
          </p>
        </div>
      </Section>

      <Section title="لمن تناسب؟" id="who" className="pt-0">
        <ul className="list-disc space-y-2 ps-6 leading-8">
          {p.audience.map((a) => (
            <li key={a}>{a}</li>
          ))}
        </ul>
      </Section>

      <Section title="الوحدات التي لها بطاقات" id="units" className="pt-0">
        <ul className="grid gap-4 sm:grid-cols-2">
          {p.includes.map((i) => {
            const unit = getUnitById(i.unit) ?? getUnit(i.unit);
            return (
              <li key={i.unit} className="rounded-2xl border border-line bg-white p-5">
                <p className="font-semibold">{i.title_ar}</p>
                {unit && (
                  <p className="mt-3 text-sm">
                    <Link href={`/btec-it/${unit.slug}`} className="font-medium text-navy underline decoration-gold underline-offset-4">
                      اقرأ شروحات هذه الوحدة المجانية ←
                    </Link>
                  </p>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="ماذا تتضمن؟" id="includes" className="pt-0">
        <ul className="list-disc space-y-2 ps-6 leading-8">
          {p.support.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        {p.excluded.map((e) => (
          <p key={e} className="mt-3 text-sm text-muted">
            {e}
          </p>
        ))}
      </Section>

      <Section title="تدقيق تقرير الطالب: أحمد يدقّق ولا يكتب" id="report-review" className="pt-0">
        <div className="kb-prose">
          <p>
            <strong>أحمد دومي لا يكتب التقارير عن الطلاب، ولا يكتب أي جزء منها.</strong> الطالب هو من يكتب تقريره كاملًا بنفسه.
          </p>
          <p>
            ما يقدّمه أحمد هو <strong>تدقيق التقرير</strong>: يقرأ ما كتبه الطالب، ويقارنه بمعايير التقييم المطلوبة، ثم يعطيه ملاحظات عمّا ينقصه وكيف يحسّنه. بعدها يعدّل الطالب تقريره
            بنفسه. هذا التدقيق مشمول مع البطاقة، وليس خدمة منفصلة مدفوعة.
          </p>
          <p>
            التدقيق ملاحظات وإرشاد تعليمي فقط: لا يضمن علامة معيّنة (Pass أو Merit أو Distinction)، وليس خدمة معتمدة من Pearson. لتتعلّم كيف تكتب تقريرك بنفسك اقرأ{" "}
            <Link href="/btec-it/assessment">دليل كتابة تقارير BTEC</Link>.
          </p>
          <p>
            خلال تشرين الأول وتشرين الثاني 2026 دقّق أحمد أكثر من 730 نسخة من تقارير الطلاب (شاملةً النسخ المعدّلة). التفاصيل ورسائل الطلاب في صفحة{" "}
            <Link href="/btec-it/report-checking">تدقيق تقارير BTEC IT</Link>.
          </p>
        </div>
        <h3 className="mb-4 mt-8 text-lg font-semibold">ماذا قال طلاب البطاقة؟</h3>
        <TestimonialQuotes items={testimonialsByKind("card")} />
      </Section>

      <Section title="كيف تحصل عليها؟" id="how" className="pt-0">
        <ol className="list-decimal space-y-2 ps-6 leading-8">
          <li>شاهد أول فيديو مجانًا من البطاقة التي تهمّك لتتأكد أن أسلوب الشرح مناسب لك.</li>
          <li>إن ناسبك الأسلوب فاطلب البطاقة عبر فريق الدعم على واتساب من منصة البطاقات، أو استفسر أولًا عن محتوياتها.</li>
        </ol>
        <p className="mt-4 text-sm text-muted">
          لا تتناول هذه الصفحة الأسعار ولا مدة البطاقة ولا عدد مرات التدقيق ولا طرق الدفع ولا سياسة الاسترجاع؛ للاستفسار عنها تواصل قبل الطلب.
        </p>
        <div className="mt-6">
          <ContactCta id="contact" track="card-page" kind="card" />
        </div>
        <p className="mt-6 leading-8 text-ink/85">
          تفضّل شرحًا مباشرًا؟ يقدّم أحمد أيضًا{" "}
          <Link href={lessonsPath} className="font-medium text-navy underline decoration-gold underline-offset-4">
            دروسًا خصوصية في BTEC IT
          </Link>{" "}
          أونلاين ووجاهيًا.
        </p>
      </Section>

      <Section id="author" className="pt-0">
        <AuthorCard lastReviewed={p.lastReviewed} sources={p.sourceReferences} />
      </Section>
    </>
  );
}
