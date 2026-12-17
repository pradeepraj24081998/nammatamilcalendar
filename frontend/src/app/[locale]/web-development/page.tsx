import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Locale } from '@/lib/types';
import { ServiceShowcaseCards } from '@/components/webdev/ServiceShowcaseCards';
import { PortfolioShowcase } from '@/components/webdev/PortfolioShowcase';
import { WebDevEnquiryForm } from '@/components/webdev/WebDevEnquiryForm';
import {
  CheckCircle2,
  Phone,
  MessageCircle,
  ChevronRight,
  Sparkles,
  ShieldCheck,
  Zap,
  Smartphone,
  Layers,
  HelpCircle,
  ArrowDown,
} from 'lucide-react';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const title = 'உங்கள் தொழிலுக்கு இணையதளம் தேவையா? | Website Development in Tamil Nadu';
  const description =
    'Website Development in Tamil Nadu: Business Website Development, E-Commerce, Web Application Development, Software Development & Mobile App Development in Tamil & English. Call 80724 09162.';

  return {
    title,
    description,
    alternates: {
      canonical: `https://nammatamilcalendar.in/${locale}/web-development`,
      languages: {
        ta: 'https://nammatamilcalendar.in/ta/web-development',
        en: 'https://nammatamilcalendar.in/en/web-development',
      },
    },
    openGraph: {
      title,
      description,
      url: `https://nammatamilcalendar.in/${locale}/web-development`,
      type: 'website',
      images: [
        {
          url: 'https://nammatamilcalendar.in/images/web-development-ad.png',
          width: 1200,
          height: 800,
          alt: 'Website Development in Tamil Nadu - Namma Tamil Calendar Tech Services',
        },
      ],
    },
  };
}

const BENEFITS = [
  {
    title: 'தரமான வடிவமைப்பு',
    desc: 'வாடிக்கையாளர்களை முதல் பார்வையிலேயே கவரும் நேர்த்தியான மற்றும் நம்பகமான பிராண்ட் தோற்றம்.',
    icon: ShieldCheck,
  },
  {
    title: 'நவீன தொழில்நுட்பம்',
    desc: 'அதிவேக சர்வர் செயல்பாடு, பாதுகாப்பான குறியீட்டு முறை மற்றும் நீண்டகாலப் பராமரிப்புத் தரம்.',
    icon: Zap,
  },
  {
    title: 'மொபைலுக்கு ஏற்ற வடிவமைப்பு',
    desc: 'மொபைல், டேப்லெட் மற்றும் கணினி என அனைத்துத் திரைகளிலும் துல்லியமாக இயங்கும் Responsive அமைப்பு.',
    icon: Smartphone,
  },
];

const TECHNOLOGIES = [
  { name: 'Python', role: 'Backend & Automation' },
  { name: 'Django', role: 'Secure Web APIs & Admin' },
  { name: 'React', role: 'Interactive UI Components' },
  { name: 'Next.js', role: 'Fast SEO Web Apps' },
  { name: 'JavaScript / TS', role: 'Modern Frontend Logic' },
  { name: 'PostgreSQL', role: 'Reliable Database' },
  { name: 'HTML5', role: 'Semantic Structure' },
  { name: 'CSS3 / Tailwind', role: 'Responsive Styling' },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'தேவைக் கலந்துரையாடல்',
    desc: 'உங்கள் வணிக இலக்குகள், வாடிக்கையாளர்கள் மற்றும் தேவையான வசதிகளை நேரடியாகப் பேசித் தெளிவுபடுத்துவோம்.',
  },
  {
    step: '02',
    title: 'வடிவமைப்பு & கட்டமைப்பு',
    desc: 'உங்கள் பிராண்டிற்கு ஏற்ற நவீன UI/UX வடிவமைப்பு மற்றும் தொழில்நுட்பக் கட்டமைப்பைத் தயார் செய்வோம்.',
  },
  {
    step: '03',
    title: 'உருவாக்கம் & சோதனை',
    desc: 'Python, Django, React, Next.js கொண்டு மென்பொருளை உருவாக்கி, மொபைல் மற்றும் டெஸ்க்டாப்பில் முழுமையாகச் சோதிப்போம்.',
  },
  {
    step: '04',
    title: 'வெளியீடு & தொடர் ஆதரவு',
    desc: 'தளத்தை இணையத்தில் வெற்றிகரமாக வெளியிட்டு, தொடர்ந்து பாதுகாப்பாகவும் வேகமாகவும் இயங்க உதவிடுவோம்.',
  },
];

