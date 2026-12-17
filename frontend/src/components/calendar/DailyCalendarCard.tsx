import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { CalendarDay, Locale } from '@/lib/types';
import { getDictionary } from '@/lib/i18n';
import {
  translateTamilMonth,
  translateTamilYear,
  translateYogam,
  translatePirai,
  translateNaalVagai,
  translateSoolam,
  translateParigaram,
  translatePanchangamPhrase,
  translateObservanceList,
  getDetailedRasiPalan,
  computeDayPlanetaryHoras,
  buildDailyBriefing,
} from '@/lib/panchangamEngine';
import {
  AgalVilakkuIcon,
  TempleBellIcon,
  MoonPhaseIcon,
  AuspiciousSunIcon,
  RasiIcon,
} from '../ui/CalendarIcons';
import {
  Sparkles,
  Clock,
  AlertTriangle,
  Compass,
  ShieldAlert,
  Sun,
  Sunrise,
  Sunset,
  Compass as CompassIcon,
  CheckCircle2,
  Bookmark,
  BookOpen,
  Ban,
  Star,
} from 'lucide-react';

interface DailyCalendarCardProps {
  day: CalendarDay;
  locale: Locale;
}

export const DailyCalendarCard: React.FC<DailyCalendarCardProps> = ({ day, locale }) => {
  const dict = getDictionary(locale);
  const isTa = locale === 'ta';

  // Parse Gregorian date safely without timezone shift
  const [yStr, mStr, dStr] = day.date.split('-');
  const yearNumber = parseInt(yStr, 10) || 2026;
  const monthIdx = (parseInt(mStr, 10) || 1) - 1;
  const dayNumber = parseInt(dStr, 10) || 1;
  const monthName = dict.months[monthIdx] || mStr;
  const weekdayName = dict.weekdays[day.weekday] || '';

  const sunrise = day.additional_details?.sunrise || '06:05 AM';
  const sunset = day.additional_details?.sunset || '06:08 PM';
  const rawSoolam = day.additional_details?.soolam || 'வடக்கு';
  const rawParigaram = day.additional_details?.parigaram || 'பால்';
  const rawNaalVagai = day.additional_details?.naal_vagai || 'சம நோக்கு நாள்';

  const tamilMonthLabel = translateTamilMonth(day.tamil_month, locale);
  const tamilYearLabel = translateTamilYear(day.tamil_year, locale);
  const soolamLabel = translateSoolam(rawSoolam, locale);
  const parigaramLabel = translateParigaram(rawParigaram, locale);
  const naalVagaiLabel = translateNaalVagai(rawNaalVagai, locale);

  const festivalText = translateObservanceList(day.festival_info, locale);
  const festivalAddonText = translateObservanceList(day.festival_addon, locale);
  const auspiciousText = translateObservanceList(day.day_auspicious, locale);

  const tithiText = translatePanchangamPhrase(day.panchangam?.tithi || 'பஞ்சமி பின்பு சஷ்டி', locale);
  const nakshatraText = translatePanchangamPhrase(day.panchangam?.nakshatra || 'கேட்டை பின்பு மூலம்', locale);
  const yogamText = translateYogam(day.panchangam?.yogam || 'சித்த', locale);
  const piraiText = translatePirai(day.panchangam?.pirai, locale);
  const chandrashtamamText = day.panchangam?.chandrashtamam
    ? translatePanchangamPhrase(day.panchangam.chandrashtamam, locale)
    : isTa
      ? 'இன்று சந்திராஷ்டமம் இல்லை'
      : 'None today';

  const briefing = buildDailyBriefing(day);
  const rawNallaMorn = (day.auspicious_timings?.nalla_neram_morning || '').trim();
  const rawNallaEve = (day.auspicious_timings?.nalla_neram_evening || '').trim();
  const rawGowriMorn = (day.auspicious_timings?.gowri_morning || '').trim();
  const rawGowriEve = (day.auspicious_timings?.gowri_evening || '').trim();

  const isAfternoonSecondSlot = /^(12|01|02|03):/.test(rawNallaEve);
  const secondNallaLabel = isAfternoonSecondSlot
    ? (isTa ? 'பிற்பகல் / மாலை' : 'Afternoon / Eve')
    : dict.evening;
  const emptyTimingLabel = isTa ? 'இன்று இல்லை' : 'Not scheduled';

  const horas = computeDayPlanetaryHoras(day.weekday, sunrise, sunset);

  return (
    <div className="space-y-6 max-w-full overflow-hidden">
      {/* Authentic Tamil Daily Calendar Sheet */}
      <article className="calendar-sheet bg-white border-2 border-[#E2D1C3] shadow-lg rounded-3xl overflow-hidden">
        {/* Ornate Top Header */}
        <div className="relative bg-gradient-to-r from-[#700C0C] via-[#8B1515] to-[#700C0C] text-white p-3.5 sm:p-6 text-center overflow-hidden border-b-4 border-[#FFD700]">
          <div className="absolute inset-0 opacity-15 pointer-events-none mix-blend-overlay">
            <Image
              src="/images/calendar_banner.jpg"
              alt={isTa ? 'பாரம்பரிய கோயில் பின்னணி' : 'Traditional Temple Artwork'}
              fill
              sizes="(max-width: 768px) 100vw, 1100px"
              quality={65}
              className="object-cover"
              priority
            />
          </div>

          <div className="relative z-10 space-y-1.5">
            <div className="flex items-center justify-center space-x-1.5 sm:space-x-2 text-[#FFD700] text-[10px] sm:text-xs font-black tracking-widest uppercase">
              <AgalVilakkuIcon className="w-4 h-4 sm:w-5 sm:h-5 inline-block shrink-0" />
              <span className="truncate">
                {isTa ? `நம்ம தமிழ் காலண்டர் • ${yearNumber}` : `Namma Tamil Calendar • ${yearNumber}`}
              </span>
              <AgalVilakkuIcon className="w-4 h-4 sm:w-5 sm:h-5 inline-block shrink-0" />
            </div>

            <h1 className="text-xl xs:text-2xl sm:text-4xl font-black tracking-tight text-white drop-shadow-md">
              {weekdayName} • <span className="text-[#FFD700]">{monthName} {yearNumber}</span>
            </h1>

            <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-black/40 backdrop-blur-xs px-3 sm:px-4 py-1.5 rounded-full border border-[#FFD700]/40 mt-1 shadow-sm max-w-full">
              <span className="text-xs sm:text-sm font-extrabold text-[#FFE082]">
                {isTa ? (
                  <>
                    {tamilMonthLabel} மாதம் <span className="text-white text-base sm:text-lg">{day.tamil_date}</span>-ம் நாள்
                  </>
                ) : (
                  <>
                    {tamilMonthLabel} Month — Day <span className="text-white text-base sm:text-lg">{day.tamil_date}</span>
                  </>
                )}
              </span>
              <span className="text-white/60 hidden xs:inline">•</span>
              <span className="text-xs text-[#FFF9F0] font-medium">
                {tamilYearLabel} {isTa ? 'ஆண்டு' : 'Year'} • {piraiText}
              </span>
            </div>
          </div>
        </div>

        {/* Calendar Pad Body */}
        <div className="p-3.5 xs:p-5 sm:p-8 bg-[#FFFDF8] space-y-6">
          {/* Giant Numeric Date Display */}
          <div className="text-center pt-2 pb-2 relative">
            <div className="inline-block relative">
              <span className="text-6xl xs:text-7xl sm:text-8xl md:text-9xl font-black tracking-tight text-[#8B1515] drop-shadow-xs font-serif leading-none block">
                {dayNumber}
              </span>
              <span className="block text-[11px] sm:text-xs uppercase tracking-widest font-bold text-[#8C6200] mt-1.5">
                {isTa ? 'ஆங்கில தேதி' : 'Gregorian Date'}
              </span>
            </div>

            {/* Special Badges */}
            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
              {day.is_muhurtham && (
                <span className="inline-flex items-center space-x-1.5 px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-black bg-gradient-to-r from-[#FFD700] to-[#FFA000] text-[#700C0C] shadow-md border border-[#FFE082]">
                  <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-[#700C0C]" />
                  <span>{dict.muhurthamDayBadge}</span>
                </span>
              )}

              {festivalText && (
                <span className="inline-flex items-center space-x-1.5 px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-black bg-gradient-to-r from-[#C93B2B] to-[#981414] text-white shadow-md">
                  <TempleBellIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FFD700]" />
                  <span className="break-words">{festivalText}</span>
                </span>
              )}

              {festivalAddonText && (
                <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-xs font-bold bg-[#FFF3E0] text-[#D35400] border border-[#FFB74D]">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  <span>{festivalAddonText}</span>
                </span>
              )}

              {auspiciousText && (
                <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-[#E8F5E9] text-[#1B5E20] border border-[#81C784]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                  <span>{auspiciousText}</span>
                </span>
              )}

              <span className="inline-flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-bold bg-[#FFF8E7] text-[#78350F] border border-[#FCD34D]">
                <Bookmark className="w-3 h-3 text-[#D97706] shrink-0" />
                <span>{naalVagaiLabel}</span>
              </span>
            </div>
          </div>

          {/* Astronomical Highlights Strip */}
          <section aria-label="Daily Astronomical Highlights" className="p-3 sm:p-4 rounded-2xl bg-[#FFF8E7] border border-[#FCD34D] shadow-xs">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3 text-center text-xs">
              <div className="p-2 rounded-xl bg-white/80 border border-[#EBDCCF] space-y-0.5">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#8C6200] flex items-center justify-center space-x-1">
                  <Sunrise className="w-3 h-3 text-amber-600" />
                  <span>{isTa ? 'சூரிய உதயம்' : 'Sunrise'}</span>
                </span>
                <span className="font-black text-[#1F1517] block sm:text-sm">{sunrise}</span>
              </div>

              <div className="p-2 rounded-xl bg-white/80 border border-[#EBDCCF] space-y-0.5">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#8C6200] flex items-center justify-center space-x-1">
                  <Sunset className="w-3 h-3 text-rose-600" />
                  <span>{isTa ? 'சூரிய அஸ்தமனம்' : 'Sunset'}</span>
                </span>
                <span className="font-black text-[#1F1517] block sm:text-sm">{sunset}</span>
              </div>

              <div className="p-2 rounded-xl bg-white/80 border border-[#EBDCCF] space-y-0.5">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#8C6200] flex items-center justify-center space-x-1">
                  <CompassIcon className="w-3 h-3 text-[#8B1515]" />
                  <span>{isTa ? 'சூலம்' : 'Soolam'}</span>
                </span>
                <span className="font-black text-[#8B1515] block sm:text-sm">{soolamLabel}</span>
              </div>

              <div className="p-2 rounded-xl bg-white/80 border border-[#EBDCCF] space-y-0.5">
                <span className="text-[10px] sm:text-[11px] font-bold text-[#8C6200] flex items-center justify-center space-x-1">
                  <Sparkles className="w-3 h-3 text-emerald-600" />
                  <span>{isTa ? 'பரிகாரம்' : 'Parigaram'}</span>
                </span>
                <span className="font-black text-emerald-800 block sm:text-sm">{parigaramLabel}</span>
              </div>
            </div>
          </section>

          {/* Auspicious & Inauspicious Timings */}
          <section aria-labelledby="timings-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#EBDCCF] pb-2">
              <h2 id="timings-heading" className="text-base sm:text-lg font-bold text-[#8B1515] flex items-center space-x-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-[#C93B2B] shrink-0" />
                <span>{isTa ? 'இன்றைய நல்ல நேரம் & அசுப நேரங்கள்' : 'Auspicious & Inauspicious Timings (IST)'}</span>
              </h2>
              <Link
                href={`/${locale}/tools/nalla-neram-finder`}
                className="text-[11px] font-bold text-[#8B1515] hover:underline"
              >
                {isTa ? 'உங்கள் நகர நேரம் பார்க்க →' : 'Adjust for Your City →'}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border-2 border-[#86EFAC] shadow-xs">
                <div className="flex items-center justify-between border-b border-[#86EFAC]/50 pb-2 mb-2">
                  <div className="flex items-center space-x-2">
                    <AuspiciousSunIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span className="font-extrabold text-xs sm:text-sm text-[#14532D] uppercase tracking-wide">
                      {dict.nallaNeram}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#16A34A] text-white">
                    {isTa ? 'சுபம்' : 'Auspicious'}
                  </span>
                </div>
                <div className="space-y-1 text-xs sm:text-sm font-bold text-[#14532D]">
                  <div className="flex justify-between">
                    <span className="text-[#166534] font-semibold">{dict.morning}:</span>
                    <span>{rawNallaMorn && rawNallaMorn !== '-' ? rawNallaMorn : emptyTimingLabel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#166534] font-semibold">{secondNallaLabel}:</span>
                    <span>{rawNallaEve && rawNallaEve !== '-' ? rawNallaEve : emptyTimingLabel}</span>
                  </div>
                </div>
              </div>

              <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-2 border-[#FCD34D] shadow-xs">
                <div className="flex items-center justify-between border-b border-[#FCD34D]/50 pb-2 mb-2">
                  <div className="flex items-center space-x-2">
                    <AgalVilakkuIcon className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
                    <span className="font-extrabold text-xs sm:text-sm text-[#78350F] uppercase tracking-wide">
                      {dict.gowriNallaNeram}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#D97706] text-white">
                    {isTa ? 'கௌரி' : 'Gowri'}
                  </span>
                </div>
                <div className="space-y-1 text-xs sm:text-sm font-bold text-[#78350F]">
                  <div className="flex justify-between">
                    <span className="text-[#92400E] font-semibold">{dict.morning}:</span>
                    <span>{rawGowriMorn && rawGowriMorn !== '-' ? rawGowriMorn : emptyTimingLabel}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#92400E] font-semibold">{dict.evening}:</span>
                    <span>{rawGowriEve && rawGowriEve !== '-' ? rawGowriEve : emptyTimingLabel}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#FFF5F5] via-[#FFF8F0] to-[#FAF5FF] border border-[#EBDCCF] shadow-xs">
              <span className="text-xs font-bold uppercase tracking-wider text-[#C93B2B] flex items-center space-x-1.5 mb-2.5">
                <AlertTriangle className="w-4 h-4 text-[#C93B2B] shrink-0" />
                <span>{dict.inauspiciousTimings}</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
                <div className="p-2 sm:p-2.5 rounded-xl bg-white/90 border border-rose-200">
                  <span className="text-[11px] font-bold text-rose-700 block">{dict.rahuKalam}</span>
                  <span className="text-xs sm:text-sm font-black text-rose-900 mt-0.5 block">
                    {day.inauspicious_timings?.rahu_kalam || '10:30 AM - 12:00 PM'}
                  </span>
                </div>

                <div className="p-2 sm:p-2.5 rounded-xl bg-white/90 border border-amber-200">
                  <span className="text-[11px] font-bold text-amber-700 block">{dict.yamagandam}</span>
                  <span className="text-xs sm:text-sm font-black text-amber-900 mt-0.5 block">
                    {day.inauspicious_timings?.yamagandam || '03:00 PM - 04:30 PM'}
                  </span>
                </div>

                <div className="p-2 sm:p-2.5 rounded-xl bg-white/90 border border-purple-200">
                  <span className="text-[11px] font-bold text-purple-700 block">{dict.kuligai}</span>
                  <span className="text-xs sm:text-sm font-black text-purple-900 mt-0.5 block">
                    {day.inauspicious_timings?.kuligai || '07:30 AM - 09:00 AM'}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Panchangam Details Table */}
          <section aria-labelledby="panchangam-heading" className="space-y-4">
            <h2 id="panchangam-heading" className="text-base sm:text-lg font-bold text-[#8B1515] flex items-center space-x-2 border-b-2 border-[#EBDCCF] pb-2">
              <Compass className="w-4 h-4 sm:w-5 sm:h-5 text-[#8B1515] shrink-0" />
              <span>{dict.panchangam}</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 text-xs sm:text-sm">
              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FFFBF5] border border-[#EBDCCF] flex items-start space-x-2.5">
                <MoonPhaseIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 mt-0.5" phase="valarpirai" />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold text-[#8B1515] block">{dict.tithi}</span>
                  <span className="font-semibold text-[#1F1517] block break-words">{tithiText}</span>
                </div>
              </div>

              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FFFBF5] border border-[#EBDCCF] flex items-start space-x-2.5">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-[#E67E22] shrink-0 mt-0.5" />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold text-[#8B1515] block">{dict.nakshatra}</span>
                  <span className="font-semibold text-[#1F1517] block break-words">{nakshatraText}</span>
                </div>
              </div>

              <div className="p-3 sm:p-3.5 rounded-2xl bg-[#FFFBF5] border border-[#EBDCCF] flex items-start space-x-2.5">
                <AuspiciousSunIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 mt-0.5" />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold text-[#8B1515] block">{dict.yogam}</span>
                  <span className="font-semibold text-[#1F1517] block break-words">{yogamText}</span>
                </div>
              </div>

              <div className="p-3 sm:p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start space-x-2.5">
                <ShieldAlert className="w-5 h-5 sm:w-6 sm:h-6 text-[#BE123C] shrink-0 mt-0.5" />
                <div className="overflow-hidden">
                  <span className="text-xs font-bold text-[#BE123C] block">{dict.chandrashtamam}</span>
                  <span className="font-bold text-[#BE123C] block break-words">{chandrashtamamText}</span>
                </div>
              </div>
            </div>
          </section>

          {/* Daily Actionable Panchangam Guide (Unique Editorial Synthesis) */}
          <section aria-labelledby="daily-guide-heading" className="p-4 sm:p-6 rounded-2xl bg-white border-2 border-[#EBDCCF] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBDCCF] pb-3">
              <div className="flex items-center space-x-2 text-[#8B1515]">
                <BookOpen className="w-5 h-5 shrink-0" />
                <h2 id="daily-guide-heading" className="text-base sm:text-lg font-black">
                  {isTa ? 'இன்றைய நாளின் செயல் வழிகாட்டி & சிறப்பு விளக்கம்' : "Today's Practical Panchangam Guidance"}
                </h2>
              </div>
              <Link
                href={`/${locale}/tools/tarabalam-chandrashtamam`}
                className="text-xs font-black text-[#8B1515] bg-[#FFF9F0] px-3 py-1 rounded-full border border-[#D4AF37] hover:bg-[#8B1515] hover:text-white transition-all"
              >
                {isTa ? 'உங்கள் நட்சத்திர தாராபலம் பார்க்க →' : 'Check Your Star Tarabalam →'}
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#EBDCCF] space-y-1">
                <span className="font-black text-[#8B1515] block">
                  {isTa ? `நாள் வகை: ${naalVagaiLabel}` : `Day Nature: ${naalVagaiLabel}`}
                </span>
                <p className="text-[#5C5256] leading-relaxed">
                  {isTa ? briefing.naalMeaningTa : briefing.naalMeaningEn}
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#EBDCCF] space-y-1">
                <span className="font-black text-[#8B1515] block">
                  {isTa ? `யோக பலன்: ${yogamText}` : `Yogam Influence: ${yogamText}`}
                </span>
                <p className="text-[#5C5256] leading-relaxed">
                  {isTa ? briefing.yogamAdviceTa : briefing.yogamAdviceEn}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
              <div className="p-3.5 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-2">
                <span className="font-black text-emerald-900 flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{isTa ? 'இன்று செய்ய உகந்தவை' : 'Favorable Actions Today'}</span>
                </span>
                <ul className="space-y-1 text-emerald-950">
                  {(isTa ? briefing.idealForTa : briefing.idealForEn).map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <span className="font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-50/70 border border-rose-200 space-y-2">
                <span className="font-black text-rose-900 flex items-center space-x-1.5">
                  <Ban className="w-4 h-4 text-rose-700 shrink-0" />
                  <span>{isTa ? 'இன்று கவனம் & தவிர்க்க வேண்டியவை' : 'Precautions Today'}</span>
                </span>
                <ul className="space-y-1 text-rose-950">
                  {(isTa ? briefing.avoidTodayTa : briefing.avoidTodayEn).map((item, idx) => (
                    <li key={idx} className="flex items-start space-x-1.5">
                      <span className="font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* 12 Rasi Palan Grid with Detailed Interpretations */}
          <section aria-labelledby="rasi-heading" className="space-y-4 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#EBDCCF] pb-2">
              <div className="flex items-center space-x-2">
                <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] shrink-0" />
                <h2 id="rasi-heading" className="text-base sm:text-lg font-bold text-[#8B1515]">
                  {dict.rasiPalan} (12 {isTa ? 'ராசிகள் & விளக்க பலன்' : 'Zodiac Signs & Daily Guidance'})
                </h2>
              </div>
              <span className="text-[11px] sm:text-xs font-bold text-[#8B1515] bg-[#FFD700]/25 px-2.5 py-0.5 rounded-full">
                {isTa ? 'இன்றைய விரிவான பலன்' : 'Actionable Daily Forecast'}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
              {Object.entries(dict.rasiNames).map(([key, name]) => {
                const rawPalan = day.rasipalan
                  ? day.rasipalan[key as keyof typeof day.rasipalan] || 'நன்மை'
                  : 'நன்மை';
                const insight = getDetailedRasiPalan(key, rawPalan, day.weekday, locale);
                const badgeClass =
                  insight.tone === 'auspicious'
                    ? 'bg-emerald-100 text-emerald-900 border-emerald-300'
                    : insight.tone === 'caution'
                      ? 'bg-amber-100 text-amber-900 border-amber-300'
                      : 'bg-slate-100 text-slate-800 border-slate-300';

                return (
                  <div
                    key={key}
                    className="p-3.5 rounded-2xl bg-[#FFFDF8] border-2 border-[#EBDCCF] hover:border-[#D4AF37] hover:shadow-md transition-all flex items-start space-x-2.5 group"
                  >
                    <RasiIcon rasiKey={key} />
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="text-xs sm:text-sm font-black text-[#8B1515] truncate group-hover:text-[#C93B2B] transition-colors">
                          {name}
                        </span>
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border shrink-0 ${badgeClass}`}>
                          {insight.word}
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-semibold text-[#1F1517] leading-snug">
                        {insight.summary}
                      </p>
                      <div className="text-[11px] text-[#5C5256] space-y-0.5 leading-snug">
                        <p><strong>{isTa ? 'தொழில்:' : 'Work:'}</strong> {insight.career}</p>
                        <p><strong>{isTa ? 'நிதி:' : 'Finance:'}</strong> {insight.finance}</p>
                        <p><strong>{isTa ? 'குடும்பம்/நலம்:' : 'Home/Health:'}</strong> {insight.familyHealth}</p>
                      </div>
                      <div className="flex flex-wrap gap-2 pt-1 text-[10px] font-bold text-[#8B1515]">
                        <span className="px-2 py-0.5 rounded-md bg-[#FFF9F0] border border-[#EBDCCF]">
                          {isTa ? `அதிர்ஷ்ட எண்: ${insight.luckyNumber}` : `Lucky #: ${insight.luckyNumber}`}
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#FFF9F0] border border-[#EBDCCF]">
                          {isTa ? `நிறம்: ${insight.luckyColor}` : `Color: ${insight.luckyColor}`}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rasi Palan & Panchangam Calculation Transparency Note */}
            <div className="p-3.5 rounded-2xl bg-[#FFF9F0] border border-[#EBDCCF] text-[11px] sm:text-xs text-[#5C5256] leading-relaxed space-y-1.5">
              <p>
                <strong className="text-[#8B1515]">{isTa ? 'கணிப்பு அடிப்படை & நகர மாற்றம்:' : 'Calculation Basis & City Timing:'}</strong>{' '}
                {isTa
                  ? 'மேற்கண்ட பஞ்சாங்க நேரங்கள் இந்திய நேரப்படி (Asia/Kolkata) சென்னையை (13.08° N, 80.27° E) மையமாகக் கொண்ட வாக்கிய பஞ்சாங்க முறைப்படி வழங்கப்பட்டுள்ளன. பிற நகரங்கள் மற்றும் வெளிநாடுகளுக்கான உள்ளூர் நேர மாற்றத்தை அறிய '
                  : 'Timings shown above follow traditional Vakya Panchangam conventions for IST (Asia/Kolkata) centered on Chennai (13.08° N, 80.27° E). For local sunrise adjustments in other cities, use our '}
                <Link href={`/${locale}/tools/nalla-neram-finder`} className="font-bold text-[#8B1515] underline hover:text-[#700C0C]">
                  {isTa ? 'நகர வாரியான நல்ல நேரம் தேடி' : 'City Nalla Neram & Hora Finder'}
                </Link>.
              </p>
              <p>
                <strong className="text-[#8B1515]">{isTa ? 'ராசிபலன் பொறுப்புத் துறப்பு:' : 'Rasi Palan Disclaimer:'}</strong>{' '}
                {isTa
                  ? 'இங்குள்ள தினசரி ராசிபலன் பொதுவான சந்திர சஞ்சாரத்தை அடிப்படையாகக் கொண்ட கலாச்சார மற்றும் தகவல் வழிகாட்டுதல் மட்டுமே; இது தனிநபர் ஜாதகப் பலன் அல்லது உறுதியான கணிப்பு அல்ல.'
                  : 'Daily Rasi Palan reflects general lunar transit themes for informational and cultural reading only, not guaranteed outcomes or personalized astrological advice.'}
              </p>
              <p className="pt-1 border-t border-[#EBDCCF]/70 text-[10px] sm:text-[11px] font-bold text-[#8B1515]">
                {isTa
                  ? 'தரவு கடைசியாகச் சரிபார்க்கப்பட்டது: டிசம்பர் 2026 (2026–2027 வாக்கிய பஞ்சாங்கத் தொகுப்பு)'
                  : 'Last Data Updated & Verified: December 2026 (2026–2027 Vakya Panchangam Dataset)'}
              </p>
            </div>
          </section>

          {/* Daytime Planetary Hora Schedule (Unique Feature) */}
          <section aria-labelledby="hora-heading" className="space-y-3 pt-1">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-[#EBDCCF] pb-2">
              <div className="flex items-center space-x-2">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] shrink-0" />
                <h2 id="hora-heading" className="text-base sm:text-lg font-bold text-[#8B1515]">
                  {isTa ? 'இன்றைய நவகிரக ஹோரை அட்டவணை (பகல் 12 மணி நேரம்)' : "Today's Daytime Planetary Hora Schedule"}
                </h2>
              </div>
              <span className="text-[11px] font-bold text-[#5C5256]">
                {isTa ? `சிறந்த ஹோரைகள்: ${briefing.bestHorasTa}` : `Top Horas: ${briefing.bestHorasEn}`}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
              {horas.map((h) => {
                const pillColor =
                  h.quality === 'auspicious'
                    ? 'bg-emerald-50 border-emerald-200'
                    : h.quality === 'caution'
                      ? 'bg-rose-50/60 border-rose-200'
                      : 'bg-[#FFFDF8] border-[#EBDCCF]';
                const tagColor =
                  h.quality === 'auspicious'
                    ? 'text-emerald-800 bg-emerald-100'
                    : h.quality === 'caution'
                      ? 'text-rose-800 bg-rose-100'
                      : 'text-[#8B1515] bg-[#FFF3E0]';

                return (
                  <div key={h.hourNumber} className={`p-2.5 rounded-xl border ${pillColor} space-y-1`}>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-black text-[#1F1517]">{h.timeRange}</span>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${tagColor}`}>
                        {isTa ? h.planetTa : h.planetEn}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#5C5256] leading-snug">
                      {isTa ? h.bestForTa : h.bestForEn}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </article>
    </div>
  );
};
