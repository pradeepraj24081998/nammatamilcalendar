import React from 'react';
import Link from 'next/link';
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
import { Sparkles, BookOpen } from 'lucide-react';

interface DailyAstroSummaryCardProps {
  day: CalendarDay;
  locale: Locale;
}

function getCulturalContext(day: CalendarDay, locale: Locale): { text: string; guideSlug: string; guideLabel: string } {
  const isTa = locale === 'ta';
  const combined = `${day.festival_info || ''} ${day.day_auspicious || ''} ${day.panchangam?.tithi || ''}`;

  if (combined.includes('ஏகாதசி')) {
    return {
      text: isTa
        ? 'ஏகாதசி திதி ஸ்ரீ மகாவிஷ்ணு வழிபாட்டிற்கு உரிய புனித நாளாகும். அரிசி உணவைத் தவிர்த்து, துளசி தீர்த்தம் மற்றும் பழங்களுடன் உபவாசம் இருந்து விஷ்ணு சஹஸ்ரநாமம் ஓதுவது மன அமைதியையும் உடல் நலனையும் தரும்.'
        : 'Ekadashi is dedicated to Lord Maha Vishnu. Avoiding grains, taking light fruit or Tulsi water, and chanting Vishnu Sahasranamam fosters mental clarity and calm.',
      guideSlug: 'ekadashi-vratham-rules-tamil',
      guideLabel: isTa ? 'ஏகாதசி விரத விதிகள் படிக்க →' : 'Read Ekadashi Fasting Guide →',
    };
  }
  if (combined.includes('பிரதோஷம்')) {
    return {
      text: isTa
        ? 'இன்று திரயோதசி திதியில் வரும் பிரதோஷ புண்ணிய காலம். மாலை 4:30 முதல் 6:00 மணி வரை சிவாலயங்களில் நந்தி தேவருக்கு அருகம்புல் மற்றும் வில்வ இலை சமர்ப்பித்து வழிபடுவது மிகுந்த பலன் தரும்.'
        : 'Today marks sacred Pradosham on Trayodashi. Visiting a Shiva temple during twilight (4:30–6:00 PM) to offer durva grass and Vilva leaves to Nandi is deeply auspicious.',
      guideSlug: 'pradosham-fasting-rules-and-benefits',
      guideLabel: isTa ? 'பிரதோஷ வழிபாட்டு முறைகள் →' : 'Read Pradosham Guide →',
    };
  }
  if (combined.includes('அமாவாசை')) {
    return {
      text: isTa
        ? 'அமாவாசை தினம் முன்னோர்களை (பித்ருக்கள்) நன்றியுடன் நினைவுகூரும் நாளாகும். காலை வேளையில் எள்-நீர் தர்ப்பணம் செய்வதும், பசுவிற்கு அகத்திக்கீரை மற்றும் அன்னதானம் வழங்குவதும் சிறப்பாகும்.'
        : 'Amavasai is dedicated to remembering ancestors with gratitude. Morning sesame-water Tharpanam, feeding cows, and sharing food charity are traditional observances.',
      guideSlug: 'amavasai-tharpanam-guide',
      guideLabel: isTa ? 'அமாவாசை தர்ப்பண வழிகாட்டி →' : 'Read Amavasai Guide →',
    };
  }
  if (combined.includes('பௌர்ணமி')) {
    return {
      text: isTa
        ? 'முழு நிலவு நாளான பௌர்ணமி தியானம், கிரிவலம், சத்யநாராயண பூஜை மற்றும் திருவிளக்கு வழிபாட்டிற்கு உகந்த நாளாகும். மன ஆற்றலும் குடும்ப ஒற்றுமையும் பெருகும் நன்னாள்.'
        : 'Pournami (Full Moon) supports meditation, temple Girivalam, Satyanarayana puja, and evening lamp prayers for household harmony.',
      guideSlug: 'amavasai-pournami-ekadashi-pradosham',
      guideLabel: isTa ? 'விரத நாட்கள் வழிகாட்டி →' : 'Read Fasting Days Guide →',
    };
  }
  if (combined.includes('சஷ்டி')) {
    return {
      text: isTa
        ? 'சஷ்டி திதி முருகப் பெருமான் வழிபாட்டிற்குரிய சிறப்பு நாளாகும். கந்த சஷ்டி கவசம் பாராயணம் செய்வதும் எளிய சைவ உணவுடன் விரதம் இருப்பதும் மனத் துணிச்சலைத் தரும்.'
        : 'Sashti honors Lord Murugan. Reciting Kanda Sashti Kavacham and maintaining a simple sattvic diet nurture courage and focus.',
      guideSlug: 'sashti-vratham-murugan-guide',
      guideLabel: isTa ? 'சஷ்டி விரத விதிகள் →' : 'Read Sashti Guide →',
    };
  }
  if (day.is_muhurtham) {
    return {
      text: isTa
        ? 'இன்று சுப முகூர்த்த தினமாகக் குறிக்கப்பட்டுள்ளதால் திருமணப் பேச்சுவார்த்தை, புதிய தொழில் தொடக்கம், சீமந்தம் மற்றும் கிரகப்பிரவேசத் திட்டமிடல்களுக்கு உகந்த நாளாகும் (தனிப்பட்ட ஜாதகப் பொருத்தத்துடன் உறுதி செய்யவும்).'
        : 'Marked as a Subha Muhurtham day, today aligns well with wedding talks, housewarmings, and new ventures (always confirm personal Porutham with your family priest).',
      guideSlug: 'how-to-choose-subha-muhurtham-date',
      guideLabel: isTa ? 'முகூர்த்தம் தேர்ந்தெடுக்கும் 5 விதிகள் →' : '5 Rules for Choosing Muhurtham →',
    };
  }

  return {
    text: isTa
      ? `${translateTamilMonth(day.tamil_month, locale)} மாதப் பண்பாட்டு மரபில் அன்றாடப் பணிகளை நல்ல நேரம் மற்றும் சுப ஹோரையில் தொடங்குவதும், இராகு காலம்-எமகண்ட நேரங்களில் அவசர முடிவுகளைத் தவிர்ப்பதும் மன அமைதியுடன் வெற்றியைத் தரும்.`
      : `In ${translateTamilMonth(day.tamil_month, locale)} tradition, aligning new initiatives with Nalla Neram or Guru/Sukra Hora while avoiding Rahu Kalam helps bring calm focus to daily work.`,
    guideSlug: 'what-is-panchangam',
    guideLabel: isTa ? 'பஞ்சாங்கம் படிப்பது எப்படி? →' : 'How to Read Panchangam →',
  };
}

