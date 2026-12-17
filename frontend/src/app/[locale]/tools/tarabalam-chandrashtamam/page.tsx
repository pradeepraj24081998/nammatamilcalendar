import React from 'react';
import Link from 'next/link';
import { TarabalamChecker } from '@/components/tools/TarabalamChecker';
import { Locale } from '@/lib/types';
import { Sparkles, ChevronRight, HelpCircle, BookOpen } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Tarabalam & Chandrashtamam Checker (Nakshatra Compatibility)'
      : 'நட்சத்திர தாராபலம் & சந்திராஷ்டமம் கணிப்பான் (Tarabalam Checker)',
    description: isEn
      ? 'Free Tamil Nakshatra Tarabalam and Chandrashtamam calculator for 2026 & 2027. Check Janma, Sampat, Kshema, Sadhana, Parama Mitra star compatibility and upcoming Chandrashtamam dates.'
      : 'உங்கள் ஜென்ம நட்சத்திரத்திற்கு இன்றைய தாராபலம் சாதகமா? உங்கள் ராசிக்கு அடுத்த சந்திராஷ்டம நாட்கள் எப்போது? 2026–2027 துல்லிய கணிப்பு கருவி.',
    alternates: {
      canonical: `https://nammatamilcalendar.in/${locale}/tools/tarabalam-chandrashtamam`,
      languages: {
        ta: 'https://nammatamilcalendar.in/ta/tools/tarabalam-chandrashtamam',
        en: 'https://nammatamilcalendar.in/en/tools/tarabalam-chandrashtamam',
      },
    },
  };
}

