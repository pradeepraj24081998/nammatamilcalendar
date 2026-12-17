import React from 'react';
import Link from 'next/link';
import { Locale } from '@/lib/types';
import { ShieldCheck, BookOpen, CheckCircle2, Clock, FileCheck, RefreshCw, ChevronRight, Mail } from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === 'en';
  return {
    title: isEn ? 'Editorial Policy & Data Verification' : 'ஆசிரியர் கொள்கை & தரவு சரிபார்ப்பு (Editorial Policy)',
    description: isEn
      ? 'Editorial standards, Panchangam data verification process, source attribution, correction policy, and review workflow at Namma Tamil Calendar.'
      : 'நம்ம தமிழ் காலண்டர் தளத்தின் ஆசிரியர் நெறிமுறைகள், பஞ்சாங்கத் தரவு சரிபார்ப்பு முறை, ஆதாரங்கள் மற்றும் திருத்தக் கொள்கை.',
    alternates: {
      canonical: `https://nammatamilcalendar.in/${locale}/editorial-policy`,
      languages: {
        ta: 'https://nammatamilcalendar.in/ta/editorial-policy',
        en: 'https://nammatamilcalendar.in/en/editorial-policy',
      },
    },
  };
}

export default async function EditorialPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const resolvedParams = await params;
  const locale: Locale = resolvedParams.locale === 'en' ? 'en' : 'ta';
  const isEn = locale === 'en';

  const breadcrumbJSONLD = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: isEn ? 'Home' : 'முகப்பு',
        item: `https://nammatamilcalendar.in/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: isEn ? 'Editorial Policy' : 'ஆசிரியர் கொள்கை',
        item: `https://nammatamilcalendar.in/${locale}/editorial-policy`,
      },
    ],
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJSONLD) }}
      />

      <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs font-bold text-[#5C5256]">
        <Link href={`/${locale}`} className="hover:text-[#8B1515] transition-colors">
          {isEn ? 'Home' : 'முகப்பு'}
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#5C5256]/60" />
        <span className="text-[#8B1515]">{isEn ? 'Editorial Policy' : 'ஆசிரியர் கொள்கை'}</span>
      </nav>

      <article className="space-y-8 bg-white border-2 border-[#EBDCCF] p-6 sm:p-10 rounded-3xl shadow-xs text-sm sm:text-base leading-relaxed text-[#1F1517]">
        {/* Header */}
        <div className="border-b-2 border-[#EBDCCF] pb-6 space-y-2">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FFF9F0] text-[#8B1515] border border-[#EBDCCF] text-xs font-bold mb-1">
            <FileCheck className="w-4 h-4 text-[#8B1515]" />
            <span>{isEn ? 'Accuracy, Transparency & Editorial Standards' : 'துல்லியம் & ஆசிரியர் நெறிமுறைகள்'}</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-[#8B1515]">
            {isEn ? 'Editorial Policy & Verification Standards' : 'ஆசிரியர் கொள்கை மற்றும் தரவு சரிபார்ப்பு முறைகள்'}
          </h1>
          <p className="text-xs sm:text-sm text-[#5C5256]">
            {isEn
              ? 'Last Updated: December 2026 | Applies to all calendar datasets, guides, and tools on nammatamilcalendar.in'
              : 'கடைசியாக புதுப்பிக்கப்பட்டது: டிசம்பர் 2026 | nammatamilcalendar.in தளத்தின் அனைத்து தகவல்களுக்கும் பொருந்தும்'}
          </p>
        </div>

        {/* 1. Core Commitment */}
        <section className="space-y-3">
          <div className="flex items-center space-x-2 text-[#8B1515]">
            <ShieldCheck className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-black">
              {isEn ? '1. Our Commitment to Authentic Tamil Content' : '1. உண்மையான மற்றும் தனித்துவமான தமிழ் உள்ளடக்கம்'}
            </h2>
          </div>
          <p>
            {isEn
              ? 'Namma Tamil Calendar is committed to publishing original, human-reviewed educational articles, festival guides, and daily calendar records. We do not copy or scrape content from third-party websites, nor do we auto-publish unverified automated text. Every cultural guide and Panchangam explanation is written specifically for Tamil and English readers to explain traditional concepts clearly.'
              : 'நம்ம தமிழ் காலண்டர் தளத்தில் வெளியிடப்படும் அனைத்து பண்டிகை வரலாறுகள், பஞ்சாங்க வழிகாட்டிகள் மற்றும் தினசரி குறிப்புகளும் எங்கள் ஆசிரியர் குழுவால் தனித்துவமாக எழுதி சரிபார்க்கப்பட்டவையாகும். பிற இணையதளங்களில் இருந்து தகவல்களை நகலெடுப்பதையோ, சரிபார்க்கப்படாத தானியங்கி கட்டுரைகளை வெளியிடுவதையோ நாங்கள் முற்றிலும் தவிர்க்கிறோம்.'}
          </p>
        </section>

        {/* 2. Data Sources & Calculation Methodology */}
        <section className="space-y-3">
          <div className="flex items-center space-x-2 text-[#8B1515]">
            <BookOpen className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-black">
              {isEn ? '2. Panchangam Data Sources & Calculation Basis' : '2. பஞ்சாங்கத் தரவு ஆதாரங்கள் & கணக்கீட்டு அடிப்படை'}
            </h2>
          </div>
          <p>
            {isEn
              ? 'Our daily calendar records (2026–2027) follow traditional Tamil Vakya Panchangam conventions, anchored to Indian Standard Time (Asia/Kolkata, UTC+05:30) and Chennai base coordinates (13.0827° N, 80.2707° E).'
              : 'எங்கள் 2026–2027 தினசரி காலண்டர் தரவுகள் பாரம்பரிய தமிழ் வாக்கிய பஞ்சாங்க மரபின்படி, இந்திய நேரப்படி (Asia/Kolkata, UTC+05:30) மற்றும் சென்னை புவியியல் மையத்தின் (13.0827° N, 80.2707° E) அடிப்படையில் தொகுக்கப்பட்டுள்ளன.'}
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-[#5C5256]">
            <li>
              <strong>{isEn ? 'Primary Elements Verified:' : 'சரிபார்க்கப்படும் முக்கிய அங்கங்கள்:'}</strong>{' '}
              {isEn
                ? 'Tamil month & date, Tamil Jovian year, Tithi, Nakshatra, Yogam, Chandrashtamam, Nalla Neram, Gowri Nalla Neram, Rahu Kalam, Yamagandam, Kuligai, and Subha Muhurtham indicators.'
                : 'தமிழ் மாதம், தேதி, தமிழ் ஆண்டு, திதி, நட்சத்திரம், யோகம், சந்திராஷ்டமம், நல்ல நேரம், கௌரி நல்ல நேரம், இராகு காலம், எமகண்டம், குளிகை மற்றும் சுப முகூர்த்த தினங்கள்.'}
            </li>
            <li>
              <strong>{isEn ? 'Local City Adjustments:' : 'நகரங்களுக்கு ஏற்ப நேர மாற்றம்:'}</strong>{' '}
              {isEn
                ? 'Because sunrise varies by longitude, our City Nalla Neram & Hora Finder applies standard sunrise offset adjustments for global Tamil cities rather than displaying Chennai timings unchanged.'
                : 'சூரிய உதயம் நகரத்திற்கு நகரம் மாறுபடும் என்பதால், எங்கள் "நல்ல நேரம் & ஹோரை தேடி" கருவி உலகத் தமிழ் நகரங்களின் சூரிய உதய வேறுபாட்டிற்கு ஏற்ப நேரங்களை சரிசெய்து காட்டுகிறது.'}
            </li>
            <li>
              <strong>{isEn ? 'Public Holidays:' : 'அரசு விடுமுறைகள்:'}</strong>{' '}
              {isEn
                ? 'Public and bank holiday flags reflect official Tamil Nadu state holiday schedules where verified in our dataset; users should confirm bank/office closures with official gazette notifications.'
                : 'அரசு விடுமுறை தினங்கள் தமிழ்நாடு அரசின் அதிகாரப்பூர்வ விடுமுறைப் பட்டியலின் அடிப்படையில் தரவுகளில் சரிபார்க்கப்பட்டு வழங்கப்படுகின்றன.'}
            </li>
          </ul>
        </section>

        {/* 3. Editorial Review Checklist */}
        <section className="p-5 sm:p-6 rounded-2xl bg-[#FFF9F0] border-2 border-[#D4AF37]/60 space-y-3">
          <div className="flex items-center space-x-2 text-[#8B1515]">
            <CheckCircle2 className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-black">
              {isEn ? '3. Pre-Publication Quality Checklist' : '3. வெளியீட்டிற்கு முந்தைய தரச் சரிபார்ப்புப் பட்டியல்'}
            </h2>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-[#1F1517]">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{isEn ? 'No fabricated festival dates, fake expert credentials, or guaranteed astrological claims.' : 'கற்பனையான பண்டிகைத் தேதிகளோ, போலியான ஜோதிட உறுதிமொழிகளோ இல்லை.'}</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{isEn ? 'Clear distinction between astronomical calendar facts and cultural/informational Rasi Palan guidance.' : 'வானியல் காலண்டர் தகவல்களுக்கும் பொதுவான ராசிபலன் வழிகாட்டுதலுக்கும் தெளிவான வேறுபாடு.'}</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>{isEn ? 'Bilingual consistency between Tamil and English explanations.' : 'தமிழ் மற்றும் ஆங்கில விளக்கங்கள் இரண்டிலும் ஒரே மாதிரியான துல்லியம்.'}</span>
            </li>
          </ul>
        </section>

        {/* 4. Corrections & Updates */}
        <section className="space-y-3 border-t-2 border-[#EBDCCF] pt-6">
          <div className="flex items-center space-x-2 text-[#8B1515]">
            <RefreshCw className="w-5 h-5" />
            <h2 className="text-lg sm:text-xl font-black">
              {isEn ? '4. Corrections & Update Policy' : '4. திருத்தங்கள் மற்றும் புதுப்பிப்புக் கொள்கை'}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#5C5256]">
            {isEn
              ? 'If a reader reports a discrepancy in a festival date, regional observance, or translation, our editorial desk reviews the report against verified Panchangam records within 24–48 hours and updates the page with a revised "Last Updated" timestamp.'
              : 'பண்டிகைத் தேதி, விரத நாள் அல்லது மொழிபெயர்ப்பில் ஏதேனும் பிழை இருப்பதாகப் பயனாளர்கள் சுட்டிக்காட்டினால், 24–48 மணி நேரத்திற்குள் எங்கள் ஆசிரியர் குழு அதனைச் சரிபார்த்துத் திருத்தம் செய்து புதுப்பிக்கும்.'}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-bold text-[#8B1515]">
            <Link
              href={`/${locale}/contact`}
              className="inline-flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-[#8B1515] text-white hover:bg-[#700C0C] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{isEn ? 'Report a Correction' : 'திருத்தம் தெரிவிக்க'}</span>
            </Link>
            <span className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-[#FFF9F0] border border-[#EBDCCF]">
              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{isEn ? 'Editorial Review SLA: 24–48 Hours' : 'பரிசீலனை நேரம்: 24–48 மணி நேரம்'}</span>
            </span>
          </div>
        </section>
      </article>
    </div>
  );
}
