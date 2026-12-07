import React from 'react';
import { CalendarDay, Locale } from '@/lib/types';
import {
  translateTamilMonth,
  translateTamilYear,
  translatePirai,
  translatePanchangamPhrase,
  translateSoolam,
  translateParigaram,
  translateObservanceList,
} from '@/lib/panchangamEngine';
import { Sparkles } from 'lucide-react';

interface DailyAstroSummaryCardProps {
  day: CalendarDay;
  locale: Locale;
}

export const DailyAstroSummaryCard: React.FC<DailyAstroSummaryCardProps> = ({ day, locale }) => {
  const isTa = locale === 'ta';

  const tithi = translatePanchangamPhrase(day.panchangam?.tithi || 'சுப திதி', locale);
  const nakshatra = translatePanchangamPhrase(day.panchangam?.nakshatra || 'சுப நட்சத்திரம்', locale);
  const piraiLabel = translatePirai(day.panchangam?.pirai, locale);
  const tamilMonth = translateTamilMonth(day.tamil_month, locale);
  const tamilYear = translateTamilYear(day.tamil_year, locale);

  const nallaMorn = day.auspicious_timings?.nalla_neram_morning || '09:15 - 10:15';
  const nallaEve = day.auspicious_timings?.nalla_neram_evening || '04:45 - 05:45';
  const soolam = translateSoolam(day.additional_details?.soolam || 'வடக்கு', locale);
  const parigaram = translateParigaram(day.additional_details?.parigaram || 'பால்', locale);
  const festivalTitle = translateObservanceList(
    day.festival_info || day.day_auspicious || day.festival_addon,
    locale
  );

  return (
    <section
      aria-label="Daily Astronomical Summary"
      className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF8] border-2 border-[#EBDCCF] space-y-2"
    >
      <div className="flex items-center space-x-2 text-[#8B1515]">
        <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
        <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider">
          {isTa
            ? 'இன்றைய நாளின் முக்கிய ஜோதிடக் குறிப்புகள் & சுருக்கம்'
            : 'Astrological Day Summary & Panchangam Overview'}
        </h2>
      </div>
      <p className="text-xs sm:text-sm text-[#29262A] leading-relaxed">
        {isTa ? (
          <>
            இன்று <strong>{tamilMonth} மாதம் {day.tamil_date}-ம் நாள் ({tamilYear} ஆண்டு)</strong>.
            சந்திரனின் சஞ்சாரப்படி <strong>{piraiLabel}</strong> காலமாகும். இன்றைய முதன்மை திதி <strong>{tithi}</strong> மற்றும் நட்சத்திரம் <strong>{nakshatra}</strong> ஆகும்.
            இன்றைய காலை நல்ல நேரம் <strong>{nallaMorn}</strong> மற்றும் மாலை நல்ல நேரம் <strong>{nallaEve}</strong> ஆகும்.
            பயணத்திற்கான சூலம் <strong>{soolam}</strong> திசையில் உள்ளது; அதற்கான பரிகாரம் <strong>{parigaram}</strong>.
            {festivalTitle && (
              <span className="text-[#8B1515] font-bold block mt-1">
                ★ இன்றைய சிறப்பு: {festivalTitle}.
              </span>
            )}
          </>
        ) : (
          <>
            Today corresponds to <strong>{tamilMonth} Day {day.tamil_date}, {tamilYear} Year</strong>.
            The lunar cycle is <strong>{piraiLabel}</strong> with prevailing Tithi <strong>{tithi}</strong> and Nakshatra <strong>{nakshatra}</strong>.
            Auspicious Nalla Neram intervals are <strong>{nallaMorn}</strong> in the morning and <strong>{nallaEve}</strong> in the evening.
            Travel Soolam direction is <strong>{soolam}</strong> with recommended Parigaram remedy: <strong>{parigaram}</strong>.
            {festivalTitle && (
              <span className="text-[#8B1515] font-bold block mt-1">
                ★ Special Observance: {festivalTitle}.
              </span>
            )}
          </>
        )}
      </p>
    </section>
  );
};
