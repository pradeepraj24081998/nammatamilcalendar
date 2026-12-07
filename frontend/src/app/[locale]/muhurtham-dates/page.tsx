import React from 'react';
import Link from 'next/link';
import { fetchMuhurthamDates } from '@/lib/api';
import { AdContainer } from '@/components/ui/AdContainer';
import { Locale } from '@/lib/types';
import { getDictionary } from '@/lib/i18n';
import {
  translateTamilMonth,
  translateTamilYear,
  translatePirai,
  translatePanchangamPhrase,
  translateYogam,
} from '@/lib/panchangamEngine';
import { Sparkles, Calendar, ArrowRight, Heart, BookOpen, Clock } from 'lucide-react';
import type { Metadata } from 'next';

export const revalidate = 86400;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ year?: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const search = await searchParams;
  const isEn = locale === 'en';
  const year = search.year || '2026';

  return {
    title: isEn
      ? `Tamil Muhurtham Dates ${year} | Auspicious Wedding & Suba Muhurtham`
      : `தமிழ் சுப முகூர்த்த நாட்கள் ${year} | திருமண சுப முகூர்த்த தேதிகள்`,
    description: isEn
      ? `Verified auspicious Tamil Muhurtham and wedding dates for ${year} with Valarpirai, Nalla Neram, Tithi, and Nakshatra details.`
      : `${year} ஆம் ஆண்டின் சுப முகூர்த்த நாட்கள், திருமண தேதிகள், வளர்பிறை முகூர்த்தம், நல்ல நேரம், திதி மற்றும் நட்சத்திர விவரங்கள்.`,
    alternates: {
      canonical: `https://nammatamilcalendar.in/${locale}/muhurtham-dates`,
      languages: {
        ta: 'https://nammatamilcalendar.in/ta/muhurtham-dates',
        en: 'https://nammatamilcalendar.in/en/muhurtham-dates',
      },
    },
  };
}

