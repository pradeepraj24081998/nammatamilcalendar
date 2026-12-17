# Accuracy Review — Needs Human Verification

Per project rules, **no raw dataset values in `2026.json` / `2027.json` or core Panchangam timing formulas were silently altered**. Please review and verify the following items against your authoritative Tamil Vakya Panchangam reference (e.g., `omtamilcalendar.com` or printed Vakya Panchangam):

---

## 1. Afternoon Times (`12:xx` / `01:xx` / `02:xx`) Stored in `nalla_neram_evening`

- **Affected Pages:** `/ta` (Homepage), `/ta/calendar/YYYY-MM-DD`, `/ta/tools/nalla-neram-finder`
- **Count:** **71 days** across `2026.json` and `2027.json`
- **Examples:**
  - `2026-01-01` (`/ta/calendar/2026-01-01`): `nalla_neram_evening = "12:30 - 01:30"`
  - `2026-01-08` (`/ta/calendar/2026-01-08`): `nalla_neram_evening = "12:30 - 01:30"`
  - `2026-01-15` (`/ta/calendar/2026-01-15`): `nalla_neram_evening = "01:00 - 01:30"`
  - `2026-01-16` (`/ta/calendar/2026-01-16`): `nalla_neram_evening = "01:30 - 02:30"`
- **What Changed in UI Only:** When the second slot begins with `12:`, `01:`, `02:`, or `03:`, the UI label now dynamically reads **"பிற்பகல் / மாலை"** (*Afternoon / Eve*) instead of **"மாலை"** (*Evening*).
- **What to Verify:** Confirm whether these midday slots are indeed the intended second Nalla Neram windows for those weekdays in the Vakya table.

---

## 2. Empty `gowri_morning` (54 Days) and `nalla_neram_evening` (53 Days)

- **Affected Pages:** `/ta` (Homepage), `/ta/calendar/YYYY-MM-DD`, `/ta/tools/nalla-neram-finder`
- **Count:**
  - `gowri_morning` is empty (`""`) on **54 days** (primarily Thursdays, e.g. `2026-01-01`, `2026-01-08`, `2026-01-15`, `2026-01-22`, `2026-01-29`).
  - `nalla_neram_evening` is empty (`""`) on **53 days**.
- **What Changed in UI Only:** Instead of rendering `-` or falling back to a hardcoded default time, the UI now displays **"இன்று இல்லை"** (*Not scheduled*).
- **What to Verify:** Confirm whether Thursday mornings genuinely have no auspicious Gowri window in your source Panchangam, or if a valid morning Gowri interval should be populated.

---

## 3. Tamil Year Consistency (`festivalsContent.ts` vs `2026.json` / `2027.json`)

- **Affected Pages:** `/ta/festivals/pongal`, `/ta/festivals/thai-poosam`, `/ta/festivals/tamil-new-year`, `/ta/festivals/deepavali`, `/ta/festivals/karthigai-deepam`, `/ta/festivals/vinayagar-chaturthi`, `/ta/festivals/navaratri`, `/ta/festivals/aadi-perukku`
- **Issue Found:**
  - `2026.json` & `2027.json` use the Chithirai 1 (April 14) boundary:
    - `2026-01-01` to `2026-04-13` = **விசுவாவசு** (Visuvavasu)
    - `2026-04-14` to `2027-04-13` = **பராபவ** (Parabhava)
    - `2027-04-14` to `2027-12-31` = **பிலவங்க** (Plavanga)
  - Previously, `festivalsContent.ts` hardcoded `பராபவ` for Jan 2026 Pongal/Thai Poosam and `பிலவ` for 2027 festivals.
- **Fix Applied:** Created a single shared helper `getTamilYearForDate(dateStr)` in `frontend/src/lib/dateUtils.ts` and wired both `festivalsContent.ts` and `api.ts` (`createFallbackDay`) to it.
- **What to Verify:** Confirm the exact Chithirai 1 Sankranti dates (April 14, 2026 and April 14, 2027) match your Vakya Panchangam.

---

## 4. `naal_vagai` (மேல் / கீழ் / சம நோக்கு) Spelling & Transition Time Logic (`frontend/src/lib/api.ts`)

- **Affected Pages:** `/ta` (Homepage), `/ta/calendar/YYYY-MM-DD`
- **Issue Found:** In `enrichDayDetails(day)` (`frontend/src/lib/api.ts` lines 113–128):
  1. `melNokku` / `keezhNokku` / `samaNokku` arrays use spellings like `அசுவினி`, `மிருகசீரிஷம்`, `ஹஸ்தம்`, `கார்த்திகை`, `பூரட்டாதி`, whereas `2026.json` uses `அஸ்வினி`, `மிருகசீரிடம்`, `அஸ்தம்`, `கிருத்திகை`, `பூராட்டாதி`. Unmatched stars fall back to `சம நோக்கு நாள்`.
  2. `primaryNakshatraPart = nakshatraStr.split('பின்பு')[0]` always selects the *first* star even when the transition occurs before sunrise or at `அதிகாலை 02:49` (meaning the *second* star prevails during daytime).
- **Status:** Flagged here for your review before modifying `enrichDayDetails`.

---

## 5. Monthly Average Sunrise/Sunset (`frontend/src/lib/api.ts`)

- **Affected Pages:** `/ta`, `/ta/calendar/YYYY-MM-DD`
- **Issue Found:** `2026.json` and `2027.json` do not contain daily `sunrise`/`sunset` fields; `enrichDayDetails` assigns one fixed monthly average per month (Chennai IST).
- **What to Verify:** Confirm whether monthly averages for Chennai are acceptable with the new explicit disclosure note, or whether you plan to import daily sunrise/sunset values into the JSON dataset.
