import Image from "next/image";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageHeader, Section } from "@/components/kb/Layout";
import { workshopsGraph } from "@/lib/seo/jsonld";
import { seoMeta } from "@/lib/seo/intent";

export const metadata = seoMeta("/workshops");

/**
 * Every fact on this page comes from two public sources, both linked below: Afaq Tech Team's launch post (8 Oct 2026) and the
 * Amman Jo news report (23 Oct 2026). Do not add organisers, sponsors, supervising bodies or numbers that those sources do not state.
 */
const NEWS = {
  headline: "«آفاق التكنولوجيا» يختتم أسبوع التوعية بالأمن السيبراني بمشاركة 500 مستفيد ووصول إعلامي تجاوز 20 ألف شخص",
  url: "https://www.ammanjo.co/article/280551",
  publisher: "وكالة عمان جو الإخبارية",
  datePublished: "2026-10-23",
};
const ORGANIZER = { name: "فريق آفاق التكنولوجيا", url: "https://www.facebook.com/61554707465512" };
const LAUNCH_POST = "https://www.facebook.com/61554707465512/posts/122295270170156915";
const SERIES = "أسبوع التوعية بالأمن السيبراني 2026";

const WORKSHOPS = [
  {
    id: "digital-footprint",
    name: "البصمة الرقمية والخصوصية والهوية الرقمية: من يعرف عنك؟",
    date: "الأحد 18 تشرين الأول 2026",
    startDate: "2026-10-18T15:00:00+03:00",
    endDate: "2026-10-18T17:00:00+03:00",
    description:
      "الآثار التي يتركها المستخدمون خلال نشاطهم على الإنترنت، وأهمية حماية البيانات الشخصية، ومراجعة إعدادات الخصوصية والصلاحيات التي تمنحها التطبيقات.",
    note: "افتُتح بها أسبوع التوعية، فكانت الورشة الأولى من خمس ورش.",
    certificate: "/images/workshops/afaq-certificate-digital-footprint.png",
  },
  {
    id: "account-protection",
    name: "حصّن نفسك: حماية الحسابات والأجهزة والبيانات",
    date: "الأربعاء 21 تشرين الأول 2026",
    startDate: "2026-10-21T15:00:00+03:00",
    endDate: "2026-10-21T17:00:00+03:00",
    description:
      "ممارسات عملية لتعزيز الأمن الرقمي: كلمات المرور القوية، وتفعيل وسائل التحقق الإضافية، وحماية الأجهزة والبيانات الشخصية من الوصول غير المصرح به.",
    note: "الورشة الرابعة في الأسبوع.",
    certificate: "/images/workshops/afaq-certificate-account-protection.png",
  },
];

const crumbs = [
  { name: "الرئيسية", path: "/" },
  { name: "من أنا", path: "/about" },
  { name: "الورشات والظهور الإعلامي", path: "/workshops" },
];

export default function WorkshopsPage() {
  return (
    <>
      <JsonLd
        data={workshopsGraph({
          path: "/workshops",
          name: "الورشات والظهور الإعلامي",
          description: "ورشتا الأمن السيبراني اللتان قدّمهما المهندس أحمد دومي ضمن أسبوع التوعية بالأمن السيبراني لفريق آفاق التكنولوجيا.",
          crumbs,
          organizer: ORGANIZER,
          superEvent: SERIES,
          news: NEWS,
          workshops: WORKSHOPS.map((w) => ({
            id: w.id,
            name: w.name,
            description: w.description,
            startDate: w.startDate,
            endDate: w.endDate,
            joinPlatform: "Google Meet",
          })),
        })}
      />
      <PageHeader
        crumbs={crumbs}
        title="الورشات والظهور الإعلامي"
        lead={
          <p>
            قدّم المهندس أحمد دومي ورشتين من خمس ورش في «أسبوع التوعية بالأمن السيبراني» الذي نظّمه {ORGANIZER.name} من 18 إلى 24 تشرين
            الأول 2026، تزامنًا مع الشهر الوطني للتوعية بالأمن السيبراني الذي أطلقه المركز الوطني للأمن السيبراني. نشرت وكالة عمان جو
            الإخبارية تغطية الأسبوع وذكرت الورشتين باسمه.
          </p>
        }
      />

      <Section id="week" title="عن أسبوع التوعية">
        <ul className="grid gap-3 text-base leading-8 text-ink/85">
          <li>
            <strong>المنظِّم:</strong> {ORGANIZER.name}، ورئيسه عدنان قزان.
          </li>
          <li>
            <strong>المناسبة:</strong> الشهر الوطني للتوعية بالأمن السيبراني الذي أطلقه المركز الوطني للأمن السيبراني.
          </li>
          <li>
            <strong>الهدف كما ورد في الخبر:</strong> تعزيز الثقافة الرقمية لدى الشباب الأردني، ورفع الوعي بالمخاطر والتهديدات الإلكترونية،
            وترسيخ الممارسات الآمنة في استخدام التكنولوجيا.
          </li>
          <li>
            <strong>الحصيلة كما نشرها الخبر:</strong> خمس ورش تدريبية عبر الإنترنت استفاد منها نحو 500 مشارك، وحملة توعوية رقمية تجاوز وصولها
            20 ألف شخص.
          </li>
          <li>
            <strong>التسجيل:</strong> عبر منصة «نحن» للعمل التطوعي، والورش عبر Google Meet.
          </li>
        </ul>
      </Section>

      <Section id="my-workshops" title="الورشتان اللتان قدّمتهما">
        <ul className="grid gap-6">
          {WORKSHOPS.map((w) => (
            <li key={w.id} id={w.id} className="scroll-mt-24 rounded-2xl border border-line bg-white p-5 sm:p-6">
              <p className="text-xs font-semibold text-[#7a5c24]">
                {w.date} · 3:00 – 5:00 مساءً · Google Meet · ساعتان
              </p>
              <h3 className="mt-1 text-lg font-bold leading-snug">{w.name}</h3>
              <p className="mt-2 text-sm leading-7 text-ink/80">{w.description}</p>
              <p className="mt-1 text-sm text-muted">{w.note}</p>
              <figure className="mt-4">
                <Image
                  src={w.certificate}
                  alt={`شهادة شكر وتقدير من ${ORGANIZER.name} للمهندس أحمد دومي عن ورشة: ${w.name}`}
                  width={1287}
                  height={910}
                  sizes="(min-width: 768px) 640px, 100vw"
                  className="h-auto w-full max-w-xl rounded-xl border border-line"
                />
                <figcaption className="mt-2 text-xs text-muted">
                  شهادة شكر وتقدير من {ORGANIZER.name}، بتوقيع رئيس الفريق عدنان فيصل قازان.
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="sources" title="المصادر">
        <ul className="grid gap-3">
          <li>
            <a
              href={NEWS.url}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-gold underline-offset-4"
            >
              {NEWS.publisher}: {NEWS.headline} (23 تشرين الأول 2026)
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              href={LAUNCH_POST}
              target="_blank"
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-2 font-semibold text-navy underline decoration-gold underline-offset-4"
            >
              إعلان {ORGANIZER.name} عن الأسبوع وبرنامج الورش (8 تشرين الأول 2026)
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </li>
        </ul>
        <p className="mt-6 text-sm leading-7 text-ink/80">
          محتوى الورشتين قريب مما أشرحه لطلبة BTEC IT في{" "}
          <Link href="/btec-it/cyber-security" className="font-semibold text-navy underline decoration-gold underline-offset-4">
            وحدة الأمن السيبراني
          </Link>
          .
        </p>
      </Section>
    </>
  );
}