const FAQS = [
  {
    q: 'ஒரு தொழில்முறை வணிக இணையதளம் உருவாக்க எவ்வளவு காலம் ஆகும்?',
    a: 'சாதாரண தொழில் நிறுவன இணையதளம் (Business Website) 7 முதல் 14 நாட்களுக்குள் தயாராகிவிடும். ஆன்லைன் விற்பனைத் தளம் அல்லது தனிப்பயன் மென்பொருளுக்குத் தேவையைப் பொறுத்து 3 முதல் 6 வாரங்கள் ஆகும்.',
  },
  {
    q: 'தமிழ் மற்றும் ஆங்கிலம் என இருமொழிகளிலும் இணையதளம் உருவாக்கித் தருவீர்களா?',
    a: 'ஆம். தமிழ்நாடு மற்றும் உலகத் தமிழர்களைச் சென்றடைய தூய தமிழ் மற்றும் ஆங்கிலம் என இருமொழி ஆதரவுடன் கூடிய இணையதளங்களைத் துல்லியமாக உருவாக்கித் தருகிறோம்.',
  },
  {
    q: 'இணையதளம் உருவாக்கிய பின் பராமரிப்பு மற்றும் மாற்றங்களுக்கு உதவி கிடைக்குமா?',
    a: 'நிச்சயமாக. இணையதளம் வெளியான பிறகும் பாதுகாப்புப் புதுப்பிப்புகள், புதிய தகவல்கள் சேர்த்தல் மற்றும் தொழில்நுட்ப உதவிகளுக்கு 80724 09162 எண்ணில் எப்போதும் எங்களைத் தொடர்பு கொள்ளலாம்.',
  },
  {
    q: 'இலவச ஆலோசனை பெறுவது எப்படி?',
    a: 'கீழே உள்ள படிவத்தை நிரப்பியோ, 80724 09162 எண்ணிற்கு அழைத்தோ அல்லது WhatsApp மூலம் செய்தி அனுப்பியோ உங்கள் தொழிலுக்கான இலவச ஆலோசனையைப் பெறலாம்.',
  },
];

const HERO_WHATSAPP_URL =
  'https://wa.me/918072409162?text=%E0%AE%B5%E0%AE%A3%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AE%AE%E0%AF%8D,%20%E0%AE%8E%E0%AE%A9%E0%AE%A4%E0%AF%81%20%E0%AE%A4%E0%AF%8A%E0%AE%B4%E0%AE%BF%E0%AE%B2%E0%AF%81%E0%AE%95%E0%AF%8D%E0%AE%95%E0%AF%81%20%E0%AE%87%E0%AE%A3%E0%AF%88%E0%AE%AF%E0%AE%A4%E0%AE%B3%E0%AE%AE%E0%AF%8D%20%E0%AE%89%E0%AE%B0%E0%AF%81%E0%AE%B5%E0%AE%BE%E0%AE%95%E0%AF%8D%E0%AE%95%20%E0%AE%B5%E0%AF%87%E0%AE%A3%E0%AF%8D%E0%AE%9F%E0%AF%81%E0%AE%AE%E0%AF%8D.';

