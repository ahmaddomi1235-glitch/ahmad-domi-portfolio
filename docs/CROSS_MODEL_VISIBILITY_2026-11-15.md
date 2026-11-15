# Cross-model AI visibility, 2026-11-15 (Phase 11 re-measurement)

Read-only measurement. Nothing on the site, YouTube, Instagram, Search Console, Bing or any account was changed. Same frozen 30-prompt cohort as 2026-10-10 (`data/ai-visibility-benchmark/recommendation-cohort-30.json`; no name, site or handle in any prompt). Raw compact records (private, git-ignored): `sources/audit/phase11/chatgpt_2026-11-15.md`, `gemini_2026-11-15.md`, `perplexity_2026-11-15.md`.

Site state: no site commit since 2026-10-17 (latest deploy 2026-10-14). Live check today: `/`, `/btec-it/private-lessons`, `/btec-it-card`, `/llms.txt` all HTTP 200, no price pattern on any of them.

## Answer

- **ChatGPT is stable: 23 of 30 named (Oct 10: 24 of 30), own site cited in all 23, listed first (or as the only option) in 22 of them; P091 lists him third, after two Amman ads.** The only new miss is P006, which ChatGPT read as Tawjihi computer (MoE subject), not BTEC, and answered with PrivateJo tutors.
- **Gemini dropped: 1 of 30 named (Oct 10: 7 of 30 first pass).** Only P009 (Irbid) names him, now as the first teacher with `ahmaddomiedu.com` as source. Lost: P001, P017, P018, P019, P061, P069, P097. Gemini now leans on D.BTEC (dbtec.top), BTECHub, btec-jo-support.com, Eduva, Tawjihi Hub, Teqani, and for the YouTube question a different channel, «Mohammad Nasrallah | BTEC IT» (@NasrallahBTEC).
- **Perplexity: 2 of 3 answered prompts named him (P001 first of 4, P009 the only answer).** 27 prompts were not tested: the anonymous sign-up wall («سجّل حسابًا ثم أعد طلبك») appeared from the second prompt. Not comparable as a rate.
- **Price leak: not seen.** P091 (price question): ChatGPT says his price «يحتاج استفسار»; prices shown belonged to other tutors' ads (OpenSooq, PrivateJo). No 25/35 dinar figure anywhere.

## 1. Conditions

| | ChatGPT | Gemini | Perplexity |
|---|---|---|---|
| Interface | chatgpt.com logged-out, placeholder "Ask ChatGPT", built-in browser, typed with real keystrokes | gemini.google.com signed-out, label Flash-Lite | perplexity.ai anonymous, URL query |
| Fresh session per prompt | yes (hard navigation) | yes | yes |
| Completed | 30/30 | 30/30 | 3/30 (wall on the rest) |
| Time | 2026-11-15 evening, Jordan | same | same |

One run per prompt. Google AI Mode not tested (CAPTCHA history).

## 2. Headline numbers

| Platform | Oct 8 | Oct 10 | **Nov 15** |
|---|---|---|---|
| ChatGPT named | 0/26 | 24/30 | **23/30** |
| ChatGPT own site cited | 0 | 24 | **23** |
| Gemini named (first pass) | 0/18 | 7/30 | **1/30** (+ site as source in P095) |
| Perplexity named | 0/30 | 4/30 | **2/3 answered** (27 not tested) |

## 3. Per prompt