export const DailyAstroSummaryCard: React.FC<DailyAstroSummaryCardProps> = ({ day, locale }) => {
  const isTa = locale === 'ta';

  const tithi = translatePanchangamPhrase(day.panchangam?.tithi || 'சுப திதி', locale);
  const nakshatra = translatePanchangamPhrase(day.panchangam?.nakshatra || 'சுப நட்சத்திரம்', locale);
  const piraiLabel = translatePirai(day.panchangam?.pirai, locale);
  const tamilMonth = translateTamilMonth(day.tamil_month, locale);
  const tamilYear = translateTamilYear(day.tamil_year, locale);

  const rawNallaMorn = (day.auspicious_timings?.nalla_neram_morning || '').trim();
  const rawNallaEve = (day.auspicious_timings?.nalla_neram_evening || '').trim();
  const nallaMorn = rawNallaMorn && rawNallaMorn !== '-' ? rawNallaMorn : (isTa ? 'இல்லை' : 'None');
  const nallaEve = rawNallaEve && rawNallaEve !== '-' ? rawNallaEve : (isTa ? 'இல்லை' : 'None');
  const soolam = translateSoolam(day.additional_details?.soolam || 'வடக்கு', locale);
  const parigaram = translateParigaram(day.additional_details?.parigaram || 'பால்', locale);
  const festivalTitle = translateObservanceList(
    day.festival_info || day.day_auspicious || day.festival_addon,
    locale
  );
  const cultural = getCulturalContext(day, locale);

  return (
    <section
      aria-label="Daily Astronomical Summary"
      className="p-4 sm:p-5 rounded-2xl bg-[#FFFDF8] border-2 border-[#EBDCCF] space-y-3"
    >
      <div className="flex items-center space-x-2 text-[#8B1515]">
        <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
        <h2 className="text-xs sm:text-sm font-black uppercase tracking-wider">
          {isTa
            ? 'இன்றைய தமிழ் பண்பாட்டுச் சிறப்பு & பஞ்சாங்கச் சுருக்கம்'
            : 'Today in Tamil Culture & Panchangam Summary'}
        </h2>
      </div>
      <p className="text-xs sm:text-sm text-[#29262A] leading-relaxed">
        {isTa ? (
          <>
            இன்று <strong>{tamilMonth} மாதம் {day.tamil_date}-ம் நாள் ({tamilYear} ஆண்டு)</strong>.
            சந்திரனின் சஞ்சாரப்படி <strong>{piraiLabel}</strong> காலமாகும். இன்றைய முதன்மை திதி <strong>{tithi}</strong> மற்றும் நட்சத்திரம் <strong>{nakshatra}</strong> ஆகும்.
            இன்றைய காலை நல்ல நேரம் <strong>{nallaMorn}</strong>, இரண்டாம் நல்ல நேரம் <strong>{nallaEve}</strong>.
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
            Morning Nalla Neram is <strong>{nallaMorn}</strong> and the second Nalla Neram slot is <strong>{nallaEve}</strong>.
            Travel Soolam direction is <strong>{soolam}</strong> with recommended Parigaram remedy: <strong>{parigaram}</strong>.
            {festivalTitle && (
              <span className="text-[#8B1515] font-bold block mt-1">
                ★ Special Observance: {festivalTitle}.
              </span>
            )}
          </>
        )}
      </p>
      <div className="pt-2 border-t border-[#EBDCCF] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#5C5256]">
        <p className="leading-relaxed">{cultural.text}</p>
        <Link
          href={`/${locale}/learn/${cultural.guideSlug}`}
          className="inline-flex items-center space-x-1 font-black text-[#8B1515] hover:underline shrink-0"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>{cultural.guideLabel}</span>
        </Link>
      </div>
    </section>
  );
};
