/**
 * Single source of truth for the canonical identity of the site.
 *
 * SITE_URL is intentionally a constant, not an environment variable: Vercel preview deployments and the legacy
 * *.vercel.app host must still emit canonical URLs that point at the production domain.
 */
export const SITE_URL = "https://ahmaddomiedu.com";

export const brand = {
  nameEn: "Ahmad Domi",
  nameAr: "أحمد دومي",
  context: "BTEC IT",
  /** Visible, consistent identity string. */
  full: "Ahmad Domi | أحمد دومي — BTEC IT",
  siteName: "أحمد دومي — BTEC IT",
  tagline: "مدرّس BTEC IT في الأردن: شرح الوحدات بالعربي مع المصطلحات بالإنجليزي",
  jobTitleEn: "BTEC IT Instructor",
  jobTitleAr: "مدرّس BTEC IT",
} as const;

/** Names that exist only so machines can reconcile the entity. They are never displayed prominently. */
export const alternateNames = ["Ahmad Raed Ahmad Domi", "Ahmad Ra'ed Domi", "Ahmad Doumi", "احمد دومي", "أ. أحمد دومي"];

export const accounts = {
  youtube: "https://www.youtube.com/@AhmadDomiedu",
  instagram: "https://www.instagram.com/ahmaddomiedu/",
  github: "https://github.com/ahmaddomi1235-glitch",
  linkedin: "https://linkedin.com/in/ahmad-domi",
  /** Card preview + booking platform (free first video, booking over WhatsApp). */
  cardPlatform: "https://ahmaddomi-edu.vercel.app",
} as const;

/**
 * Third-party profiles that corroborate the identity. Add the Asas teacher-profile URL here once it is provided
 * (see docs/SOCIAL_ENTITY_CHANGES.md) — it flows into the Person schema automatically.
 */
export const thirdPartyProfiles: string[] = [];

/**
 * The canonical channel URL (stable channel id). The old handle @AhmadDomi-r7r still resolves to the same channel, so engines
 * that learned the old handle can reconcile it with @AhmadDomiedu through this single URL.
 */
export const youtubeChannelUrl = "https://www.youtube.com/channel/UCdZ35Tf0PAG62WQLa17vJDg";

export const sameAs: string[] = [
  accounts.youtube,
  youtubeChannelUrl,
  accounts.instagram,
  accounts.github,
  accounts.linkedin,
  ...thirdPartyProfiles,
];

export const knowsAbout = [
  "BTEC IT",
  "Cybersecurity",
  "Artificial Intelligence",
  "Data Modelling",
  "IT Project Management",
  "Programming",
  "Website Development",
  "Introduction to Applications",
  "BTEC assessment writing (Pass, Merit, Distinction)",
];

/** Original full-length studio portrait (kept at its existing URL). */
export const profileImage = `${SITE_URL}/images/profile/ahmad-domi-profile.jpg`;

/**
 * The one canonical portrait for identity signals (Person.image, ProfilePage.primaryImageOfPage, og:image, twitter:image).
 * A square crop of the same studio photograph, unaltered: only cropped and resized. 860x860 JPEG.
 */
export const officialPortrait = {
  path: "/images/ahmad-domi-official.jpg",
  url: `${SITE_URL}/images/ahmad-domi-official.jpg`,
  width: 860,
  height: 860,
  altAr: "أحمد دومي (Ahmad Domi)، مدرّس BTEC IT في الأردن",
  altEn: "Ahmad Domi, BTEC IT instructor in Jordan",
} as const;

export const defaultDescription =
  "أحمد دومي مدرّس BTEC IT في الأردن. شرح بالعربي لوحدات الأمن السيبراني والذكاء الاصطناعي ونمذجة البيانات وإدارة المشاريع، مع المصطلحات الإنجليزية والمصادر.";

export const mainNav = [
  { href: "/btec-it", label: "BTEC IT" },
  { href: "/btec-it/questions", label: "الأسئلة" },
  { href: "/btec-it/glossary", label: "المصطلحات" },
  { href: "/videos", label: "الفيديوهات" },
  { href: "/btec-calculator", label: "حاسبة المعدل" },
  { href: "/btec-it/private-lessons", label: "دروس خصوصية" },
  { href: "/btec-it/report-checking", label: "تدقيق التقارير" },
  { href: "/btec-it-card", label: "بطاقة BTEC IT" },
  { href: "/about", label: "عن أحمد" },
] as const;

export function absoluteUrl(path: string): string {
  if (path.startsWith("http")) return path;
  return `${SITE_URL}${path}`;
}

/** Naqeshni: the oral-discussion practice platform, linked from every page header and footer. */
export const naqeshniUrl = "https://naqeshni.ahmaddomiedu.com";