export default async function TarabalamPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale: Locale = resolvedParams.locale === 'en' ? 'en' : 'ta';
  const isTa = locale === 'ta';

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs font-bold text-[#5C5256]">
        <Link href={`/${locale}`} className="hover:text-[#8B1515] transition-colors">
          {isTa ? 'முகப்பு' : 'Home'}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#5C5256]/60" />
        <Link href={`/${locale}/tools`} className="hover:text-[#8B1515] transition-colors">
          {isTa ? 'கருவிகள்' : 'Tools'}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#5C5256]/60" />
        <span className="text-[#8B1515]">
          {isTa ? 'தாராபலம் & சந்திராஷ்டமம்' : 'Tarabalam & Chandrashtamam'}
        </span>
      </nav>

      {/* Header Banner */}
      <div className="bg-gradient-to-r from-[#700C0C] via-[#8B1515] to-[#700C0C] text-white p-6 sm:p-10 rounded-3xl shadow-xl border-b-4 border-[#FFD700] space-y-3">
        <div className="flex items-center space-x-2 text-[#FFD700] text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>{isTa ? 'தனிப்பட்ட நட்சத்திரக் கணிப்பு' : 'Personalized Star Compatibility'}</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
          {isTa ? 'நட்சத்திர தாராபலம் & சந்திராஷ்டமம் கணிப்பான்' : 'Tarabalam & Chandrashtamam Checker'}
        </h1>
        <p className="text-xs sm:text-sm text-[#FFF9F0]/90 font-medium leading-relaxed max-w-2xl">
          {isTa
            ? 'உங்கள் பிறந்த நட்சத்திரம் மற்றும் ராசியைத் தேர்ந்தெடுத்து, குறிப்பிட்ட நாளில் தாராபலம் சாதகமா என்பதையும் உங்கள் ராசிக்குரிய அடுத்த சந்திராஷ்டம தேதிகளையும் உடனடியாக அறியுங்கள்.'
            : 'Select your Janma Nakshatra (birth star) and Moon sign (Rasi) to evaluate daily 9-fold Tarabalam compatibility and preview upcoming Chandrashtamam dates across 2026–2027.'}
        </p>
      </div>

      {/* Interactive Tool */}
      <TarabalamChecker locale={locale} />

      {/* Editorial Guide */}
      <div className="bg-white border-2 border-[#EBDCCF] p-6 sm:p-8 rounded-3xl shadow-xs space-y-6 text-sm sm:text-base leading-relaxed text-[#1F1517]">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-[#8B1515]">
            <BookOpen className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-black">
              {isTa ? 'தாராபலம் என்றால் என்ன? 9 தாரைகள் விளக்கம்' : 'What is Tarabalam? The 9 Star Cycles Explained'}
            </h2>
          </div>
            <p className="text-[#29262A] text-xs sm:text-sm leading-relaxed">
            {isTa
              ? 'உங்கள் ஜென்ம நட்சத்திரத்தில் இருந்து அன்றைய நட்சத்திரம் வரை எண்ணும்போது வரும் எண்ணை 9-ஆல் வகுக்கக் கிடைக்கும் மீதியே தாராபலம் ஆகும். இதில் 2 (சம்பத்), 4 (க்ஷேமம்), 6 (சாதகம்), 8 (மைத்ரம்), 9 (பரம மைத்ரம்) ஆகிய 5 தாரைகள் சுப பலன் தருபவை. 1 (ஜென்ம), 3 (விபத்), 5 (பிரத்யக்), 7 (வத) ஆகிய தாரைகளில் முக்கியப் புதிய முயற்சிகளைத் தவிர்த்து இறை வழிபாட்டுடன் செயல்படுவது சிறந்தது.'
              : 'Tarabalam measures daily cosmic resonance by counting from your birth Nakshatra to the prevailing Nakshatra of the day and dividing by nine. The 2nd (Sampat), 4th (Kshema), 6th (Sadhaka), 8th (Mitra), and 9th (Parama Mitra) Taras are considered highly propitious for launches, travel, and ceremonies.'}
          </p>
        </div>

        <div className="space-y-2 pt-3 border-t border-[#EBDCCF]">
          <h3 className="text-sm sm:text-base font-black text-[#8B1515]">
            {isTa ? 'செய்முறை உதாரணம் & கணிப்பு வரம்பு' : 'Worked Example & Practical Limits'}
          </h3>
          <p className="text-xs sm:text-sm text-[#5C5256] leading-relaxed">
            {isTa
              ? 'உதாரணமாக, உங்கள் பிறந்த நட்சத்திரம் "ரோகிணி" எனில், அன்றைய நட்சத்திரம் "அஸ்தம்" ஆக இருந்தால் எண்ணிக்கை 10 ➔ 9-ஆல் வகுக்க மீதி 1 (ஜென்ம தாரை). ஆனால் அன்றைய நட்சத்திரம் "சுவாதி" எனில் எண்ணிக்கை 12 ➔ மீதி 3 (விபத் தாரை). நட்சத்திரம் மதியம் மாறும்போது, நீங்கள் செயலைத் தொடங்கும் நேரத்தில் நடப்பில் உள்ள நட்சத்திரத்தை வைத்துச் சரிபார்ப்பதே சரியான முறை.'
              : 'For example, if your birth star is Rohini and today’s star is Swathi, the count is 12 (remainder 3 = Vipat Tara, caution). When a Nakshatra transitions mid-day, check the star prevailing at the exact hour of your planned activity.'}
          </p>
        </div>

        <div className="space-y-3 pt-3 border-t border-[#EBDCCF]">
          <div className="flex items-center space-x-2 text-[#8B1515]">
            <HelpCircle className="w-4 h-4" />
            <h3 className="text-sm sm:text-base font-black">
              {isTa ? 'அடிக்கடி கேட்கப்படும் கேள்விகள்' : 'Frequently Asked Questions'}
            </h3>
          </div>
          <div className="space-y-2">
            <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#EBDCCF] space-y-1 text-xs sm:text-sm">
              <span className="font-bold text-[#8B1515] block">
                {isTa
                  ? '1. தாராபலம் சாதகமாக இருந்தாலும் சந்திராஷ்டமம் இருந்தால் என்ன செய்வது?'
                  : '1. What if Tarabalam is favorable while Chandrashtamam is active?'}
              </span>
              <p className="text-[#5C5256]">
                {isTa
                  ? 'பொதுவாகச் சந்திராஷ்டம நாட்களில் புதிய பெரிய ஒப்பந்தங்கள், திருமணப் பேச்சு மற்றும் நீண்ட தூரப் பயணங்களைத் தவிர்ப்பதே பாதுகாப்பானது. வழக்கமான பணிகளை அமைதியாகத் தொடரலாம்.'
                  : 'Traditional Tamil Panchangam gives priority to avoiding Chandrashtamam for irreversible milestones like weddings or major contracts, while routine daily duties can proceed calmly.'}
              </p>
            </div>
            <div className="p-3.5 rounded-xl bg-[#FFFDF8] border border-[#EBDCCF] space-y-1 text-xs sm:text-sm">
              <span className="font-bold text-[#8B1515] block">
                {isTa
                  ? '2. பிறந்த நட்சத்திரம் தெரியாவிட்டால் எவ்வாறு பார்ப்பது?'
                  : '2. What if I do not know my birth Nakshatra?'}
              </span>
              <p className="text-[#5C5256]">
                {isTa
                  ? 'உங்கள் பிறந்த தேதி, நேரம் மற்றும் ஊரின் அடிப்படையில் உங்கள் ஜனன ஜாதகத்தில் சந்திரன் நின்ற நட்சத்திரத்தைப் பார்த்துத் தெரிந்துகொள்ளலாம்.'
                  : 'You can find your Janma Nakshatra from your birth chart (Jathagam) based on your birth date, time, and place.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
