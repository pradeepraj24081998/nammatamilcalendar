/**
 * Google Analytics 4 (GA4) Event Tracking Helper
 * Uses the existing gtag instance configured in app/layout.tsx.
 */

export function trackGA4Event(
  eventName: string,
  params?: Record<string, string | number | boolean>
): void {
  try {
    if (typeof window !== 'undefined') {
      const w = window as unknown as { gtag?: (...args: unknown[]) => void };
      if (typeof w.gtag === 'function') {
        w.gtag('event', eventName, params || {});
      }
    }
  } catch {
    // Non-blocking analytics failure
  }
}

export const SERVICE_WHATSAPP_MESSAGES: Record<string, { labelTa: string; labelEn: string; message: string }> = {
  'business-website': {
    labelTa: 'தொழில் நிறுவனங்களுக்கான இணையதளம்',
    labelEn: 'Business Website',
    message: 'வணக்கம், எனது தொழிலுக்கான தொழில்முறை இணையதளம் (Business Website) உருவாக்க வேண்டும். விவரம் அறிய விரும்புகிறேன்.',
  },
  'ecommerce-website': {
    labelTa: 'ஆன்லைன் விற்பனை இணையதளம்',
    labelEn: 'E-Commerce Website',
    message: 'வணக்கம், எங்கள் பொருட்களை விற்க ஆன்லைன் விற்பனை இணையதளம் (E-Commerce Website) உருவாக்க வேண்டும்.',
  },
  'web-application': {
    labelTa: 'வணிக மேலாண்மை & இணைய செயலி',
    labelEn: 'Web Application',
    message: 'வணக்கம், எங்கள் நிறுவனத்திற்கு இணைய செயலி / வணிக மேலாண்மை மென்பொருள் (Web Application) உருவாக்க வேண்டும்.',
  },
  'custom-software': {
    labelTa: 'தனிப்பயன் மென்பொருள் உருவாக்கம்',
    labelEn: 'Custom Software',
    message: 'வணக்கம், எங்கள் வணிகத் தேவைக்கேற்ப தனிப்பயன் மென்பொருள் (Custom Software) உருவாக்க ஆலோசனை வேண்டும்.',
  },
  'mobile-application': {
    labelTa: 'மொபைல் செயலிகள் உருவாக்கம்',
    labelEn: 'Mobile Application',
    message: 'வணக்கம், Android / iOS மொபைல் செயலி (Mobile App) உருவாக்க வேண்டும். விவரம் பகிரவும்.',
  },
  'admin-dashboard': {
    labelTa: 'நிர்வாகக் கட்டுப்பாட்டுத் தளம்',
    labelEn: 'Admin Dashboard',
    message: 'வணக்கம், எங்கள் நிறுவனத்திற்கு நிர்வாகக் கட்டுப்பாட்டுத் தளம் (Admin Dashboard) உருவாக்க வேண்டும்.',
  },
};

export function buildWhatsAppUrl(serviceKey?: string): string {
  const defaultMsg = 'வணக்கம், எனது தொழிலுக்கு இணையதளம் உருவாக்க வேண்டும்.';
  const text = serviceKey && SERVICE_WHATSAPP_MESSAGES[serviceKey]
    ? SERVICE_WHATSAPP_MESSAGES[serviceKey].message
    : defaultMsg;
  return `https://wa.me/918072409162?text=${encodeURIComponent(text)}`;
}