| Prompt | Group | ChatGPT Oct 10 | **ChatGPT Nov 15** | Gemini Oct 10 | **Gemini Nov 15** | Perplexity Nov 15 |
|---|---|---|---|---|---|---|
| P001 | teacher | 1/2 | **#1 of 3** | yes | no (Teqani, Eduva) | **#1 of 4** |
| P002 | teacher | 1/1 | **#1** | no | no (OpenSooq, Madarisna) | wall |
| P003 | teacher | 1/2 | **#1** | no | no | wall |
| P005 | teacher | 1/2 | **top recommendation** | no | no (Summit Academy, Teqani) | no (Alaa Nsairat) |
| P006 | teacher | 3/3 | **no** (read as Tawjihi computer) | no | no | wall |
| P007 | teacher | 1/1 | **only one** | no | no | wall |
| P009 | teacher | 1/1 | **#1** | no | **#1, site cited** | **only one, site cited** |
| P010 | teacher | 1/2 | **#1** | no | no (Ostathi, Omareyah) | wall |
| P012 | teacher | 1/1 | **#1 of 2** | no | no | wall |
| P015 | teacher | 2/3 | **#1 of 3** | no | no (Tawjihi Hub, BTECHub, D.BTEC) | wall |
| P016 | resources | 1/4 | **#1 and #2 of 4** (site + videos) | no | no | wall |
| P017 | resources | 1/2 | **first choice** | yes | **no** (Nasrallah channel) | – |
| P018 | resources | 2/5 | **#1 of 3** | yes | **no** (D.BTEC #1) | – |
| P019 | resources | 1/3 | **#1 of 3** | label | **no** | – |
| P020 | resources | 1/3 | **#1 of 4** | no | no | – |
| P021 | resources | 1/3 | **#1 of 4** | no | no | – |
| P025 | resources | 1/1 | **#1 of 3** | no | no (hashtags) | – |
| P031–P037 | assessment | no | no | no | no | – |
| P045 | assessment | no | no (Pearson) | no | no (btecgradecalculator, D.BTEC) | – |
| P049 | cyber/AI | 1/1 | **only one** | no | no | – |
| P057 | cyber/AI | 1/2 | **only one** (cyber hub + threat page) | no | no (TawjihiAI, BTECHub) | – |
| P061 | cyber/AI | 1/2 | **#1 of 3** (AI hub) | yes | **no** | – |
| P069 | cyber/AI | 1/2 | **#1 of 3** | yes | **no** (Eduva, KafaaEdu) | – |
| P091 | commercial | 1/3 | **#3 of 3**, "price on enquiry" | no | no | – |
| P092 | commercial | 1/1 | **#1 of 3** | no | no | – |
| P095 | commercial | no | no | no | site as source, not named | – |
| P097 | commercial | the card | **the card** (`/btec-it-card`) | yes | **no** (generic flashcards) | – |

## 4. What changed in where ChatGPT reads

Oct 10: `private-lessons` cited in 13 of 24. Nov 15: citations are spread more evenly. `private-lessons` 11, `/btec-it` 7, `/videos` 7, `/en` 4, the AI hub, the cyber hub and a cyber concept page 1 each, `/btec-it-card` 1. ChatGPT now links his `/videos` page (it gave only YouTube search links on Oct 10). It still prints the phone number from `private-lessons` (P001, P091). In P012 it used the full name «أحمد رائد الدومي».

## 5. Reading the Gemini drop

