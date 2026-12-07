'use client';

import React, { useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface AdContainerProps {
  slotName?: string;
  format?: 'banner' | 'in-feed' | 'rectangle';
  adSlotId?: string;
}

export const AdContainer: React.FC<AdContainerProps> = ({
  slotName = 'Sponsored Advertisement',
  adSlotId,
}) => {
  const rawId = process.env.NEXT_PUBLIC_ADSENSE_CLIENT || 'ca-pub-8437641228559704';
  const adsenseClientId = rawId.startsWith('ca-') ? rawId : `ca-${rawId}`;

  // Real slot ID from props or env (never render empty placeholder boxes when using Auto Ads)
  const effectiveSlotId = adSlotId || process.env.NEXT_PUBLIC_ADSENSE_BANNER_SLOT;

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' ||
      window.location.hostname === '127.0.0.1' ||
      window.location.hostname.endsWith('.local'));

  const hasValidSlot = Boolean(effectiveSlotId && effectiveSlotId !== '1234567890' && !isLocalhost);

  useEffect(() => {
    if (hasValidSlot) {
      try {
        ((window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle =
          (window as unknown as { adsbygoogle?: unknown[] }).adsbygoogle || []).push({});
      } catch {
        // AdSense safety catch
      }
    }
  }, [hasValidSlot]);

  // Do not render empty dashed "Ad Slot" placeholder boxes before approval or when Auto Ads are used.
  if (!hasValidSlot) {
    return null;
  }

  return (
    <aside
      aria-label={slotName}
      className="w-full my-6 rounded-2xl bg-[#FFFDF8] border border-[#EBDCCF] p-3 sm:p-4 shadow-xs flex flex-col items-center justify-center text-center overflow-hidden max-w-full"
    >
      <div className="flex items-center space-x-1.5 text-[10px] sm:text-xs font-bold text-[#8C6200] uppercase tracking-wider mb-2">
        <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
        <span>விளம்பரம் • Advertisement</span>
      </div>

      <div className="w-full flex items-center justify-center min-h-[90px] sm:min-h-[100px] overflow-hidden">
        <ins
          className="adsbygoogle"
          style={{ display: 'block', width: '100%', minHeight: '90px', textAlign: 'center' }}
          data-ad-client={adsenseClientId}
          data-ad-slot={effectiveSlotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </div>
    </aside>
  );
};
