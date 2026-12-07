'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { Locale, CalendarDay } from '@/lib/types';
import {
  NAKSHATRAS_ORDERED,
  RASIS_ORDERED,
  extractPrimaryNakshatraIndex,
  calculateTarabalam,
  translatePanchangamPhrase,
  translateTamilMonth,
} from '@/lib/panchangamEngine';
import data2026Raw from '@/data/calendar/2026.json';
import data2027Raw from '@/data/calendar/2027.json';
import { getTodayISTString } from '@/lib/dateUtils';
import { ShieldAlert, CheckCircle2, AlertTriangle, Calendar, ArrowRight, RotateCcw } from 'lucide-react';

interface TarabalamCheckerProps {
  locale: Locale;
}

const allDays: CalendarDay[] = [
  ...(data2026Raw as unknown as CalendarDay[]),
  ...(data2027Raw as unknown as CalendarDay[]),
];

const dayMapByDate = new Map<string, CalendarDay>(allDays.map((d) => [d.date, d]));

export const TarabalamChecker: React.FC<TarabalamCheckerProps> = ({ locale }) => {
  const isTa = locale === 'ta';
  const todayStr = getTodayISTString();
  const defaultDate = dayMapByDate.has(todayStr) ? todayStr : (allDays[0]?.date || '2026-01-01');

  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [janmaStarIdx, setJanmaStarIdx] = useState(0); // Default: Ashwini
  const [selectedRasiId, setSelectedRasiId] = useState('mesham');

  useEffect(() => {
    const timer = setTimeout(() => {
      const liveToday = getTodayISTString();
      if (dayMapByDate.has(liveToday)) {
        setSelectedDate(liveToday);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const dayData = dayMapByDate.get(selectedDate) || null;
  const selectedRasi = RASIS_ORDERED.find((r) => r.id === selectedRasiId) || RASIS_ORDERED[0];

  const tarabalamResult = useMemo(() => {
    if (!dayData) return null;
    const dayStarIdx = extractPrimaryNakshatraIndex(dayData.panchangam?.nakshatra || '');
    return calculateTarabalam(janmaStarIdx, dayStarIdx);
  }, [dayData, janmaStarIdx]);

  const isChandrashtamamToday = useMemo(() => {
    if (!dayData?.panchangam?.chandrashtamam) return false;
    const ch = dayData.panchangam.chandrashtamam;
    return selectedRasi.starsTa.some((star) => ch.includes(star) || (star === 'அசுவினி' && ch.includes('அஸ்வினி')));
  }, [dayData, selectedRasi]);

  const upcomingChandrashtamamDates = useMemo(() => {
    return allDays
      .filter((d) => {
        if (d.date < selectedDate) return false;
        const ch = d.panchangam?.chandrashtamam || '';
        return selectedRasi.starsTa.some((star) => ch.includes(star) || (star === 'அசுவினி' && ch.includes('அஸ்வினி')));
      })
      .slice(0, 6);
  }, [selectedDate, selectedRasi]);

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-[#EBDCCF] p-5 sm:p-8 rounded-3xl shadow-sm space-y-6">
        {/* Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Date */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-black text-[#8B1515] uppercase tracking-wider">
                {isTa ? 'தேதி (2026–2027):' : 'Check Date:'}
              </label>
              <button
                type="button"
                onClick={() => setSelectedDate(defaultDate)}
                className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-[#FFF9F0] text-[#8B1515] border border-[#EBDCCF] hover:bg-[#8B1515] hover:text-white transition-all cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{isTa ? 'இன்று' : 'Today'}</span>
              </button>
            </div>
            <input
              type="date"
              min="2026-01-01"
              max="2027-12-31"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#EBDCCF] bg-[#FFFDF8] text-sm font-bold text-[#1F1517] focus:border-[#8B1515] focus:outline-none"
            />
          </div>

          {/* Janma Nakshatra */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-[#8B1515] uppercase tracking-wider">
              {isTa ? 'உங்கள் ஜென்ம நட்சத்திரம்:' : 'Your Birth Star (Nakshatra):'}
            </label>
            <select
              value={janmaStarIdx}
              onChange={(e) => setJanmaStarIdx(parseInt(e.target.value, 10))}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#EBDCCF] bg-[#FFFDF8] text-sm font-bold text-[#1F1517] focus:border-[#8B1515] focus:outline-none"
            >
              {NAKSHATRAS_ORDERED.map((n) => (
                <option key={n.index} value={n.index}>
                  {n.index + 1}. {isTa ? n.ta : n.en}
                </option>
              ))}
            </select>
          </div>

          {/* Janma Rasi */}
          <div className="space-y-2">
            <label className="block text-xs font-black text-[#8B1515] uppercase tracking-wider">
              {isTa ? 'உங்கள் ராசி (சந்திராஷ்டமம் அறிய):' : 'Your Moon Sign (Rasi):'}
            </label>
            <select
              value={selectedRasiId}
              onChange={(e) => setSelectedRasiId(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border-2 border-[#EBDCCF] bg-[#FFFDF8] text-sm font-bold text-[#1F1517] focus:border-[#8B1515] focus:outline-none"
            >
              {RASIS_ORDERED.map((r) => (
                <option key={r.id} value={r.id}>
                  {isTa ? r.ta : r.en}
                </option>
              ))}
            </select>
          </div>
        </div>

        {dayData && tarabalamResult ? (
          <div className="space-y-5 animate-in fade-in">
            {/* Result Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Tarabalam Card */}
              <div
                className={`p-5 rounded-2xl border-2 space-y-2.5 ${
                  tarabalamResult.tara.auspicious
                    ? 'bg-emerald-50/80 border-emerald-300'
                    : 'bg-amber-50/80 border-amber-300'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-[#8B1515]">
                    {isTa ? 'இன்றைய தாராபலம் முடிவு' : 'Tarabalam Compatibility'}
                  </span>
                  <span
                    className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-black ${
                      tarabalamResult.tara.auspicious
                        ? 'bg-emerald-700 text-white'
                        : 'bg-amber-700 text-white'
                    }`}
                  >
                    {tarabalamResult.tara.auspicious ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <AlertTriangle className="w-3 h-3" />
                    )}
                    <span>{tarabalamResult.tara.auspicious ? (isTa ? 'சாதகம்' : 'Favorable') : isTa ? 'கவனம்' : 'Caution'}</span>
                  </span>
                </div>

                <div>
                  <span className="text-xl sm:text-2xl font-black text-[#1F1517] block">
                    {isTa ? tarabalamResult.tara.ta : tarabalamResult.tara.en}
                  </span>
                  <span className="text-xs font-bold text-[#5C5256] block mt-1">
                    {isTa ? 'அன்றைய நட்சத்திரம்:' : "Day's Primary Star:"}{' '}
                    <strong className="text-[#8B1515]">
                      {isTa ? tarabalamResult.dayStar.ta : tarabalamResult.dayStar.en}
                    </strong>{' '}
                    ({translatePanchangamPhrase(dayData.panchangam?.nakshatra || '', locale)})
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#29262A] leading-relaxed pt-1">
                  {isTa ? tarabalamResult.tara.adviceTa : tarabalamResult.tara.adviceEn}
                </p>
              </div>

              {/* Chandrashtamam Card */}
              <div
                className={`p-5 rounded-2xl border-2 space-y-2.5 ${
                  isChandrashtamamToday ? 'bg-rose-50 border-rose-300' : 'bg-[#FFFDF8] border-[#EBDCCF]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black uppercase tracking-wider text-[#8B1515]">
                    {isTa ? 'சந்திராஷ்டமம் நிலை' : 'Chandrashtamam Status'}
                  </span>
                  <span
                    className={`inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-full text-[11px] font-black ${
                      isChandrashtamamToday ? 'bg-rose-700 text-white' : 'bg-emerald-100 text-emerald-900'
                    }`}
                  >
                    <ShieldAlert className="w-3 h-3" />
                    <span>
                      {isChandrashtamamToday
                        ? isTa
                          ? 'சந்திராஷ்டமம் உள்ளது'
                          : 'Active Today'
                        : isTa
                          ? 'சந்திராஷ்டமம் இல்லை'
                          : 'Clear Today'}
                    </span>
                  </span>
                </div>

                <div>
                  <span className="text-lg sm:text-xl font-black text-[#1F1517] block">
                    {isTa ? selectedRasi.ta : selectedRasi.en}
                  </span>
                  <span className="text-xs font-bold text-[#5C5256] block mt-1">
                    {isTa ? 'ராசி நட்சத்திரங்கள்:' : 'Rasi Stars:'}{' '}
                    {isTa ? selectedRasi.starsTa.join(', ') : selectedRasi.starsEn}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-[#29262A] leading-relaxed pt-1">
                  {isChandrashtamamToday
                    ? isTa
                      ? `${selectedDate} அன்று உங்கள் ராசிக்கு சந்திராஷ்டமம் உள்ளது (${translatePanchangamPhrase(dayData.panchangam?.chandrashtamam || '', 'ta')}). புதிய முயற்சிகள், வாக்குவாதங்கள் மற்றும் அபாயகரமான பயணங்களைத் தவிர்த்து இறை வழிபாடு மேற்கொள்வது நன்று.`
                      : `Chandrashtamam is active for ${selectedRasi.en} on ${selectedDate}. Avoid launching major contracts, conflicts, or hasty travel; prefer calm routines and prayer.`
                    : isTa
                      ? `${selectedDate} அன்று உங்கள் ராசிக்கு சந்திராஷ்டமம் இல்லை. அன்றைய சந்திராஷ்டமம்: ${dayData.panchangam?.chandrashtamam || 'இல்லை'}.`
                      : `No Chandrashtamam restriction for ${selectedRasi.en} on ${selectedDate}. (Today's Chandrashtamam applies to: ${translatePanchangamPhrase(dayData.panchangam?.chandrashtamam || 'None', 'en')}).`}
                </p>
              </div>
            </div>

            {/* Upcoming Chandrashtamam Dates for Selected Rasi */}
            {upcomingChandrashtamamDates.length > 0 && (
              <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF9F0] border border-[#D4AF37] space-y-3">
                <div className="flex items-center space-x-2 text-[#8B1515]">
                  <Calendar className="w-4 h-4" />
                  <h3 className="text-xs sm:text-sm font-black">
                    {isTa
                      ? `${selectedRasi.ta} ராசிக்கான அடுத்த சந்திராஷ்டம நாட்கள் (${selectedDate} முதல்)`
                      : `Upcoming Chandrashtamam Dates for ${selectedRasi.en}`}
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                  {upcomingChandrashtamamDates.map((u) => (
                    <Link
                      key={u.date}
                      href={`/${locale}/calendar/${u.date}`}
                      className="p-3 rounded-xl bg-white border border-[#EBDCCF] hover:border-[#8B1515] transition-all flex items-center justify-between group"
                    >
                      <div>
                        <span className="font-black text-[#8B1515] block">{u.date}</span>
                        <span className="text-[11px] text-[#5C5256]">
                          {translateTamilMonth(u.tamil_month, locale)} {u.tamil_date}
                        </span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <p className="text-xs text-rose-600 font-bold">
            {isTa ? 'தேர்ந்தெடுக்கப்பட்ட தேதிக்கு தரவு இல்லை.' : 'No calendar data for this date.'}
          </p>
        )}
      </div>
    </div>
  );
};
