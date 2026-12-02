// Student messages transcribed from WhatsApp / Instagram screenshots that Ahmad Domi shared on 2026-12-02
// (first semester 2026/2027). Wording is the student's own: split messages joined, spelling fixed, nothing added.
// No names, phone numbers or photos. Messages insulting or accusing a teacher are left out on purpose; messages
// where a student was disappointed with a Merit are kept, because they are part of the honest picture.
// Originals are kept by Ahmad (not published). Ahmad's own replies are summarised in `context` only.

export type TestimonialKind = "report" | "card" | "teaching" | "result";

export type Testimonial = {
  id: string;
  kind: TestimonialKind;
  text: string;
  /** What Ahmad asked or said before the message, when it is needed to read it. */
  context?: string;
  grade?: "D" | "M" | "P";
  subject?: string;
  from?: "student" | "parent";
};

export const reportCheckStats = {
  /** Owner-confirmed figure (2026-12-02): report versions checked, including re-submitted drafts. */
  versions: 730,
  period: "تشرين الأول وتشرين الثاني 2026",
};

export const testimonials: Testimonial[] = [
  // ——— Report checking: the student writes, Ahmad gives notes, the student edits ———
  {
    id: "n53",
    kind: "teaching",
    context: "سألهم أحمد عن تجربتهم في الفصل الماضي وإن كان عندهم أي ملاحظات للتحسين",
    text: "لا والله، ما في أي إشي بالنسبة إلي، بالعكس، حابة أشكرك على شرحك للمادة. بصراحة كنت تشرح المعلومة بطريقة كثير واضحة وبسيطة وتوصّلها إلنا بشكل سهل، وحتى شرحك للمهمة كان ممتاز ووضّح إلنا المطلوب منا بشكل كبير. والمعلمة حكتلي إنه تقريري في مهمة الأمن من أفضل التقارير، وهذا أكيد بفضل الله ثم بفضل جهدك وتعبك معنا وحرصك على إننا نفهم ونقدّم أفضل ما عندنا. فشكرًا إلك من القلب على كل تعبك ووقتك معنا.",
    subject: "الأمن السيبراني",
  },
  {
    id: "n14",
    kind: "report",
    grade: "D",
    text: "الحمد لله، بفضلك وبفضل تعاونك معي جبت D الوحيدة بالصف كله. ومن أول مرة ما رجّعتلي الواجب ولا عدّلت على إشي، استغربت إنه حتى من أول مرة، وأنا الوحيدة اللي ما عدّلت والوحيدة اللي جبت D. شكرًا إلك كثير، الله يوفقك بكل حياتك. … آه الحمد لله، استفدت كثير وعرفت كيف أمشي بالواجب صح.",
  },
  {
    id: "n16",
    kind: "report",
    grade: "D",
    subject: "نمذجة البيانات",
    text: "مساء الخير أستاذ، بعد ما كمّلت واجب الاستخدام عدّلت النمذجة متل ما حكيتلي، وتفاجأت إنه المعلمة قيّمتني D. كل الشكر أستاذ أحمد، أقدّم لك كل الشكر والتقدير على جهودك معي ودعمك وتشجيعك. الحمد لله حققت العلامة الكاملة (D)، وهذا الإنجاز بعد فضل الله كان لتوجيهاتك وحرصك فيه دور كبير. ممتنة جدًا لكل ما قدمته لي. وكنت أنا الطالبة الوحيدة اللي حققت D.",
  },
  { id: "n09", kind: "report", grade: "D", text: "الحمد لله D، لولا التعديلات اللي حكيتلي إياها كان جبت P." },
  { id: "n50", kind: "report", grade: "D", text: "يعطيك العافية، جبت D. لولا التعديلات تاعتك كان جبت M." },
  {
    id: "n21",
    kind: "report",
    grade: "D",
    text: "أستاذ! المس أعطتني D. أنا سوّيت التعديلات وخلّصتها، بس ما بعتتلك إياها ولا للمس… مش عارفة ليش المس ما طلبت تعديل، عطول حكتلي D.",
  },
  {
    id: "n58",
    kind: "report",
    text: "عند شرح مخطط نوع الفريق غيّرتها… خلص أستاذ، رح أعدّل. شكرًا كثير، غلّبتك.",
  },
  {
    id: "n57",
    kind: "report",
    grade: "D",
    subject: "الذكاء الاصطناعي والأمن السيبراني",
    context: "أرسل الطالب ملف النشاط الثاني وكتب: «إذا بتقدر تشوفلي إياهم»",
    text: "أستاذ، أنا بفضل الله جايب D بالمهمتين، الـ AI والـ CS.",
  },
  { id: "n38", kind: "report", grade: "D", subject: "الذكاء الاصطناعي والأمن السيبراني", text: "الـ AI جبت D، والسايبر بعد التعديل حكتلي رح تحطلي D." },
  { id: "n35", kind: "report", grade: "D", subject: "الذكاء الاصطناعي", text: "أستاذ، جبت D بالذكاء الاصطناعي بدون تعديلات." },
  { id: "n33", kind: "teaching", grade: "D", text: "صحيح، جبت D… والله بالمناقشة خفت كثير، بس الحمد لله عرفت أجاوب." },

  // ——— Card students ———
  {
    id: "n52",
    kind: "card",
    grade: "D",
    text: "أنا من طلاب البطاقة، وصراحة أول ما دخلت التخصص كنت كثير كرهانته وصعب، وحتى بالمدرسة مش فاهمة إشي. ولما أخدت عندك البطاقة، جد شرحك بجنّن كثير، وأول مرة بحل واجب وجبت D الحمد لله.",
  },
  {
    id: "n51",
    kind: "card",
    grade: "D",
    subject: "الأمن السيبراني",
    text: "حبيت أشكرك أستاذ، أنا اللي ربحت بطاقة الأمن السيبراني، ومشيت على قالبك، والمس عجبها شغلي كثير، والحمد لله جبت معيار D. يعطيك ألف عافية وما قصّرت.",
  },

  // ——— Teaching and thanks ———
  {
    id: "n55",
    kind: "teaching",
    context: "سأله أحمد عن الفصل الماضي وطلب أي ملاحظة حتى لو كانت سلبية",
    text: "الحمد لله، الفصل الماضي كان ممتاز، والحصص كان شرحهن كافي ووافي للموجود في الكتاب. … بالنسبة إلي، الحمد لله ما عندي أي تعليق، وعلاماتي كانت ممتازة بناءً على شرحك للمادة والمهام.",
  },
  {
    id: "n01",
    kind: "teaching",
    subject: "الأمن السيبراني والذكاء الاصطناعي",
    text: "جبت M بالأمن السيبراني، وإذا جبت D فيه أمل أجيب فيه 4/4. بالامتحان الورقي ما عليك يا أستاذ، عبّيت الورقة وتفلسفت، وكمان الأسئلة كانت سهلة. والأستاذ امتحنّي شفهي وجاوبت لحدّ ما انصدم، صار يقول: هذا حافظ الكتاب زي اسمه. الذكاء الاصطناعي: D.",
  },
  {
    id: "n40",
    kind: "teaching",
    grade: "D",
    text: "أستاذ! الحمد لله جبت D الفصل الأول بالمادتين، وعقبال باقي السنة إن شاء الله معك، غير أقفل السنة هاي الـ 35 علامة كاملات. … ترى والله إني بمدحك دايمًا، حتى ابن خالتي صار بدّه يسجّل عندك عالفصل الجديد.",
  },
  {
    id: "n26",
    kind: "teaching",
    grade: "D",
    from: "parent",
    text: "الله جبر خاطرنا، الحمد لله رب العالمين، [الطالب] جاب D. الله يجزيك الخير، إنت كمان ما قصّرت.",
  },
  { id: "n54", kind: "teaching", grade: "D", subject: "الأمن السيبراني والذكاء الاصطناعي", text: "الحمد لله، علامتي بالسايبر والذكاء D، بفضل الله ثم بفضلك أستاذ. أول D بمسيرتي الدراسية." },
  { id: "n37", kind: "teaching", grade: "M", text: "مرحبا أستاذي، الحمد لله جبت M، لأول مرة شمّيت ريحتها. يعطيك العافية أستاذ، ما قصّرت، شكرًا شكرًا لجهودك." },
  { id: "n30", kind: "teaching", grade: "M", text: "أستاذ! باركلي، جبت M، وهي أول مرة بجيب هاي العلامة. شكرًا إلك على تعبك معنا وعلى جهودك طول الفصل." },
  { id: "n45", kind: "teaching", grade: "D", text: "يعطيك العافية أستاذ، علامتي طلعت (D). ومشكور جدًا على تعبك ومساعدتك إلنا أستاذ، ما قصّرت للأمانة." },
  { id: "n31", kind: "teaching", grade: "D", text: "مسا الخير أستاذ، كيفك؟ اليوم استلمت علامتي، الحمد لله D. … الله يعطيك ألف عافية على مجهودك معنا." },
  { id: "n32", kind: "teaching", grade: "D", text: "أستاذ! D، D، D. الحمد لله… ما خسرت معنا والله. قصّرت من الفرحة يا أستاذ." },
  { id: "n08", kind: "teaching", grade: "D", text: "D. الحمد لله. حبيت أعملك إياها مفاجأة آخر السنة. الله يعطيك ألف عافية." },
  { id: "n13", kind: "teaching", grade: "D", text: "مساء الخير أستاذنا الغالي، الحمد لله استلمت علامتي D." },
  { id: "n15", kind: "teaching", grade: "D", text: "الحمد لله D. بفضل ربنا ثم بفضلك أستاذ." },
  { id: "n20", kind: "teaching", grade: "D", subject: "الذكاء الاصطناعي", text: "السايبر لسا، الـ AI: D… يبارك بك. والله إنك أستاذ فخم." },
  { id: "n04", kind: "teaching", grade: "M", text: "أستاذ، شكرًا كثير كثير، الحمد لله جبت M." },

  // ——— Results only (including Merits the students were not happy with) ———
  { id: "n06", kind: "result", grade: "M", text: "جبت M، وما بعرف ليه، مع إني متأكدة إني بجيب الـ D." },
  { id: "n07", kind: "result", grade: "M", text: "أستاذ، جبت M." },
  { id: "n36", kind: "result", grade: "M", subject: "الذكاء الاصطناعي", text: "لـ AI جبت M." },
  { id: "n41", kind: "result", grade: "M", subject: "الذكاء الاصطناعي", text: "لـ AI جبت M، والسايبر بعدنا بنعدّل." },
  { id: "n43", kind: "result", grade: "M", context: "ردّ أحمد: «آه، بأول واجب ممتاز»", text: "السلام عليكم أستاذ، أنا جبت M، منيحة العلامة؟" },
  { id: "n22", kind: "result", grade: "M", context: "ردّ أحمد: «مبروك، ولكن في مجال ترفع»", text: "يعطيك العافية أستاذ، أنا الحمد لله جبت (M)." },
  { id: "n28", kind: "result", grade: "M", text: "M." },
  { id: "n29", kind: "result", grade: "M", text: "امبارح رحت على المدرسة وسألته عن العلامة، حكالي M." },
  { id: "n05", kind: "result", grade: "D", text: "أنا جبت D." },
  { id: "n10", kind: "result", grade: "D", text: "أستاذ، D." },
  { id: "n11", kind: "result", grade: "D", subject: "الأمن السيبراني والذكاء الاصطناعي", text: "D، الاثنين. الحمد لله." },
  { id: "n12", kind: "result", grade: "D", text: "وأخيرًا حكت العلامات، الحمد لله D." },
  { id: "n17", kind: "result", grade: "D", subject: "الذكاء الاصطناعي", text: "السايبر لسا، AI: D." },
  { id: "n18", kind: "result", grade: "D", text: "يبارك فيك أستاذ." , context: "كتب أحمد: «خلص D، مبروك»" },
  { id: "n19", kind: "result", grade: "D", subject: "نمذجة البيانات", text: "الحمد لله D." },
  { id: "n25", kind: "result", grade: "D", subject: "الأمن السيبراني والذكاء الاصطناعي", text: "السلام عليكم، علامتي بالأمن D والذكاء D." },
  { id: "n27", kind: "result", grade: "D", subject: "الأمن السيبراني والذكاء الاصطناعي", text: "D." },
  { id: "n34", kind: "result", grade: "D", text: "أنا و[زميلي] D!" },
  { id: "n39", kind: "result", grade: "D", text: "حكالي الأستاذ: حطيتلك D، بس لسا ضايل المدقق الداخلي." },
  { id: "n49", kind: "result", grade: "D", text: "صباح الخير، الحمد لله جبت D." },
  { id: "n56", kind: "result", grade: "D", subject: "الأمن السيبراني", text: "الحمد لله، الله يجزيك الخير… نحن الاثنين D، الحمد لله." },
];

export const testimonialsByKind = (kind: TestimonialKind) => testimonials.filter((t) => t.kind === kind);
