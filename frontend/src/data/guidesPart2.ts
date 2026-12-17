import { GuideArticle } from './guidesTypes';

export const GUIDES_PART_2: Record<string, GuideArticle> = {
  'gowri-panchangam-hora-guide': {
    slug: 'gowri-panchangam-hora-guide',
    titleTa: 'கௌரி பஞ்சாங்கம் & நவகிரக ஹோரை: சுப நேரம் பார்க்கும் எளிய வழி',
    titleEn: 'Gowri Panchangam & Planetary Hora: Practical Timing Guide',
    summaryTa:
      'சாதாரண நல்ல நேரத்திற்கும் கௌரி நல்ல நேரத்திற்கும் உள்ள வேறுபாடு, அமுதம்-தனம்-உத்தி-லாபம் ஆகிய 8 கௌரி வேளைகள் மற்றும் பகல் 12 மணி நேர நவகிரக ஹோரைகளைப் பயன்படுத்தும் முறை.',
    summaryEn:
      'How Gowri Panchangam divides the day into 8 auspicious and caution intervals, plus how to choose the best Planetary Hora (Guru, Sukra, Budha) for work and finance.',
    readTime: '7 min read',
    publishedDate: '2026-01-15',
    lastUpdated: '2026-12-17',
    sourcesTa: 'பாரம்பரிய கௌரி பஞ்சாங்கச் சக்கரம் மற்றும் சால்டியன் கிரக ஹோரை வரிசை முறை.',
    sourcesEn: 'Traditional Gowri Panchangam table and classical planetary Hora sequence.',
    relatedSlugs: ['rahu-kalam-yamagandam-nalla-neram', 'how-to-calculate-rahu-kalam-by-weekday'],
    table: {
      captionTa: 'நவகிரக ஹோரைகளின் பலன்கள் & செய்ய உகந்த செயல்கள்',
      captionEn: 'Planetary Horas — Best Activities & Precautions',
      headersTa: ['ஹோரை', 'சுபத் தன்மை', 'செய்ய உகந்த முக்கிய செயல்கள்'],
      headersEn: ['Planetary Hora', 'Quality', 'Ideal Activities'],
      rowsTa: [
        ['குரு ஹோரை', 'மிகச் சிறந்தது', 'பணம் முதலீடு, நகை வாங்குதல், கல்வி, சுப பேச்சுவார்த்தை'],
        ['சுக்கிர ஹோரை', 'மிகச் சிறந்தது', 'திருமண நிச்சயம், ஆடை-ஆபரணம், வாகனம், வீடு வாங்குதல்'],
        ['புதன் ஹோரை', 'நன்று', 'கணக்கு, வியாபார ஒப்பந்தம், படிப்பு, தகவல் தொடர்பு'],
        ['சந்திர ஹோரை', 'நன்று', 'பயணம், உணவு, குடும்ப சுப நிகழ்வு, விவசாயம்'],
        ['சூரிய ஹோரை', 'சமம்', 'அரசுப் பணிகள், அதிகாரிகளைச் சந்தித்தல் (சுப திருமணம் தவிர்க்க)'],
        ['செவ்வாய் ஹோரை', 'கவனம்', 'நிலம், கட்டுமானப் பணி, உடற்பயிற்சி (மென்மையான பேச்சு தவிர்க்க)'],
        ['சனி ஹோரை', 'கவனம்', 'பழைய பணிகளை முடித்தல், இரும்பு-இயந்திரம் (புதிய தொடக்கம் தவிர்க்க)'],
      ],
      rowsEn: [
        ['Jupiter (Guru)', 'Highly Auspicious', 'Investments, gold purchase, education, spiritual rites'],
        ['Venus (Sukra)', 'Highly Auspicious', 'Marriage talks, vehicles, jewelry, home decor'],
        ['Mercury (Budha)', 'Auspicious', 'Accounting, business agreements, study, communication'],
        ['Moon (Chandra)', 'Auspicious', 'Travel, hospitality, agriculture, family gatherings'],
        ['Sun (Surya)', 'Neutral', 'Government work, leadership meetings (avoid weddings)'],
        ['Mars (Chevvai)', 'Caution', 'Real estate, engineering (avoid delicate negotiations)'],
        ['Saturn (Sani)', 'Caution', 'Clearing backlogs, machinery (avoid new launches)'],
      ],
    },
    sections: [
      {
        headingTa: '1. கௌரி பஞ்சாங்கத்தின் 8 பிரிவுகள் (உத்தி, அமிர்தம், தனம், லாபம், சுகம்)',
        headingEn: '1. The 8 Gowri Intervals Explained',
        contentTa:
          'பகல் மற்றும் இரவு நேரத்தை தலா 1 மணி 30 நிமிடங்கள் கொண்ட 8 பகுதிகளாகப் பிரித்துப் பார்ப்பதே கௌரி பஞ்சாங்கம். இதில் "அமிர்தம், தனம், லாபம், சுகம், உத்தி" ஆகிய ஐந்தும் நற்பலன் தரும் வேளைகள். "ரோகம், விஷம், சோரம்" ஆகிய மூன்றும் அசுப வேளைகளாகத் தவிர்க்கப்படுகின்றன.\n' +
          'சாதாரண நல்ல நேரம் கிடைக்காத அவசர வேலைகளுக்கு, அன்றைய கௌரி நல்ல நேரத்தில் உள்ள லாபம் அல்லது தனம் வேளையைப் பயன்படுத்துவது தமிழ்நாட்டில் பரவலான நடைமுறையாகும்.',
        contentEn:
          'Gowri Panchangam splits daytime and nighttime into eight 90-minute blocks. Amirtham, Dhanam, Labham, Sugam, and Uthi are favorable, while Rogam, Visham, and Soram are avoided. When standard Nalla Neram has passed, Gowri Nalla Neram offers reliable backup windows.',
      },
      {
        headingTa: '2. ஹோரை கணிக்கும் எளிய விதி (சூரிய உதயம் முதல் 1 மணி நேரம்)',
        headingEn: '2. How Planetary Horas Rotate Each Day',
        contentTa:
          'ஒவ்வொரு நாளும் சூரிய உதயத்தில் தொடங்கும் முதல் 1 மணி நேர ஹோரை, அன்றைய கிழமையின் அதிபதிக்கு உரியதாகும் (எ.கா: வியாழக்கிழமை காலை 6:00–7:00 குரு ஹோரை; வெள்ளிக்கிழமை காலை 6:00–7:00 சுக்கிர ஹோரை). அதன் பிறகு சனி ➔ குரு ➔ செவ்வாய் ➔ சூரியன் ➔ சுக்கிரன் ➔ புதன் ➔ சந்திரன் என்ற வரிசையில் ஒவ்வொரு மணி நேரமும் மாறிக்கொண்டே இருக்கும். நமது தளத்தின் தினசரி காலண்டர் அட்டையில் பகல் 12 மணி நேர ஹோரைகளும் சூரிய உதயத்திற்கு ஏற்ப தானாகக் கணக்கிடப்பட்டுக் காட்டப்படுகின்றன.',
        contentEn:
          'The first hour after sunrise belongs to the weekday’s ruling planet (e.g., Thursday starts with Guru Hora). Subsequent hours follow the Chaldean sequence: Saturn → Jupiter → Mars → Sun → Venus → Mercury → Moon. Our daily sheet calculates all 12 daytime Horas automatically from sunrise.',
      },
    ],
    faqs: [
      {
        qTa: 'நல்ல நேரமும் கௌரி நல்ல நேரமும் முரண்பட்டால் எதைத் தேர்ந்தெடுப்பது?',
        aTa: 'பொதுவான குடும்ப சுப காரியங்களுக்கு முதலில் "நல்ல நேரம்" பார்ப்பதே வழக்கம். வியாபாரம், பணம் கொடுக்கல் வாங்கல் மற்றும் உடனடிப் பணிகளுக்குக் "கௌரி நல்ல நேரம்" மற்றும் "குரு/சுக்கிர ஹோரை" மிகவும் கைகொடுக்கும்.',
        qEn: 'Which should I prioritize: Nalla Neram or Gowri Nalla Neram?',
        aEn: 'Prioritize Nalla Neram for household ceremonies; Gowri Nalla Neram and Guru/Sukra Hora are excellent complements for business, finance, and urgent errands.',
      },
    ],
  },

  'chandrashtamam-tarabalam-guide': {
    slug: 'chandrashtamam-tarabalam-guide',
    titleTa: 'சந்திராஷ்டமம் & நட்சத்திர தாராபலம்: கணிப்பதும் கையாளும் முறையும்',
    titleEn: 'Chandrashtamam & Tarabalam Explained: How to Check Daily Star Compatibility',
    summaryTa:
      'சந்திராஷ்டமம் என்றால் என்ன? அது ஏன் இரண்டே கால் நாட்கள் நீடிக்கிறது? மேலும் 27 நட்சத்திரங்களுக்கும் 9 தாரைகளாகப் பிரித்துப் பார்க்கப்படும் "தாராபலம்" கணிக்கும் செய்முறை.',
    summaryEn:
      'Understand why Chandrashtamam occurs when the Moon transits the 8th sign from your birth Rasi, and learn the 9-fold Tarabalam star compatibility calculation.',
    readTime: '7 min read',
    publishedDate: '2026-01-18',
    lastUpdated: '2026-12-17',
    sourcesTa: 'பாரம்பரிய நவ தாரா சக்கரம் மற்றும் கோச்சார சந்திராஷ்டம விதி.',
    sourcesEn: 'Classical Nava Tara Chakra (9-star cycle) and Gochara Moon transit rules.',
    relatedSlugs: ['tithi-nakshatra-yogam-karanam', 'subha-muhurtham-wedding-rules'],
    table: {
      captionTa: '9 தாராபலன்களும் அவற்றின் பலன்களும்',
      captionEn: 'The 9 Tarabalam Categories and Meanings',
      headersTa: ['எண்', 'தாரையின் பெயர்', 'தன்மை', 'விளக்கம்'],
      headersEn: ['Count', 'Tara Name', 'Result', 'Practical Meaning'],
      rowsTa: [
        ['1', 'ஜென்ம தாரை', 'மத்திமம்', 'உடல் நலனில் கவனம்; புதிய பெரிய முயற்சி தவிர்க்கலாம்'],
        ['2', 'சம்பத் தாரை', 'மிகச் சிறந்தது', 'செல்வம், லாபம், புதிய தொழில் தொடங்க உகந்தது'],
        ['3', 'விபத் தாரை', 'தவிர்க்கவும்', 'தடைகள், பயண எச்சரிக்கை தேவை'],
        ['4', 'க்ஷேம தாரை', 'சிறந்தது', 'பாதுகாப்பு, மன அமைதி, குடும்ப நலம் தரும்'],
        ['5', 'பிரத்யக் தாரை', 'தவிர்க்கவும்', 'விவாதம், மனஸ்தாபம் தவிர்க்கவும்'],
        ['6', 'சாதக தாரை', 'மிகச் சிறந்தது', 'எடுத்த காரியம் வெற்றியடையும்'],
        ['7', 'வத தாரை', 'தவிர்க்கவும்', 'முக்கியப் பயணங்கள் மற்றும் ஒப்பந்தம் தவிர்க்கவும்'],
        ['8', 'மைத்ர தாரை', 'நன்று', 'நட்பு, ஒத்துழைப்பு, கூட்டாண்மைக்கு நன்று'],
        ['9', 'பரம மைத்ர தாரை', 'மிகச் சிறந்தது', 'உயர்ந்த வெற்றி, ஆன்மிக அருள் தரும்'],
      ],
      rowsEn: [
        ['1', 'Janma Tara', 'Mixed', 'Focus on self-care; pause risky launches'],
        ['2', 'Sampat Tara', 'Auspicious', 'Wealth, growth, and commercial starts'],
        ['3', 'Vipat Tara', 'Caution', 'Potential delays; travel carefully'],
        ['4', 'Kshema Tara', 'Auspicious', 'Well-being, comfort, family harmony'],
        ['5', 'Pratyak Tara', 'Caution', 'Avoid disputes and friction'],
        ['6', 'Sadhaka Tara', 'Auspicious', 'Strong accomplishment and task success'],
        ['7', 'Vadha Tara', 'Caution', 'Postpone critical contracts or journeys'],
        ['8', 'Mitra Tara', 'Auspicious', 'Teamwork, networking, partnerships'],
        ['9', 'Parama Mitra Tara', 'Auspicious', 'Peak harmony and blessings'],
      ],
    },
    sections: [
      {
        headingTa: '1. சந்திராஷ்டமம் என்றால் என்ன? ஏன் அன்று அமைதி காக்க வேண்டும்?',
        headingEn: '1. What is Chandrashtamam?',
        contentTa:
          'சந்திரன் + அஷ்டமம் = சந்திராஷ்டமம். உங்கள் ஜென்ம ராசிக்கு 8-வது ராசியில் சந்திரன் சஞ்சரிக்கும் சுமார் 2¼ நாட்களே சந்திராஷ்டமம் ஆகும். சந்திரன் மனோகாரகன் என்பதால், 8-ம் வீட்டில் செல்லும்போது மனதில் சிறு குழப்பம், அவசர முடிவு அல்லது எரிச்சல் ஏற்பட வாய்ப்புள்ளது. இது ஒரு எச்சரிக்கை அறிவிப்பு மட்டுமே தவிரப் பயப்பட வேண்டிய நாளல்ல. அன்று மௌனம் காப்பது, நிதானமாக வாகனம் ஓட்டுவது மற்றும் வழக்கமான இறை வழிபாடு செய்வது போதுமானது.',
        contentEn:
          'Chandrashtamam occurs for roughly 2.25 days each month when the Moon transits the 8th house from your birth Rasi. Since the Moon governs emotional steadiness, it serves as a gentle reminder to stay patient, drive carefully, and defer major financial commitments.',
      },
      {
        headingTa: '2. தாராபலம் கணக்கிடும் செய்முறை உதாரணம்',
        headingEn: '2. Worked Example: Calculating Tarabalam',
        contentTa:
          'உங்கள் ஜென்ம நட்சத்திரம் "அசுவினி" என்றும், அன்றைய நட்சத்திரம் "ரோகிணி" என்றும் வைத்துக்கொள்வோம். அசுவினி (1), பரணி (2), கிருத்திகை (3), ரோகிணி (4). எண்ணிக்கை = 4. இதை 9-ஆல் வகுத்தால் மீதி 4 (க்ஷேம தாரை). எனவே அன்றைய தினம் அசுவினி நட்சத்திரக்காரர்களுக்கு மிகச் சிறந்த சுப நாளாகும்! இதை நொடியில் சரிபார்க்க எங்கள் "தாராபலம் & சந்திராஷ்டமம் கணிப்பான்" கருவியைப் பயன்படுத்தலாம்.',
        contentEn:
          'Suppose your birth star is Ashwini and today’s star is Rohini. Counting Ashwini (1), Bharani (2), Krittika (3), Rohini (4) gives 4 — Kshema Tara (Auspicious)! Use our interactive Tarabalam Checker tool to calculate this automatically for any date.',
      },
    ],
    faqs: [
      {
        qTa: 'சந்திராஷ்டம நாளில் தாராபலம் நன்றாக இருந்தால் சுப காரியம் செய்யலாமா?',
        aTa: 'சந்திராஷ்டமம் மனநிலையைப் பாதிக்கும் என்பதால், முக்கியத் திருமணம், கிரகப்பிரவேசம் போன்றவற்றைத் தள்ளி வைப்பதே மரபு. ஆனால் அன்றாட அலுவலகப் பணிகளைத் தாராளமாகச் செய்யலாம்.',
        qEn: 'If Tarabalam is good during Chandrashtamam, can I hold a wedding?',
        aEn: 'Traditional elders still postpone major ceremonies during Chandrashtamam, though routine work and prayers continue smoothly.',
      },
    ],
  },

  'subha-muhurtham-wedding-rules': {
    slug: 'subha-muhurtham-wedding-rules',
    titleTa: 'சுப முகூர்த்த நாட்கள் எவ்வாறு தேர்ந்தெடுக்கப்படுகின்றன? 5 முக்கிய விதிகள்',
    titleEn: 'How Auspicious Muhurtham & Wedding Dates Are Selected: 5 Key Rules',
    summaryTa:
      'திருமண முகூர்த்த தேதிகளைப் பஞ்சாங்கத்தில் தீர்மானிக்கும் முக்கிய விதிகள்: வளர்பிறை, சுப நட்சத்திரங்கள், கரிநாள்-திதி தோஷம் நீக்குதல், குரு-சுக்கிர அஸ்தமனம் மற்றும் லக்ன சுத்தம்.',
    summaryEn:
      'Learn the 5 classical rules behind Subha Muhurtham selection: lunar phase, wedding-friendly Nakshatras, avoiding Kari Naal/Ashtami, planetary combustion, and Lagna strength.',
    readTime: '7 min read',
    publishedDate: '2026-01-20',
    lastUpdated: '2026-12-17',
    sourcesTa: 'தமிழ் திருமண முகூர்த்த விதிகள் மற்றும் நம்ம தமிழ் காலண்டர் 2026–2027 முகூர்த்தத் தொகுப்பு.',
    sourcesEn: 'Classical Tamil wedding Muhurtham principles and 2026–2027 verified calendar dates.',
    relatedSlugs: ['how-to-choose-subha-muhurtham-date', 'chandrashtamam-tarabalam-guide'],
    sections: [
      {
        headingTa: '1. வளர்பிறை vs தேய்பிறை முகூர்த்தங்கள்',
        headingEn: '1. Valarpirai vs Theypirai Muhurtham Days',
        contentTa:
          'திருமண முகூர்த்தங்களுக்கு வளர்பிறை திதிகள் (துவிதியை, திருதியை, பஞ்சமி, சப்தமி, தசமி, திரயோதசி) முதன்மை பெறுகின்றன. தேய்பிறையில் பஞ்சமி வரையிலான ஆரம்ப நாட்களில் சில சுப முகூர்த்தங்கள் அமைந்தாலும், குடும்ப வழக்கப்படி பலரும் வளர்பிறை முகூர்த்தங்களுக்கே முன்னுரிமை அளிப்பர்.',
        contentEn:
          'Waxing Moon phases (Dwitiya, Tritiya, Panchami, Saptami, Dasami, Trayodashi) are universally preferred for weddings, while early waning days are occasionally considered based on family tradition.',
      },
      {
        headingTa: '2. முகூர்த்தத்திற்கு உகந்த நட்சத்திரங்களும் விலக்கப்படும் நாட்களும்',
        headingEn: '2. Preferred Stars and Days Excluded from Muhurtham',
        contentTa:
          'ரோகிணி, மிருகசீரிடம், மகம், உத்திரம், அஸ்தம், சுவாதி, அனுஷம், மூலம், உத்திராடம், திருவோணம், ரேவதி ஆகிய 11 நட்சத்திரங்கள் திருமணத்திற்கு மிகவும் உகந்தவை. அதே நேரத்தில் கரிநாள், அஷ்டமி, நவமி, சதுர்த்தசி, அமாவாசை, மற்றும் குரு-சுக்கிரன் அஸ்தமன காலங்கள் பொதுவான சுப முகூர்த்தப் பட்டியலில் இருந்து விலக்கப்படுகின்றன.',
        contentEn:
          'Eleven stars (Rohini, Mrigashirsha, Magam, Uthiram, Hastham, Swathi, Anusham, Moolam, Uthiradam, Thiruvonam, Revathi) lead wedding lists, while Kari Naal, Ashtami, Navami, Chaturdashi, Amavasai, and Guru/Sukra combustion periods are excluded.',
      },
    ],
    faqs: [
      {
        qTa: 'காலண்டரில் உள்ள முகூர்த்த நாள் அனைவருக்கும் பொருந்துமா?',
        aTa: 'காலண்டர் முகூர்த்தம் என்பது உலகளாவிய பொதுவான சுப நாள். மணமக்களின் நட்சத்திரத்திற்கு அன்று சந்திராஷ்டமம் அல்லது வத தாரை இல்லாமல் இருக்கிறதா என்பதைத் தனிப்பட்ட ஜாதகத்தில் சரிபார்க்க வேண்டும்.',
        qEn: 'Does a calendar Muhurtham date automatically suit every couple?',
        aEn: 'No. Calendar Muhurtham lists show universally auspicious dates; your family purohit still verifies couple star compatibility (Porutham) and avoids personal Chandrashtamam.',
      },
    ],
  },

  'naal-vagai-mel-keezh-sama-nokku': {
    slug: 'naal-vagai-mel-keezh-sama-nokku',
    titleTa: 'மேல் நோக்கு நாள், கீழ் நோக்கு நாள், சம நோக்கு நாள்: எதற்கு எது சிறந்தது?',
    titleEn: 'Mel Nokku, Keezh Nokku & Sama Nokku Days: Complete 27-Star Guide',
    summaryTa:
      '27 நட்சத்திரங்களும் எவ்வாறு மேல் நோக்கு (9), கீழ் நோக்கு (9), சம நோக்கு (9) எனப் பிரிக்கப்பட்டுள்ளன? கட்டிடம், கிணறு வெட்டுதல், விதைப்பு, வாகனம் வாங்குவதற்கு எந்த நாள் சிறந்தது?',
    summaryEn:
      'How all 27 Nakshatras divide into Upward, Downward, and Balanced days, and how farmers, builders, and families use them.',
    readTime: '6 min read',
    publishedDate: '2026-01-22',
    lastUpdated: '2026-12-17',
    sourcesTa: 'பாரம்பரிய தமிழ் நட்சத்திர நாள் வகை மரபு.',
    sourcesEn: 'Traditional Tamil 27-Nakshatra directional classification.',
    relatedSlugs: ['tithi-nakshatra-yogam-karanam', 'vastu-naal-and-tamil-vastu-rules'],
    table: {
      captionTa: '27 நட்சத்திரங்களின் நாள் வகைப் பிரிவு',
      captionEn: '27 Nakshatras Grouped by Day Type (Naal Vagai)',
      headersTa: ['நாள் வகை', 'நட்சத்திரங்கள் (தலா 9)', 'சிறந்த செயல்கள்'],
      headersEn: ['Day Type', '9 Assigned Nakshatras', 'Best Suited Actions'],
      rowsTa: [
        ['மேல் நோக்கு நாள்', 'ரோகிணி, திருவாதிரை, பூசம், உத்திரம், உத்திராடம், திருவோணம், அவிட்டம், சதயம், உத்திரட்டாதி', 'வீடு கட்டுதல், மாடி ஏற்றுதல், மரம் நடுதல், பதவி உயர்வு, கோயில் கோபுரம்'],
        ['கீழ் நோக்கு நாள்', 'பரணி, கிருத்திகை, ஆயில்யம், மகம், பூரம், விசாகம், மூலம், பூராடம், பூரட்டாதி', 'கிணறு/ஆழ்துளைக் கிணறு வெட்டுதல், அஸ்திவாரம் தோண்டுதல், கிழங்கு விதைப்பு'],
        ['சம நோக்கு நாள்', 'அசுவினி, மிருகசீரிடம், புனர்பூசம், அஸ்தம், சித்திரை, சுவாதி, அனுஷம், கேட்டை, ரேவதி', 'பயணம், வாகனம் வாங்குதல், கடை திறப்பு, கல்வி, நிலம் சமன் செய்தல்'],
      ],
      rowsEn: [
        ['Mel Nokku (Upward)', 'Rohini, Thiruvathirai, Poosam, Uthiram, Uthiradam, Thiruvonam, Avittam, Sathayam, Uthirattathi', 'Building construction, roof laying, tree planting, promotions'],
        ['Keezh Nokku (Downward)', 'Bharani, Krittika, Ayilyam, Magam, Pooram, Visakam, Moolam, Pooradam, Poorattathi', 'Well/borewell digging, foundation excavation, root crops'],
        ['Sama Nokku (Balanced)', 'Ashwini, Mrigashirsha, Punarpoosam, Hastham, Chithirai, Swathi, Anusham, Kettai, Revathi', 'Travel, vehicle purchase, shop opening, leveling land, study'],
      ],
    },
    sections: [
      {
        headingTa: '1. இயற்கை ஆற்றலின் திசையைப் பயன்படுத்தும் தமிழர் அறிவியல்',
        headingEn: '1. Traditional Wisdom Behind Directional Days',
        contentTa:
          'தமிழர்களின் வேளாண்மை மற்றும் கட்டிடக் கலையில் "நாள் வகை" மிக முக்கியப் பங்கு வகிக்கிறது. மேல்நோக்கி வளர வேண்டிய நெல், தென்னை, கட்டிடச் சுவர்கள் போன்றவற்றுக்கு மேல் நோக்கு நாளையும்; பூமிக்கு அடியில் செல்ல வேண்டிய கிணறு, அடித்தளம், மஞ்சள்-கிழங்கு விதைப்பிற்குக் கீழ் நோக்கு நாளையும்; சமநிலையான பயணத்திற்கும் வணிகத்திற்கும் சம நோக்கு நாளையும் தேர்ந்தெடுப்பது வழக்கம்.',
        contentEn:
          'In Tamil agrarian and architectural heritage, upward-growing crops and walls align with Mel Nokku days, below-ground foundations and borewells align with Keezh Nokku days, and horizontal activities like travel or trade align with Sama Nokku days.',
      },
    ],
    faqs: [
      {
        qTa: 'நட்சத்திரம் மதியம் மாறினால் நாள் வகையும் மாறுமா?',
        aTa: 'ஆம், அன்றைய குறிப்பிட்ட நேரத்தில் எந்த நட்சத்திரம் நடப்பில் உள்ளதோ அதற்குரிய நாள் வகையே அந்த நேரத்திற்குப் பொருந்தும்.',
        qEn: 'Does the day type change when Nakshatra changes mid-day?',
        aEn: 'Yes, the directional day type follows the prevailing Nakshatra at the moment you begin the activity.',
      },
    ],
  },

  '60-tamil-years-prabhava-to-akshaya': {
    slug: '60-tamil-years-prabhava-to-akshaya',
    titleTa: '60 தமிழ் ஆண்டுகள் (பிரபவ முதல் அட்சய வரை): வியாழ வட்டமும் 2025–2028 ஆண்டுகளும்',
    titleEn: '60 Tamil Years (Prabhava to Akshaya): Cycle & 2025–2028 Reference',
    summaryTa:
      'பிரபவ முதல் அட்சய வரையிலான 60 தமிழ் ஆண்டுகளின் முழுப் பட்டியல், 2025–2026 விசுவாவசு, 2026–2027 பராபவ, 2027–2028 பிலவங்க ஆண்டுகளின் சரியான சித்திரை 1 எல்லைத் தேதிகள்.',
    summaryEn:
      'Complete 60-year Tamil Jovian cycle (Prabhava to Akshaya) with exact Chithirai 1 boundaries for Visuvavasu (2025–26), Parabhava (2026–27), and Plavanga (2027–28).',
    readTime: '8 min read',
    publishedDate: '2026-01-25',
    lastUpdated: '2026-12-17',
    sourcesTa: 'பாரம்பரிய தமிழ் 60 ஆண்டு வியாழ வட்டப் பட்டியல் மற்றும் சித்திரை 1 சூரியப் பிறப்பு விதி.',
    sourcesEn: 'Traditional 60-year Tamil Samvatsara list and Chithirai 1 solar New Year boundary.',
    relatedSlugs: ['tamil-months-vs-english-months', 'what-is-panchangam'],
    table: {
      captionTa: '2025 முதல் 2028 வரையிலான தமிழ் ஆண்டுகளின் சரியான கால அளவு',
      captionEn: 'Exact Tamil Year Spans (2025–2028)',
      headersTa: ['தமிழ் ஆண்டு (வரிசை எண்)', 'தொடங்கும் தேதி (சித்திரை 1)', 'முடியும் தேதி (பங்குனி கடைசி)'],
      headersEn: ['Tamil Year (#)', 'Starts On (Chithirai 1)', 'Ends On (Last Day of Panguni)'],
      rowsTa: [
        ['39. விசுவாவசு (Visuvavasu)', 'ஏப்ரல் 14, 2025', 'ஏப்ரல் 13, 2026'],
        ['40. பராபவ (Parabhava)', 'ஏப்ரல் 14, 2026', 'ஏப்ரல் 13, 2027'],
        ['41. பிலவங்க (Plavanga)', 'ஏப்ரல் 14, 2027', 'ஏப்ரல் 13, 2028'],
      ],
      rowsEn: [
        ['39. Visuvavasu', 'April 14, 2025', 'April 13, 2026'],
        ['40. Parabhava', 'April 14, 2026', 'April 13, 2027'],
        ['41. Plavanga', 'April 14, 2027', 'April 13, 2028'],
      ],
    },
    sections: [
      {
        headingTa: '1. ஏன் ஜனவரி 1-ல் தமிழ் ஆண்டு மாறுவதில்லை?',
        headingEn: '1. Why Tamil Years Change at Chithirai 1, Not January 1',
        contentTa:
          'ஆங்கில ஆண்டு ஜனவரி 1-ம் தேதி மாறும்; ஆனால் தமிழ் ஆண்டு எப்போதும் சூரியன் மேஷ ராசியில் நுழையும் **சித்திரை 1-ம் தேதி (ஏப்ரல் 14)** அன்றே மாறும். எனவே ஜனவரி மாதத்தில் வரும் பொங்கல் (தை 1), மாசி மகம், பங்குனி உத்திரம் ஆகியவை முந்தைய ஆண்டின் தொடர்ச்சியிலேயே அமையும். உதாரணமாக:\n' +
          '• 2026 ஜனவரி 15 பொங்கல் ➔ **விசுவாவசு** ஆண்டு (ஏப்ரல் 13, 2026 வரை).\n' +
          '• 2026 ஏப்ரல் 14 முதல் 2027 ஏப்ரல் 13 வரை (2027 பொங்கல் உட்பட) ➔ **பராபவ** ஆண்டு.\n' +
          '• 2027 ஏப்ரல் 14 முதல் ➔ **பிலவங்க** ஆண்டு.',
        contentEn:
          'Unlike Gregorian years starting on January 1, a Tamil year begins on Chithirai 1 (April 14). Hence Thai Pongal in January 2026 still falls inside Visuvavasu (until April 13, 2026), and Thai Pongal in January 2027 falls inside Parabhava (until April 13, 2027), before Plavanga begins on April 14, 2027.',
      },
      {
        headingTa: '2. பிரபவ முதல் அட்சய வரையிலான 60 தமிழ் ஆண்டுகளின் முழுப் பட்டியல்',
        headingEn: '2. Complete List of All 60 Tamil Years',
        contentTa:
          '1. பிரபவ, 2. விபவ, 3. சுக்கில, 4. பிரமோதூத, 5. பிரஜோத்பத்தி, 6. ஆங்கீரச, 7. ஸ்ரீமுக, 8. பவ, 9. யுவ, 10. தாது, ' +
          '11. ஈஸ்வர, 12. வெகுதான்ய, 13. பிரமாதி, 14. விக்கிரம, 15. விஷு, 16. சித்ரபானு, 17. சுபானு, 18. தாரண, 19. பார்த்திப, 20. விய, ' +
          '21. சர்வஜித், 22. சர்வதாரி, 23. விரோதி, 24. விகிருதி, 25. கர, 26. நந்தன, 27. விஜய, 28. ஜய, 29. மன்மத, 30. துன்முகி, ' +
          '31. ஹேவிளம்பி, 32. விளம்பி, 33. விகாரி, 34. சார்வரி, 35. பிலவ, 36. சுபகிருது, 37. சோபகிருது, 38. குரோதி, 39. விசுவாவசு, 40. பராபவ, ' +
          '41. பிலவங்க, 42. கீலக, 43. சௌமிய, 44. சாதாரண, 45. விரோதிகிருது, 46. பரிதாபி, 47. பிரமாதீச, 48. ஆனந்த, 49. ராக்ஷச, 50. நள, ' +
          '51. பிங்கள, 52. காளயுக்தி, 53. சித்தார்த்தி, 54. ரௌத்ரி, 55. துன்மதி, 56. துந்துபி, 57. ருத்ரோத்காரி, 58. ரக்தாக்ஷி, 59. குரோதன, 60. அட்சய.',
        contentEn:
          '1. Prabhava through 60. Akshaya form a continuous 60-year cycle corresponding to five 12-year revolutions of Jupiter (Brihaspati) around the Sun and Saturn’s dual 30-year cycle.',
      },
    ],
    faqs: [
      {
        qTa: 'பிலவ (35) மற்றும் பிலவங்க (41) இரண்டும் ஒன்றா?',
        aTa: 'இல்லை. 35-வது ஆண்டு "பிலவ" (2021–2022), 41-வது ஆண்டு "பிலவங்க" (2027–2028). இரண்டும் வெவ்வேறு ஆண்டுகள்.',
        qEn: 'Are Pilava (#35) and Plavanga (#41) the same year?',
        aEn: 'No. Pilava was the 35th year (2021–2022), whereas Plavanga is the 41st year (2027–2028).',
      },
    ],
  },
};