export default async function MuhurthamPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ year?: string; month?: string; paksha?: string }>;
}) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const locale: Locale = resolvedParams.locale === 'en' ? 'en' : 'ta';
  const dict = getDictionary(locale);
  const isTa = locale === 'ta';

  const selectedYear = resolvedSearch.year ? parseInt(resolvedSearch.year, 10) : 2026;
  const selectedMonth = resolvedSearch.month ? parseInt(resolvedSearch.month, 10) : undefined;
  const selectedPaksha = (resolvedSearch.paksha || 'all').toLowerCase();

  const allYearMuhurthams = await fetchMuhurthamDates(selectedYear);

  const muhurthamDates = allYearMuhurthams.filter((m) => {
    if (selectedMonth) {
      const mPart = parseInt(m.date.split('-')[1], 10);
      if (mPart !== selectedMonth) return false;
    }
    if (selectedPaksha === 'valarpirai') {
      const isThey = m.panchangam?.pirai === 'T' || (m.panchangam?.pirai || '').includes('தேய்பிறை');
      if (isThey) return false;
    } else if (selectedPaksha === 'theypirai') {
      const isThey = m.panchangam?.pirai === 'T' || (m.panchangam?.pirai || '').includes('தேய்பிறை');
      if (!isThey) return false;
    }
    return true;
  });

  const valarpiraiCount = allYearMuhururthamCount(allYearMuhurthams, 'valarpirai');
  const theypiraiCount = allYearMuhururthamCount(allYearMuhurthams, 'theypirai');

  const buildUrl = (yr: number, mo?: number, pk?: string) => {
    const q = new URLSearchParams();
    q.set('year', String(yr));
    if (mo) q.set('month', String(mo));
    if (pk && pk !== 'all') q.set('paksha', pk);
    return `/${locale}/muhurtham-dates?${q.toString()}`;
  };

  return (
    <div className="space-y-8">
      {/* Page Title Header */}
      <div className="bg-gradient-to-r from-[#700C0C] via-[#8B1515] to-[#700C0C] text-white p-6 sm:p-8 rounded-3xl shadow-xl border-b-4 border-[#FFD700] space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center space-x-3 mb-2">
              <Heart className="w-7 h-7 text-[#FFD700] fill-[#FFD700]" />
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
                {dict.muhurthamDates} <span className="text-[#FFD700]">{selectedYear}</span>
              </h1>
            </div>
            <p className="text-xs sm:text-sm text-[#FFF9F0]/90 max-w-2xl font-medium">
              {isTa
                ? 'திருமணம், சீமந்தம், கிரகப்பிரவேசம் மற்றும் அனைத்து நற்காரியங்களுக்கும் உகந்த சுப முகூர்த்த தினங்களின் நட்சத்திர, திதி மற்றும் நல்ல நேர விவரங்களுடன் கூடிய முழுமையான பட்டியல்.'
                : 'Authoritative Tamil Muhurtham dates for weddings, housewarming, and auspicious beginnings — complete with lunar phase, Nakshatra, Tithi, and Nalla Neram.'}
            </p>
          </div>

          {/* Year Filter */}
          <div className="flex items-center space-x-2 shrink-0 bg-black/25 p-1 rounded-2xl border border-white/20">
            {[2026, 2027].map((yr) => (
              <Link
                key={yr}
                href={buildUrl(yr, selectedMonth, selectedPaksha)}
                className={`px-4 py-1.5 rounded-xl text-xs sm:text-sm font-black transition-all ${
                  selectedYear === yr
                    ? 'bg-[#FFD700] text-[#700C0C] shadow-md ring-2 ring-white/30'
                    : 'text-white hover:bg-white/15'
                }`}
              >
                {yr}
              </Link>
            ))}
          </div>
        </div>

        {/* Paksha Filter Pills */}
        <div className="pt-3 border-t border-white/20 flex flex-wrap items-center gap-2 text-xs font-bold">
          {[
            { id: 'all', ta: `அனைத்தும் (${allYearMuhurthams.length})`, en: `All (${allYearMuhurthams.length})` },
            { id: 'valarpirai', ta: `வளர்பிறை (${valarpiraiCount})`, en: `Valarpirai / Waxing (${valarpiraiCount})` },
            { id: 'theypirai', ta: `தேய்பிறை (${theypiraiCount})`, en: `Theypirai / Waning (${theypiraiCount})` },
          ].map((pk) => {
            const active = selectedPaksha === pk.id;
            return (
              <Link
                key={pk.id}
                href={buildUrl(selectedYear, selectedMonth, pk.id)}
                className={`px-3 py-1.5 rounded-xl transition-all ${
                  active ? 'bg-[#FFD700] text-[#700C0C] font-black shadow-md' : 'bg-white/15 text-white hover:bg-white/25'
                }`}
              >
                {isTa ? pk.ta : pk.en}
              </Link>
            );
          })}
        </div>

        {/* Month Jump Pills */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
          <Link
            href={buildUrl(selectedYear, undefined, selectedPaksha)}
            className={`px-3 py-1 rounded-lg shrink-0 transition-all ${
              !selectedMonth ? 'bg-white text-[#8B1515] font-black' : 'bg-black/25 text-white/90 hover:bg-white/20'
            }`}
          >
            {isTa ? '12 மாதங்கள்' : 'All Months'}
          </Link>
          {dict.months.map((mName, idx) => {
            const mNum = idx + 1;
            const active = selectedMonth === mNum;
            return (
              <Link
                key={mNum}
                href={buildUrl(selectedYear, mNum, selectedPaksha)}
                className={`px-2.5 py-1 rounded-lg shrink-0 transition-all ${
                  active ? 'bg-white text-[#8B1515] font-black' : 'bg-black/25 text-white/90 hover:bg-white/20'
                }`}
              >
                {mName.slice(0, 4)}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Dates Grid */}
      {muhurthamDates.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {muhurthamDates.map((mDay) => {
            const [yS, mS, dS] = mDay.date.split('-');
            const monthName = dict.months[parseInt(mS, 10) - 1] || mS;
            const dayNum = parseInt(dS, 10);
            const weekdayName = dict.weekdays[mDay.weekday] || '';

            const tMonth = translateTamilMonth(mDay.tamil_month, locale);
            const tYear = translateTamilYear(mDay.tamil_year, locale);
            const piraiLabel = translatePirai(mDay.panchangam?.pirai, locale);
            const nakshatraShort = translatePanchangamPhrase(mDay.panchangam?.nakshatra || '', locale);
            const tithiShort = translatePanchangamPhrase(mDay.panchangam?.tithi || '', locale);
            const yogamLabel = translateYogam(mDay.panchangam?.yogam || 'சித்த', locale);

            return (
              <Link
                key={mDay.date}
                href={`/${locale}/calendar/${mDay.date}`}
                className="bg-white border-2 border-[#EBDCCF] hover:border-[#8B1515] p-5 rounded-3xl hover:shadow-lg transition-all flex flex-col justify-between group active:scale-[0.99] touch-manipulation"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-[#C93B2B] uppercase tracking-wider block">
                        {weekdayName}
                      </span>
                      <span className="text-xl font-black text-[#8B1515] mt-0.5 block group-hover:text-[#C93B2B]">
                        {dayNum} {monthName} {yS}
                      </span>
                    </div>

                    <span className="inline-flex items-center space-x-1 px-2.5 py-1 rounded-full text-[11px] font-black bg-[#FEF3C7] text-[#78350F] border border-amber-300 shrink-0">
                      <Sparkles className="w-3 h-3 text-[#D97706]" />
                      <span>{isTa ? 'சுப முகூர்த்தம்' : 'Muhurtham'}</span>
                    </span>
                  </div>

                  <div className="mt-3 p-2.5 rounded-xl bg-[#FFFDF8] border border-[#EBDCCF] text-xs font-bold text-[#1F1517] space-y-1">
                    <span className="block text-[#8B1515]">
                      {tMonth} {mDay.tamil_date} ({tYear}) • {piraiLabel}
                    </span>
                    <span className="block text-[11px] text-[#5C5256] font-medium line-clamp-1">
                      {isTa ? 'நட்சத்திரம்:' : 'Star:'} {nakshatraShort}
                    </span>
                    <span className="block text-[11px] text-[#5C5256] font-medium line-clamp-1">
                      {isTa ? 'திதி:' : 'Tithi:'} {tithiShort}
                    </span>
                    <span className="flex items-center space-x-1 text-[11px] text-emerald-800 font-bold pt-0.5">
                      <Clock className="w-3 h-3 shrink-0" />
                      <span>
                        {isTa ? 'நல்ல நேரம்:' : 'Nalla Neram:'} {mDay.auspicious_timings?.nalla_neram_morning || '09:15 - 10:15'}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#EBDCCF]/60 flex items-center justify-between text-xs font-bold text-[#5C5256]">
                  <span>{yogamLabel}</span>
                  <ArrowRight className="w-4 h-4 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="bg-white border-2 border-[#EBDCCF] p-12 rounded-3xl text-center space-y-3">
          <Calendar className="w-8 h-8 text-[#A89FA4] mx-auto" />
          <p className="text-sm font-bold text-[#5C5256]">
            {isTa ? 'தேர்ந்தெடுக்கப்பட்ட பிரிவிற்கு முகூர்த்த நாட்கள் இல்லை.' : 'No Muhurtham dates match this filter.'}
          </p>
          <Link
            href={buildUrl(selectedYear)}
            className="inline-block px-4 py-2 rounded-xl bg-[#8B1515] text-white text-xs font-black"
          >
            {isTa ? `${selectedYear} அனைத்து முகூர்த்தங்களும்` : `View All ${selectedYear} Dates`}
          </Link>
        </div>
      )}

      {/* Editorial Guide on Muhurtham Selection */}
      <div className="bg-white border-2 border-[#EBDCCF] p-6 sm:p-8 rounded-3xl shadow-xs space-y-6 text-sm sm:text-base leading-relaxed text-[#1F1517]">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-[#8B1515]">
            <BookOpen className="w-5 h-5 text-[#8B1515]" />
            <h2 className="text-lg sm:text-xl font-black">
              {isTa ? 'சுப முகூர்த்தம் நிர்ணயிக்கும் ஜோதிட விதிகள்' : 'Astrological Rules for Fixing a Suba Muhurtham'}
            </h2>
          </div>
          <p className="text-[#29262A] text-xs sm:text-sm leading-relaxed">
            {isTa
              ? 'திருமண முகூர்த்தம் என்பது தம்பதிகளின் எதிர்கால ஒற்றுமை, சந்தான பாக்கியம் மற்றும் நீண்ட ஆயுளைத் தீர்மானிக்கும் மிக உன்னதமான காலமாகும். முகூர்த்த நிர்ணயத்தில் வளர்பிறை திதிகள் (துவிதியை, திருதியை, பஞ்சமி, சப்தமி, தசமி, திரயோதசி), ரோகிணி, மிருகசீரிஷம், உத்திரம், அஸ்தம், சுவாதி, அனுஷம், உத்திராடம், ரேவதி போன்ற சுப நட்சத்திரங்கள், மற்றும் குரு, சுக்கிரன் பார்வை பெற்ற சுப லக்னங்கள் தேர்ந்தெடுக்கப்படுகின்றன.'
              : 'Selecting an auspicious wedding Muhurtham requires evaluating several astrological factors: favorable lunar phases (Shukla Paksha), harmonious Nakshatras (Rohini, Mrigashirsha, Uthiram, Hastham, Swathi, Anusham, Uthiradam, Revathi), and planetary alignment free of malefic afflictions.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#EBDCCF] space-y-1.5">
            <span className="font-bold text-[#8B1515] block">
              {isTa ? 'ஆடி, புரட்டாசி, மார்கழி மாதங்களில் திருமணம் தவிர்க்கப்படுவது ஏன்?' : 'Why are Aadi, Purattasi, and Margazhi avoided for weddings?'}
            </span>
            <p className="text-[#5C5256]">
              {isTa
                ? 'இம்மாதங்கள் ஆன்மிக மற்றும் இறை வழிபாட்டிற்காக முழுமையாக ஒதுக்கப்பட்ட மாதங்கள் ஆகும். ஆடி மாதம் அம்பாள் வழிபாட்டிற்கும், புரட்டாசி பெருமாள் வழிபாட்டிற்கும், மார்கழி தனுர்மாத இறை வழிபாட்டிற்கும் பிரத்யேகமானவை என்பதால் குடும்ப சுப நிகழ்வுகள் இக்காலத்தில் நடத்தப்படுவதில்லை.'
                : 'These three Tamil months are spiritually consecrated entirely to temple worship and tapas (Amman in Aadi, Venkateswara in Purattasi, and Vishnu/Shiva in Margazhi), reserving secular domestic sacraments for other months.'}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFDF8] border border-[#EBDCCF] space-y-1.5">
            <span className="font-bold text-[#8B1515] block">
              {isTa ? 'வளர்பிறை முகூர்த்தத்தின் சிறப்பு' : 'Significance of Valarpirai Muhurtham'}
            </span>
            <p className="text-[#5C5256]">
              {isTa
                ? 'சந்திரன் நாளுக்கு நாள் வளர்ந்து பிரகாசிக்கும் வளர்பிறை காலத்தில் தொடங்கப்படும் குடும்ப நற்காரியங்கள் இல்லற வாழ்வில் தொடர் சுபிட்சத்தையும் குடும்ப வளர்ச்சியையும் வழங்கும் என்பது நம்பிக்கை.'
                : 'Shukla Paksha (waxing moon) represents expanding illumination and energetic growth, making it universally favored for starting new homes, partnerships, and matrimonial bonds.'}
            </p>
          </div>
        </div>
      </div>

      <AdContainer slotName="Muhurtham Bottom Banner" format="banner" />
    </div>
  );
}

function allYearMuhururthamCount(days: Awaited<ReturnType<typeof fetchMuhurthamDates>>, target: 'valarpirai' | 'theypirai') {
  return days.filter((d) => {
    const isThey = d.panchangam?.pirai === 'T' || (d.panchangam?.pirai || '').includes('தேய்பிறை');
    return target === 'theypirai' ? isThey : !isThey;
  }).length;
}