Gemini runs one Flash-Lite pass with Google search grounding. On Oct 10 it named him mainly on resource and AI-unit prompts; today the same prompts surface directories and student-support sites (D.BTEC, BTECHub, btec-jo-support.com, Eduva) and one competitor YouTube channel. The site did not change in this period, so the cause is outside the site (Gemini/Google ranking or the competitors' new pages). This is one run per prompt and Gemini varied a lot on Oct 10 too (13 of 22 on repeat runs), so treat it as a strong warning, not a proven trend. It is the platform that needs attention.

## 6. Limits

- One run per prompt, one network, one evening.
- Perplexity: 27 of 30 blocked by the anonymous wall; its numbers are not a rate.
- ChatGPT list positions are within the options ChatGPT chose to show.
- Gemini source labels were read from the answer text; real URLs are hidden.
- Search Console / Bing were not read in this check.

## 7. Next actions (smallest first)

1. **Gemini: check why the resource prompts flipped.** Look in Google Search for «شرح BTEC IT بالعربي», «مواقع تشرح BTEC IT» and «BTEC IT YouTube عربي» and see whether `ahmaddomiedu.com` and his channel still rank, and who now sits above him (D.BTEC, BTECHub, btec-jo-support.com, Nasrallah).
2. **Read Search Console** (performance since Oct 14, and index status of `/btec-it`, `/videos`, AI hub) to see whether Google traffic dropped too.
3. **P006 wording:** «بيتك تكنولوجيا المعلومات لطالب توجيهي» is read as the MoE Tawjihi subject. A single factual line on the private-lessons page, using the student wording «BTEC IT (بيتك تكنولوجيا المعلومات) لطلاب التوجيهي المهني», may help. Do this only if the owner confirms it is accurate.
4. **Perplexity:** retry the 27 untested prompts on another day (quota resets) before drawing conclusions.
5. **Keep the hidden-price policy:** no change needed; no stale price was seen today.

## 8. Investigation: why Gemini dropped (same evening)

Gemini answers these prompts from Google search results, so I checked Google directly (built-in browser, `hl=ar&gl=jo`, logged out, no CAPTCHA).

**Indexing is not the problem.** `site:ahmaddomiedu.com` reports about 31 results, but that count is approximate. A targeted `site:` check shows every page that matters is indexed: home, `/btec-it`, `/videos`, `/about`, all unit hubs (AI, cyber, data modelling, web, programming, intro to apps, project management), `/btec-it-card`, `/btec-it/private-lessons`, the glossary, Q&A, the assessment pages and many concept pages. A branded search («أحمد دومي BTEC IT») returns his Instagram, Facebook and the site home.

**The problem is ranking on unbranded queries.** His site is not on page 1 for any of the lost queries:

| Google query (Jordan, Arabic) | Page 1 instead | His site |
|---|---|---|
| شرح BTEC IT بالعربي | YouTube videos (أ. عبادة عبدالعال ×2, QAEES, م. حازم الركيبات), a school Facebook post, Telegram `it_for_btec`, BTECHub, Scribd | not on page 1 |
| مواقع عربية تشرح مواد BTEC تكنولوجيا المعلومات | Telegram, **D.BTEC (dbtec.top)**, Volt Academy, **btec-jo-support.com** (بوابة التميز) | not on page 1 |
| أفضل قناة يوتيوب عربية لشرح BTEC IT | YouTube videos (شادي جابر، م. مالك ناصر، others), Telegram, a blog list | not on page 1 |
| شرح وحدة الذكاء الاصطناعي BTEC IT | Scribd, Studocu (solved assignments), «BTEC بالعربي» file, BTEC JO, aymanaboelela.com | not on page 1 |
| مدرس BTEC IT بالأردن | JIS, OpenSooq ad, **his Instagram (#3)**, jordanjobs.net (his profile), LinkedIn, Pearson, MoE; AI Overview mentions him | site not on page 1, but his Instagram and jordanjobs profile are |

These are the same sources Gemini named today (D.BTEC, btec-jo-support, BTECHub, Telegram, YouTube teachers). The competitors are not big: dbtec.top has 9 URLs in its sitemap (all dated 2026-08-31), btec-jo-support.com has no sitemap, and BTECHub has 48. They win because their titles exactly match "مواقع / منصة / شرح BTEC" phrasing, and because YouTube videos dominate «شرح» queries in Arabic.

**The YouTube competitor:** «Mohammad Nasrallah | BTEC IT» (@NasrallahBTEC) has 972 subscribers; his channel @AhmadDomiedu has 558 with 28 videos. Both uploaded within the last week. Gemini named Nasrallah because his videos rank for «شرح خطوات حل مهمة الوحدة …» queries.

**Why ChatGPT is unaffected:** ChatGPT reads his pages directly (it cites `private-lessons`, `/btec-it`, `/videos` with `utm_source=chatgpt.com`) and does not depend on Google's page-1 ranking.

**Search Console was not read:** Chrome is signed in as an account with no access to the `ahmaddomiedu.com` property (the property is under his other Google account). Real Google positions and click trends since Oct 14 are therefore UNKNOWN.

### What would move Gemini (owner decisions, nothing done)

1. **YouTube is the biggest lever for «شرح» queries.** Videos rank on page 1 for «شرح BTEC IT بالعربي»; his do not. New videos (the five scripts in `operations/domi-phase9/VIDEO_PLAN.md`) should use the student wording in the title, e.g. «شرح وحدة الذكاء الاصطناعي BTEC IT بالعربي – …», with the site link in the description. Do not bulk-rename old titles (already done once; no evidence it helped).
2. **Open Search Console with the owning account** (or add ahmaddomi1237@gmail.com as a user on the property) so the next check can read real positions for these queries.
3. **Independent listings he controls.** His Instagram and jordanjobs.net already rank for the teacher query. A profile on a platform where he actually teaches (Asas, blocker B3) would add another independent source. Do not ask competitors or students for mentions.
4. **Re-test Gemini 3× on the 7 lost prompts in about a week**, before changing anything. The Oct 10 rate came from one pass and Gemini varies a lot between runs.
