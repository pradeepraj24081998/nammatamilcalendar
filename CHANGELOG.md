# Changelog — AdSense "Low Value Content" Remediation

## 2026-12-17

### Phase 1 — Content Quality & Accuracy
- **Guides (`/learn`):**
  - Modularized into `guidesTypes.ts`, `guidesPart1.ts`, `guidesPart2.ts`, and `guidesPart3.ts` (merged in `guidesContent.ts`).
  - Expanded existing 10 guides with deeper Tamil & English explanations, worked 2026 real-date examples, structured reference tables, Sources & Method, Editorial Desk attribution, Last Updated dates, and related guide links.
  - Added 8 new original guides (18 total): Rahu Kalam calculation, Vakkiya vs Thirukanitha comparison, Pradosham fasting, Ekadashi rules, Amavasai Tharpanam, Sashti Vratham, Vastu Naal, and 5-step Subha Muhurtham selection.
- **Festivals (`/festivals`):**
  - Added `getTamilYearForDate(dateStr)` in `frontend/src/lib/dateUtils.ts` as the single source of truth for Chithirai 1 year transitions (`விசுவாவசு` -> `பராபவ` -> `பிலவங்க`), fixing Tamil year mismatches across `festivalsContent.ts` and `api.ts`.
  - Added 6 new festivals/observances in `frontend/src/data/festivalsExtra.ts` (20 total): Aadi Amavasai, Varalakshmi Vratham, Krishna Jayanthi, Saraswathi Pooja & Vijayadasami, Vaikunda Ekadashi, and Arudra Darshan.
- **Rasi Palan & Daily Summary:**
  - Added `getDetailedRasiPalan()` in `frontend/src/lib/panchangamEngine.ts` providing per-Rasi Work, Finance, Family/Health guidance, Lucky Number, and Lucky Color, plus an explicit cultural/entertainment disclaimer in `DailyCalendarCard.tsx`.
  - Enhanced `DailyAstroSummaryCard.tsx` with dynamic "Today in Tamil Culture" context and guide links.
  - Clarified `DailyCalendarCard.tsx` UI labels for midday second Nalla Neram (`பிற்பகல் / மாலை`) and empty `gowri_morning` / `nalla_neram_evening` slots (`இன்று இல்லை`).
- **Tools (`/tools/*`):**
  - Expanded `date-converter`, `nalla-neram-finder`, and `tarabalam-chandrashtamam` pages with worked examples, practical limits, and FAQs.

### Phase 2 & 3 — Scaled Content Control & E-E-A-T
- Added configurable `INDEXABLE_DATE_WINDOW_DAYS` (default `45` days + festival/muhurtham days) via `isDateIndexable()` in `frontend/src/lib/dateUtils.ts`, wired into `/[locale]/calendar/[date]/page.tsx`.
- Added visible Breadcrumb navigation to `/[locale]/calendar/month/[year]/[month]/page.tsx`.
- Added `TODO_OWNER_INPUT` marker in `frontend/src/app/[locale]/about/page.tsx` and visible "Last Data Updated" note in `DailyCalendarCard.tsx`.

### Phase 4 & 5 — Technical SEO, Performance & Accuracy Review
- Removed shared `meta keywords` array from `frontend/src/app/layout.tsx`.
- Switched `RasiIcon` in `frontend/src/components/ui/CalendarIcons.tsx` to Next.js `<Image>` with `quality={75}` and `loading="lazy"`, and added `sizes` + `quality={65}` to `calendar_banner.jpg` in `DailyCalendarCard.tsx`.
- Created `ACCURACY_REVIEW.md` documenting all data/calculation items requiring human verification.
