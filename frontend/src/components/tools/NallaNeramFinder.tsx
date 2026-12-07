'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Locale, CalendarDay } from '@/lib/types';
import { Clock, AlertTriangle, ArrowRight, RotateCcw, MapPin, Star, CheckCircle2, Ban } from 'lucide-react';
import { AuspiciousSunIcon, AgalVilakkuIcon } from '@/components/ui/CalendarIcons';
import data2026Raw from '@/data/calendar/2026.json';
import data2027Raw from '@/data/calendar/2027.json';
import { getTodayISTString } from '@/lib/dateUtils';
import {
  GLOBAL_CITIES,
  shiftTimingRange,
  translateTamilMonth,
  translateTamilYear,
  translateObservanceList,
  computeGowriPanchangam,
  computeDayPlanetaryHoras,
} from '@/lib/panchangamEngine';

interface NallaNeramFinderProps {
  locale: Locale;
}

const allDays: CalendarDay[] = [
  ...(data2026Raw as unknown as CalendarDay[]),
  ...(data2027Raw as unknown as CalendarDay[]),
];

const dayMapByDate = new Map<string, CalendarDay>(allDays.map((d) => [d.date, d]));

export const NallaNeramFinder: React.FC<NallaNeramFinderProps> = ({ locale }) => {
  const isTa = locale === 'ta';
  const todayStr = getTodayISTString();
  const defaultDate = dayMapByDate.has(todayStr) ? todayStr : (allDays[0]?.date || '2026-01-01');

  const [selectedDate, setSelectedDate] = useState(defaultDate);
  const [selectedCityId, setSelectedCityId] = useState('chennai');
  const [dayData, setDayData] = useState<CalendarDay | null>(dayMapByDate.get(defaultDate) || allDays[0]);

  useEffect(() => {
    const timer = setTimeout(() => {
      const liveToday = getTodayISTString();
      if (dayMapByDate.has(liveToday)) {
        setSelectedDate(liveToday);
        const found = dayMapByDate.get(liveToday);
        if (found) setDayData(found);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleDateChange = (dateStr: string) => {
    setSelectedDate(dateStr);
    setDayData(dayMapByDate.get(dateStr) || null);
  };

  const handleResetToToday = () => {
    setSelectedDate(defaultDate);
    setDayData(dayMapByDate.get(defaultDate) || null);
  };

  const city = GLOBAL_CITIES.find((c) => c.id === selectedCityId) || GLOBAL_CITIES[0];
  const offset = city.offsetMinutesFromChennai;

  const baseSunrise = dayData?.additional_details?.sunrise || '06:05 AM';
  const baseSunset = dayData?.additional_details?.sunset || '06:08 PM';
  const gowriSlots = dayData ? computeGowriPanchangam(dayData.weekday, baseSunrise, baseSunset) : [];
  const horaSlots = dayData ? computeDayPlanetaryHoras(dayData.weekday, baseSunrise, baseSunset) : [];

  return (
    <div className="space-y-6">
      <div className="bg-white border-2 border-[#EBDCCF] p-5 sm:p-8 rounded-3xl shadow-sm space-y-6">
        {/* Controls Row: Date + City Selector */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs sm:text-sm font-black text-[#8B1515] uppercase tracking-wider">
                {isTa ? 'தேதியைத் தேர்ந்தெடுக்கவும்:' : 'Select Date (2026 – 2027):'}
              </label>
              <button
                type="button"
                onClick={handleResetToToday}
                className="inline-flex items-center space-x-1 px-3 py-1 rounded-xl text-xs font-bold bg-[#FFF9F0] text-[#8B1515] border border-[#EBDCCF] hover:bg-[#8B1515] hover:text-white transition-all cursor-pointer"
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
              onChange={(e) => handleDateChange(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#EBDCCF] bg-[#FFFDF8] text-sm font-bold text-[#1F1517] focus:border-[#8B1515] focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <label className="flex items-center space-x-1.5 text-xs sm:text-sm font-black text-[#8B1515] uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5" />
              <span>{isTa ? 'உங்கள் நகரம் / நாடு:' : 'Your City / Region (Sunrise Adjust):'}</span>
            </label>
            <select
              value={selectedCityId}
              onChange={(e) => setSelectedCityId(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-[#EBDCCF] bg-[#FFFDF8] text-sm font-bold text-[#1F1517] focus:border-[#8B1515] focus:outline-none"
            >
              {GLOBAL_CITIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {isTa ? c.nameTa : c.nameEn}
                </option>
              ))}
            </select>
            <span className="text-[11px] text-[#5C5256] font-medium block">
              {isTa ? city.noteTa : city.noteEn}
            </span>
          </div>
        </div>

        {dayData ? (
          <div className="space-y-6 animate-in fade-in">
            {/* Day Title Ribbon */}
            <div className="p-4 rounded-2xl bg-[#FFF9F0] border-2 border-[#D4AF37] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-base sm:text-lg font-black text-[#8B1515] block">
                  {dayData.date} • {translateTamilMonth(dayData.tamil_month, locale)} {dayData.tamil_date} ({translateTamilYear(dayData.tamil_year, locale)})
                </span>
                <span className="text-xs text-[#5C5256] font-semibold">
                  {translateObservanceList(dayData.day_auspicious || dayData.festival_info, locale) ||
                    (isTa ? 'சுப தினம்' : 'Regular Auspicious Day')}
                </span>
              </div>
              {dayData.is_muhurtham && (
                <span className="px-3 py-1 rounded-full text-xs font-black bg-amber-100 text-amber-900 border border-amber-300 self-start sm:self-center">
                  ★ {isTa ? 'சுப முகூர்த்த நாள்' : 'Muhurtham Day'}
                </span>
              )}
            </div>

            {/* Auspicious Timings Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#F0FDF4] to-[#DCFCE7] border-2 border-[#86EFAC] space-y-2">
                <div className="flex items-center justify-between border-b border-emerald-300/60 pb-2">
                  <div className="flex items-center space-x-2 text-emerald-900 font-black text-sm">
                    <AuspiciousSunIcon className="w-5 h-5 text-emerald-700" />
                    <span>{isTa ? 'நல்ல நேரம்' : 'Nalla Neram'}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                    {isTa ? 'சுபம்' : 'Good'}
                  </span>
                </div>
                <div className="space-y-1 text-xs sm:text-sm font-bold text-emerald-950">
                  <div className="flex justify-between">
                    <span className="text-emerald-800">{isTa ? 'காலை:' : 'Morning:'}</span>
                    <span>{shiftTimingRange(dayData.auspicious_timings?.nalla_neram_morning, offset)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-800">{isTa ? 'மாலை:' : 'Evening:'}</span>
                    <span>{shiftTimingRange(dayData.auspicious_timings?.nalla_neram_evening, offset)}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7] border-2 border-[#FCD34D] space-y-2">
                <div className="flex items-center justify-between border-b border-amber-300/60 pb-2">
                  <div className="flex items-center space-x-2 text-amber-900 font-black text-sm">
                    <AgalVilakkuIcon className="w-5 h-5 text-amber-700" />
                    <span>{isTa ? 'கௌரி நல்ல நேரம்' : 'Gowri Nalla Neram'}</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-600 text-white">
                    {isTa ? 'கௌரி' : 'Gowri'}
                  </span>
                </div>
                <div className="space-y-1 text-xs sm:text-sm font-bold text-amber-950">
                  <div className="flex justify-between">
                    <span className="text-amber-800">{isTa ? 'காலை:' : 'Morning:'}</span>
                    <span>{shiftTimingRange(dayData.auspicious_timings?.gowri_morning, offset)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-amber-800">{isTa ? 'மாலை:' : 'Evening:'}</span>
                    <span>{shiftTimingRange(dayData.auspicious_timings?.gowri_evening, offset)}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Inauspicious Timings Cards */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[#FFF5F5] border border-rose-200 space-y-3">
              <span className="text-xs font-black uppercase tracking-wider text-rose-800 flex items-center space-x-1.5">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>{isTa ? 'தவிர்க்க வேண்டிய அசுப நேரங்கள்' : 'Inauspicious Timings to Avoid'}</span>
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-2.5 rounded-xl bg-white border border-rose-200">
                  <span className="text-[11px] font-bold text-rose-700 block">{isTa ? 'இராகு காலம்' : 'Rahu Kalam'}</span>
                  <span className="text-xs sm:text-sm font-black text-rose-950 block mt-0.5">
                    {shiftTimingRange(dayData.inauspicious_timings?.rahu_kalam, offset)}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-amber-200">
                  <span className="text-[11px] font-bold text-amber-700 block">{isTa ? 'எமகண்டம்' : 'Yamagandam'}</span>
                  <span className="text-xs sm:text-sm font-black text-amber-950 block mt-0.5">
                    {shiftTimingRange(dayData.inauspicious_timings?.yamagandam, offset)}
                  </span>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-purple-200">
                  <span className="text-[11px] font-bold text-purple-700 block">{isTa ? 'குளிகை' : 'Kuligai'}</span>
                  <span className="text-xs sm:text-sm font-black text-purple-950 block mt-0.5">
                    {shiftTimingRange(dayData.inauspicious_timings?.kuligai, offset)}
                  </span>
                </div>
              </div>
            </div>

            {/* Full 8-Slot Gowri Panchangam Table */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm sm:text-base font-black text-[#8B1515] flex items-center space-x-2">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>{isTa ? 'முழு பகல் கௌரி பஞ்சாங்கம் (8 பிரிவுகள்)' : 'Full Daytime Gowri Panchangam (8 Slots)'}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs">
                {gowriSlots.map((slot) => (
                  <div
                    key={slot.slotIndex}
                    className={`p-3 rounded-xl border space-y-1 ${
                      slot.isGood ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/60 border-rose-200'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-black text-[#1F1517]">
                        {shiftTimingRange(slot.timeRange.replace('–', '-'), offset)}
                      </span>
                      {slot.isGood ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                      ) : (
                        <Ban className="w-3.5 h-3.5 text-rose-700 shrink-0" />
                      )}
                    </div>
                    <span className={`font-black block ${slot.isGood ? 'text-emerald-900' : 'text-rose-900'}`}>
                      {isTa ? slot.nameTa : slot.nameEn}
                    </span>
                    <span className="text-[11px] text-[#5C5256] block leading-snug">
                      {isTa ? slot.meaningTa : slot.meaningEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Full 12-Hour Planetary Hora Breakdown */}
            <div className="space-y-3 pt-2">
              <h3 className="text-sm sm:text-base font-black text-[#8B1515] flex items-center space-x-2">
                <Star className="w-4 h-4 text-[#D4AF37]" />
                <span>{isTa ? 'இன்றைய பகல் நவகிரக ஹோரை அட்டவணை' : 'Full Daytime Planetary Hora Table'}</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 text-xs">
                {horaSlots.map((h) => (
                  <div
                    key={h.hourNumber}
                    className={`p-2.5 rounded-xl border ${
                      h.quality === 'auspicious'
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : h.quality === 'caution'
                          ? 'bg-rose-50/50 border-rose-200'
                          : 'bg-[#FFFDF8] border-[#EBDCCF]'
                    }`}
                  >
                    <div className="flex items-center justify-between font-black">
                      <span className="text-[#1F1517]">{shiftTimingRange(h.timeRange.replace('–', '-'), offset)}</span>
                      <span className="text-[#8B1515]">{isTa ? h.planetTa : h.planetEn}</span>
                    </div>
                    <span className="text-[11px] text-[#5C5256] block mt-0.5">
                      {isTa ? h.bestForTa : h.bestForEn}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Link to Full Day Panchangam */}
            <div className="flex justify-end pt-2">
              <Link
                href={`/${locale}/calendar/${dayData.date}`}
                className="inline-flex items-center space-x-1.5 px-5 py-2.5 rounded-xl bg-[#8B1515] text-white text-xs font-black hover:bg-[#700C0C] transition-all shadow-xs"
              >
                <span>{isTa ? 'இந்த நாளின் முழு பஞ்சாங்கம் பார்க்க' : 'View Complete Panchangam Card'}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ) : (
          <p className="text-xs text-rose-600 font-bold">
            {isTa ? 'தேர்ந்தெடுக்கப்பட்ட தேதிக்கு தகவல் இல்லை.' : 'Date not found.'}
          </p>
        )}
      </div>
    </div>
  );
};