export default async function WebDevelopmentPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const resolvedParams = await params;
  const resolvedSearch = await searchParams;
  const locale: Locale = resolvedParams.locale === 'en' ? 'en' : 'ta';
  const preselectedService = resolvedSearch.service;

  const faqSchemaJSONLD = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: f.a,
      },
    })),
  };

  const breadcrumbJSONLD = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'முகப்பு',
        item: `https://nammatamilcalendar.in/${locale}`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'இணையதளம் & மென்பொருள் சேவைகள்',
        item: `https://nammatamilcalendar.in/${locale}/web-development`,
      },
    ],
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchemaJSONLD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJSONLD) }}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="flex items-center space-x-1.5 text-xs font-bold text-[#5C5256]">
        <Link href={`/${locale}`} className="hover:text-[#1246A0] transition-colors">
          முகப்பு
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#5C5256]/60" />
        <span className="text-[#1246A0]">இணையதளம் &amp; மென்பொருள் சேவைகள்</span>
      </nav>

      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A2E6E] via-[#1246A0] to-[#0B63CE] text-white p-6 sm:p-10 lg:p-12 shadow-2xl border-b-4 border-[#38BDF8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-white/15 border border-white/25 text-xs font-extrabold text-[#BAE6FD]">
              <Sparkles className="w-4 h-4 text-[#FDE047]" />
              <span>Website Development in Tamil Nadu • Software &amp; Mobile Apps</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight text-white">
              உங்கள் தொழிலுக்கு இணையதளம் தேவையா?
            </h1>
            <p className="text-sm sm:text-lg font-bold text-[#E0F2FE] leading-relaxed">
              உங்கள் வணிகத்தை அடுத்த கட்டத்திற்கு எடுத்துச் செல்லுங்கள்! Business Website Development, E-Commerce, Web Application Development, Software Development &amp; Mobile App Development அனைத்தும் ஒரே இடத்தில்.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1">
              {BENEFITS.map((b) => (
                <span
                  key={b.title}
                  className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-white text-[#0A2E6E] text-xs font-extrabold shadow-xs"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A]" />
                  <span>{b.title}</span>
                </span>
              ))}
            </div>

            <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={HERO_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white font-black text-sm shadow-lg transition-all border border-white/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>இலவச ஆலோசனை பெறுங்கள்</span>
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-white text-[#0A2E6E] hover:bg-[#E0F2FE] font-black text-sm shadow-lg transition-all"
              >
                <span>எங்கள் சேவைகளைப் பாருங்கள்</span>
                <ArrowDown className="w-4 h-4" />
              </a>
            </div>

            <div className="pt-1 flex items-center space-x-2 text-xs font-bold text-[#BAE6FD]">
              <Phone className="w-4 h-4 text-[#FDE047]" />
              <span>நேரடித் தொடர்புக்கு:</span>
              <a href="tel:+918072409162" className="text-base font-black text-[#FDE047] hover:underline">
                80724 09162
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-white p-2 shadow-2xl border-2 border-white/40">
              <Image
                src="/images/web-development-ad.png"
                alt="உங்கள் தொழிலுக்கு இணையதளம் தேவையா? - தமிழ் இணையதளம், ஆன்லைன் விற்பனை மற்றும் மொபைல் செயலி சேவைகள்"
                width={1200}
                height={800}
                sizes="(max-width: 1024px) 100vw, 480px"
                quality={85}
                priority
                className="w-full h-auto rounded-xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Services */}
      <section id="services" className="space-y-6 scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0A2E6E]">
            எங்கள் முக்கிய டிஜிட்டல் சேவைகள் (Our Services)
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5256]">
            சிறு வணிகங்கள் முதல் பெரிய நிறுவனங்கள் வரை அனைவருக்கும் ஏற்ற நம்பகமான மென்பொருள் மற்றும் இணையதளத் தீர்வுகள்.
          </p>
        </div>
        <ServiceShowcaseCards />
      </section>

      {/* 3. Why Choose Our Development Services */}
      <section className="p-6 sm:p-10 rounded-3xl bg-[#F0F7FF] border-2 border-[#BFDBFE] space-y-6">
        <h2 className="text-xl sm:text-2xl font-black text-[#0A2E6E] text-center">
          எங்கள் சேவைகளைத் தேர்ந்தெடுப்பதன் சிறப்பம்சங்கள்
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {BENEFITS.map((b) => {
            const Icon = b.icon;
            return (
              <div key={b.title} className="p-5 rounded-2xl bg-white border border-[#DBEAFE] shadow-xs space-y-2">
                <Icon className="w-7 h-7 text-[#1246A0]" />
                <h3 className="text-base font-black text-[#0A2E6E]">{b.title}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{b.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Technologies We Use */}
      <section className="space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <div className="inline-flex items-center space-x-1.5 text-[#1246A0] text-xs font-extrabold uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Modern Tech Stack</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#0A2E6E]">
            நாங்கள் பயன்படுத்தும் நவீன தொழில்நுட்பங்கள்
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5256]">
            Python, Django, React, Next.js, JavaScript, PostgreSQL, HTML, CSS உள்ளிட்ட உலகத் தரத்திலான தொழில்நுட்பங்களைப் பயன்படுத்துகிறோம்.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {TECHNOLOGIES.map((t) => (
            <div
              key={t.name}
              className="p-4 rounded-2xl bg-white border-2 border-[#DBEAFE] hover:border-[#1246A0] transition-colors text-center space-y-1 shadow-2xs"
            >
              <span className="text-sm sm:text-base font-black text-[#0A2E6E] block">{t.name}</span>
              <span className="text-[11px] font-semibold text-[#64748B] block">{t.role}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Live Project Portfolio */}
      <section className="space-y-5">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0A2E6E]">
            எங்கள் நேரடித் திட்டம் (Live Project Portfolio)
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5256]">
            உண்மையான பயனாளர்களுக்காக உருவாக்கப்பட்டு வெற்றிகரமாக இயங்கி வரும் நேரடி இணையதளம்.
          </p>
        </div>
        <PortfolioShowcase locale={locale} />
      </section>

      {/* 6. How We Work */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0A2E6E]">
            நாங்கள் பணிபுரியும் விதம் (How We Work)
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {WORKFLOW_STEPS.map((w) => (
            <div
              key={w.step}
              className="p-5 rounded-2xl bg-white border-2 border-[#DBEAFE] space-y-2 shadow-2xs"
            >
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-[#1246A0] text-white font-black text-sm">
                {w.step}
              </span>
              <h3 className="text-base font-black text-[#0A2E6E]">{w.title}</h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section className="bg-white border-2 border-[#DBEAFE] rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center space-x-2 text-[#0A2E6E]">
          <HelpCircle className="w-5 h-5 text-[#1246A0]" />
          <h2 className="text-xl sm:text-2xl font-black">
            அடிக்கடி கேட்கப்படும் கேள்விகள் (FAQs)
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {FAQS.map((f) => (
            <div key={f.q} className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#DBEAFE] space-y-1.5">
              <h3 className="text-sm font-black text-[#0A2E6E]">{f.q}</h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Contact / Lead Generation Enquiry Section */}
      <section id="enquiry" className="scroll-mt-24 space-y-4">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h2 className="text-2xl sm:text-3xl font-black text-[#0A2E6E]">
            இன்றே உங்கள் திட்டத்தைத் தொடங்குங்கள்
          </h2>
          <p className="text-xs sm:text-sm text-[#5C5256]">
            கீழே உள்ள படிவம் மூலம் உங்கள் தேவையை அனுப்புங்கள் அல்லது <strong className="text-[#1246A0]">80724 09162</strong> எண்ணில் நேரடியாகப் பேசுங்கள்.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <WebDevEnquiryForm initialService={preselectedService} />
        </div>
      </section>
    </div>
  );
}
