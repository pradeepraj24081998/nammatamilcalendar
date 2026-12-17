import { GuideArticle } from './guidesTypes';

export const GUIDES_PART_1: Record<string, GuideArticle> = {
  'what-is-panchangam': {
    slug: 'what-is-panchangam',
    titleTa: 'பஞ்சாங்கம் என்றால் என்ன? அதை எவ்வாறு படிக்க வேண்டும்?',
    titleEn: 'What is a Panchangam and How to Read It Accurately?',
    summaryTa:
      'பஞ்சாங்கம் என்ற சொல்லின் பொருள், அதன் ஐந்து முக்கிய அங்கங்கள், வாக்கிய-திருக்கணித முறைகள், உண்மையான தேதியுடன் கூடிய செய்முறை உதாரணம் மற்றும் அன்றாட வாழ்க்கையில் நல்ல நேரம் பார்க்கும் எளிய வழிகாட்டி.',
    summaryEn:
      'A complete, practical guide to understanding the five limbs of the Tamil Panchangam, Vakya vs Drik methods, and a step-by-step worked example using a real 2026 calendar date.',
    readTime: '8 min read',
    publishedDate: '2026-01-01',
    lastUpdated: '2026-12-17',
    sourcesTa:
      'பாரம்பரிய தமிழ் வாக்கிய பஞ்சாங்க மரபு, சூரிய சித்தாந்த அடிப்படைக் கருத்துகள் மற்றும் நம்ம தமிழ் காலண்டர் 2026–2027 சென்னை (IST) தரவுத் தொகுப்பு.',
    sourcesEn:
      'Traditional Tamil Vakya Panchangam conventions, Surya Siddhanta foundational concepts, and Namma Tamil Calendar 2026–2027 Chennai (IST) dataset.',
    relatedSlugs: [
      'tithi-nakshatra-yogam-karanam',
      'rahu-kalam-yamagandam-nalla-neram',
      'vakkiya-vs-thirukanitha-panchangam',
    ],
    table: {
      captionTa: 'பஞ்சாங்கத்தின் ஐந்து அங்கங்கள் — சுருக்க அட்டவணை',
      captionEn: 'The Five Limbs of Panchangam — Quick Reference',
      headersTa: ['அங்கம்', 'வானியல் அடிப்படை', 'எண்ணிக்கை', 'அன்றாடப் பயன்பாடு'],
      headersEn: ['Limb (Anga)', 'Astronomical Basis', 'Count', 'Daily Practical Use'],
      rowsTa: [
        ['1. வாரம் (கிழமை)', 'சூரிய உதயம் முதல் அடுத்த சூரிய உதயம் வரை', '7 கிழமைகள்', 'ராகு காலம், எமகண்டம், ஹோரை கணிப்பு'],
        ['2. திதி', 'சூரியன்–சந்திரன் இடையிலான 12° கோண தூரம்', '30 திதிகள் (15+15)', 'விரத நாட்கள், சுபகாரியம், பித்ரு வழிபாடு'],
        ['3. நட்சத்திரம்', 'சந்திரன் கடக்கும் 13°20\' விண்மீன் பாதை', '27 நட்சத்திரங்கள்', 'தாராபலம், மேல்/கீழ் நோக்கு, முகூர்த்தம்'],
        ['4. யோகம்', 'சூரியன் + சந்திரன் பாகை கூட்டுத்தொகை', '27 நித்திய யோகங்கள்', 'சித்த, அமிர்த, மரண யோக சுபத்தன்மை'],
        ['5. கரணம்', 'ஒரு திதியின் சரிபாதி (6° கோண தூரம்)', '11 கரணங்கள்', 'பயணம், விவசாயம், ஒப்பந்தத் தொடக்கம்'],
      ],
      rowsEn: [
        ['1. Vara (Weekday)', 'Sunrise to next sunrise solar cycle', '7 days', 'Determines Rahu Kalam, Yamagandam, Hora'],
        ['2. Tithi (Lunar Day)', '12° angular separation of Moon from Sun', '30 tithis (15+15)', 'Fasting days, vows, ceremonies'],
        ['3. Nakshatra (Star)', '13°20\' lunar mansion along zodiac', '27 stars', 'Tarabalam, day-type, Muhurtham suitability'],
        ['4. Yogam', 'Combined solar + lunar longitude', '27 Nithya Yogas', 'Siddha, Amrita, Marana daily favorability'],
        ['5. Karanam', 'Half of a Tithi (6° angular arc)', '11 Karanas', 'Tactical timing for errands and travel'],
      ],
    },
    sections: [
      {
        headingTa: '1. பஞ்சாங்கம் சொல்லின் பொருளும் வானியல் அடிப்படையும்',
        headingEn: '1. Meaning and Astronomical Foundation of Panchangam',
        contentTa:
          'பஞ்சாங்கம் என்பது "பஞ்ச" (ஐந்து) மற்றும் "அங்கம்" (உறுப்புகள்) என்ற இரண்டு சொற்களின் இணைப்பாகும். மனித வாழ்வில் எந்தவொரு நற்செயலையும் தொடங்குவதற்கு முன், அன்றைய நாளின் வானியல் சூழலும் இயற்கையின் ஆற்றலும் எவ்வாறு அமைந்துள்ளன என்பதைக் காட்டும் காலக் கண்ணாடியே பஞ்சாங்கம் ஆகும்.\n' +
          'பஞ்சாங்கம் என்பது வெறும் ஜோதிடக் குறிப்பு மட்டுமல்ல; அது சூரியன், சந்திரன் மற்றும் விண்மீன் கூட்டங்களின் நகர்வைக் கணக்கிடும் பாரம்பரிய வானியல் அட்டவணையாகும். சூரியனின் இயக்கத்தை வைத்து தமிழ் மாதங்களும் கிழமைகளும் கணிக்கப்படுகின்றன; சந்திரனின் இயக்கத்தை வைத்து திதி, நட்சத்திரம் மற்றும் பிறை நிலைகள் நிர்ணயிக்கப்படுகின்றன. பழங்காலத்தில் விவசாயிகள் விதைப்புக்கும் அறுவடைக்கும், வணிகர்கள் கடல் பயணத்திற்கும், குடும்பத்தினர் திருமண சுபகாரியங்களுக்கும் பஞ்சாங்கத்தையே முதன்மை வழிகாட்டியாகப் பயன்படுத்தினர்.',
        contentEn:
          'Panchangam combines "Pancha" (five) and "Anga" (limbs). Far from being just a religious booklet, it is a traditional lunisolar astronomical almanac tracking the Sun, Moon, and fixed stars. Solar motion governs Tamil months and weekdays, while lunar motion defines Tithi, Nakshatra, and lunar phase. Historically, farmers used it for sowing and harvesting, merchants for trade journeys, and families for auspicious ceremonies.',
      },
      {
        headingTa: '2. ஐந்து அங்கங்கள் ஒவ்வொன்றும் எதைக் குறிக்கின்றன?',
        headingEn: '2. Understanding Each of the Five Limbs in Detail',
        contentTa:
          '• வாரம் (கிழமை): ஞாயிறு முதல் சனி வரையிலான ஏழு நாட்கள். ஒவ்வொரு கிழமைக்கும் ஒரு கிரக அதிபதி உண்டு (ஞாயிறு – சூரியன், திங்கள் – சந்திரன், செவ்வாய் – செவ்வாய், புதன் – புதன், வியாழன் – குரு, வெள்ளி – சுக்கிரன், சனி – சனி). கிழமையை வைத்தே ராகு காலம், எமகண்டம், குளிகை மற்றும் சூலம் ஆகியவை கணிக்கப்படுகின்றன.\n' +
          '• திதி: அமாவாசை முதல் பௌர்ணமி வரை உள்ள 15 வளர்பிறை திதிகளும், பௌர்ணமி முதல் அமாவாசை வரை உள்ள 15 தேய்பிறை திதிகளும் சேர்த்து மொத்தம் 30 திதிகள் உள்ளன. இதில் அஷ்டமி, நவமி ஆகிய திதிகளில் சுப காரியங்கள் தொடங்குவதைத் தவிர்த்து, ஆன்மிக வழிபாட்டில் ஈடுபடுவது மரபு. ஏகாதசி, பிரதோஷம் (திரயோதசி), சதுர்த்தி போன்றவை விரதங்களுக்கு உகந்தவை.\n' +
          '• நட்சத்திரம்: சந்திரன் 360 பாகை வான மண்டலத்தைச் சுற்றி வரும்போது கடக்கும் 27 நட்சத்திர மண்டலங்கள் (அசுவினி முதல் ரேவதி வரை). ஒரு நட்சத்திரம் சராசரியாக 24 மணி நேரம் வரை நீடிக்கும். அன்றைய நட்சத்திரம் உங்கள் ஜென்ம நட்சத்திரத்திற்குப் பொருந்துகிறதா என்பதை "தாராபலம்" மூலம் பார்க்கலாம்.\n' +
          '• யோகம்: சூரியன் மற்றும் சந்திரனின் பாகைகள் இணையும்போது உருவாகும் 27 நித்திய யோகங்கள். தமிழ் தினசரி நாட்காட்டிகளில் பயன்பாட்டு எளிமைக்காக, கிழமையும் நட்சத்திரமும் சேரும் விதத்தைப் பொறுத்து "சித்த யோகம்" (நன்று), "அமிர்த யோகம்" (மிக நன்று), "மரண யோகம்" (கவனம் தேவை) எனக் குறிக்கப்படுகின்றன.\n' +
          '• கரணம்: ஒரு திதியின் சரிபாதி அளவு கரணம் எனப்படும். மொத்தம் 11 கரணங்களில் பவம், பாலவம், கௌலவம் முதலிய 7 சர கரணங்களும், சகுனி, சதுஷ்பாதம் முதலிய 4 ஸ்திர கரணங்களும் உள்ளன. விஷ்டி (பத்திரை) கரணம் தவிர மற்ற கரணங்கள் அன்றாடச் செயல்களுக்கு உகந்தவை.',
        contentEn:
          '• Vara (Weekday): Seven days from Sunday to Saturday, each ruled by a planet, forming the base for Rahu Kalam, Yamagandam, Kuligai, and Soolam.\n' +
          '• Tithi: 30 lunar phases (15 Shukla Paksha + 15 Krishna Paksha). Ashtami and Navami are usually reserved for worship rather than new ventures, whereas Ekadashi, Pradosham (Trayodashi), and Chaturthi mark major fasting days.\n' +
          '• Nakshatra: 27 lunar constellations from Ashwini to Revati. Comparing the day’s star with your birth star yields Tarabalam.\n' +
          '• Yogam: Combined solar-lunar alignment, summarized in Tamil daily sheets as Siddha (favorable), Amrita (highly auspicious), and Marana (exercise caution).\n' +
          '• Karanam: Half-tithi intervals (11 total) used for fine-tuning action windows.',
      },
      {
        headingTa: '3. செய்முறை உதாரணம்: ஒரு உண்மையான நாளின் பஞ்சாங்கத்தை எப்படிப் படிப்பது?',
        headingEn: '3. Worked Example: Reading a Real 2026 Calendar Sheet Step by Step',
        contentTa:
          'நமது தளத்தில் உள்ள 2026 நவம்பர் 11 (புதன்கிழமை) நாளின் உண்மையான தரவை எடுத்துக்கொண்டு பஞ்சாங்கத்தைப் படிக்கும் முறையைப் பார்ப்போம்:\n' +
          '1. தமிழ் தேதி & ஆண்டு: ஐப்பசி மாதம் 25-ம் நாள், பராபவ ஆண்டு, வளர்பிறை (சந்திரனின் ஒளி வளரும் பட்சம்).\n' +
          '2. திதி மாற்றம்: "இன்று பிற்பகல் 03:43 வரை துவிதியை பின்பு திரிதியை" என்று குறிப்பிடப்பட்டுள்ளது. இதன் பொருள்: பிற்பகல் 3:43 மணி வரை துவிதியை திதி இருக்கும்; அதன் பிறகு திரிதியை தொடங்கும். இரண்டுமே வளர்பிறையில் சுப காரியங்களுக்கு உகந்த திதிகள்.\n' +
          '3. நட்சத்திர மாற்றம்: "இன்று பிற்பகல் 12:09 வரை அனுஷம் பின்பு கேட்டை". காலை 12:09 மணி வரை அனுஷம் நட்சத்திரமும், மதியம் 12:09-க்கு மேல் கேட்டை நட்சத்திரமும் உள்ளது.\n' +
          '4. யோகம் & சந்திராஷ்டமம்: சித்த யோகம் (செயல் வெற்றிக்கு உகந்தது). சந்திராஷ்டமம்: "அஸ்வினி, பரணி" — எனவே மேஷ ராசியில் உள்ள அஸ்வினி, பரணி நட்சத்திரக்காரர்கள் அன்று புதிய பெரிய முதலீடுகள் அல்லது வாக்குவாதங்களைத் தவிர்ப்பது நலம்.\n' +
          '5. சுப & அசுப நேரங்கள்: காலை நல்ல நேரம் 09:15 – 10:15; மாலை நல்ல நேரம் 04:45 – 05:45. புதன்கிழமை என்பதால் இராகு காலம் 12:00 PM – 01:30 PM, எமகண்டம் 07:30 AM – 09:00 AM. எனவே முக்கியப் பேச்சுவார்த்தைகளை காலை 9:15–10:15 அல்லது மாலை 4:45–5:45 மணிக்குள் வைத்துக்கொள்ளலாம்.',
        contentEn:
          'Let us walk through a real record from our 2026 dataset — Wednesday, November 11, 2026:\n' +
          '1. Tamil Date & Year: Aippasi 25, Parabhava year, Valarpirai (waxing Moon).\n' +
          '2. Tithi Transition: Dwitiya until 03:43 PM, followed by Tritiya. Both are favorable waxing lunar phases.\n' +
          '3. Nakshatra Transition: Anusham until 12:09 PM, then Kettai. Notice how transitions occur mid-day.\n' +
          '4. Yogam & Chandrashtamam: Siddha Yogam (supportive). Chandrashtamam applies to Ashwini and Bharani stars, advising caution for those natives.\n' +
          '5. Timings: Morning Nalla Neram is 09:15–10:15 and evening is 04:45–05:45, avoiding Wednesday Rahu Kalam (12:00 PM–01:30 PM) and Yamagandam (07:30 AM–09:00 AM).',
      },
      {
        headingTa: '4. பஞ்சாங்கம் பார்க்கும்போது கவனிக்க வேண்டிய முக்கிய வரம்புகள்',
        headingEn: '4. Important Practical Limits When Reading Any Panchangam',
        contentTa:
          '• புவியியல் இருப்பிடம்: சூரிய உதயம் நகரத்திற்கு நகரம் மாறுபடும். சென்னையில் காலை 6:12-க்கு சூரியன் உதித்தால், கோயம்புத்தூர் அல்லது சிங்கப்பூரில் நேரம் மாறுபடும். எனவே உங்கள் நகரத்திற்கு ஏற்ப நேரத்தைச் சரிசெய்து கொள்ள எங்கள் "நகர வாரியான நல்ல நேரம் தேடி" கருவியைப் பயன்படுத்துங்கள்.\n' +
          '• தனிநபர் ஜாதகம்: பொதுப் பஞ்சாங்கம் ஒரு நாளின் பொதுவான சூழலை மட்டுமே காட்டும். திருமணம், கிரகப்பிரவேசம் போன்ற வாழ்நாள் சுபகாரியங்களுக்குத் தம்பதியரின் ஜாதக தசா-புக்தி மற்றும் லக்னப் பொருத்தத்தைத் தகுந்த ஆச்சாரியரிடம் சரிபார்ப்பதே சரியான முறை.',
        contentEn:
          '• Location Dependency: Sunrise varies by longitude. Always adjust Chennai-based IST timings for your local city using our City Nalla Neram Finder.\n' +
          '• Personal Horoscope: A general Panchangam reflects collective daily rhythms; irreversible life events like weddings should be verified against personal birth charts with a traditional priest.',
      },
    ],
    faqs: [
      {
        qTa: 'பஞ்சாங்கத்தில் ஒரு திதி அல்லது நட்சத்திரம் பாதியில் மாறினால் எதை எடுத்துக்கொள்ள வேண்டும்?',
        aTa: 'சூரிய உதயத்தின்போது எந்த திதி அல்லது நட்சத்திரம் உள்ளதோ அது "உதயாதி" எனப்படும். ஆனால் நீங்கள் ஒரு சுப காரியத்தை மதியம் அல்லது மாலையில் தொடங்கினால், அந்தக் குறிப்பிட்ட நேரத்தில் நடப்பில் இருக்கும் திதி-நட்சத்திரத்தையே கணக்கில் கொள்ள வேண்டும்.',
        qEn: 'If Tithi or Nakshatra changes mid-day, which one applies?',
        aEn: 'The star/tithi at sunrise governs the overall day, but for starting an event at a specific hour (say 4 PM), check the Tithi and Nakshatra prevailing at that exact hour.',
      },
      {
        qTa: 'வாக்கிய பஞ்சாங்கத்திற்கும் திருக்கணிதத்திற்கும் இடையே ஏன் நேர வேறுபாடு வருகிறது?',
        aTa: 'வாக்கிய பஞ்சாங்கம் பண்டைய செய்யுள் சூத்திரங்களையும், திருக்கணிதம் நவீன கோள் நிலை வானியல் கணிப்பையும் பயன்படுத்துவதால் சில நிமிடங்கள் முதல் சில மணி நேரம் வரை வேறுபாடு ஏற்படுவது இயல்பு.',
        qEn: 'Why do Vakya and Drik Ganitha timings sometimes differ?',
        aEn: 'Vakya relies on classical mnemonic formulas while Drik uses modern observational ephemerides, creating natural minor timing offsets.',
      },
      {
        qTa: 'நல்ல நேரம் பார்க்கும்போது இராகு காலத்தையும் சேர்த்துப் பார்க்க வேண்டுமா?',
        aTa: 'ஆம். எப்போதும் நல்ல நேரம் இராகு காலம் மற்றும் எமகண்டம் இல்லாத வேளையிலேயே அமைந்திருக்கும். இருப்பினும் வெளிநாட்டு நகரங்களில் சூரிய உதயத்தைப் பொறுத்து நேரத்தைச் சரிபார்த்துக் கொள்வது அவசியம்.',
        qEn: 'Do Nalla Neram and Rahu Kalam ever overlap?',
        aEn: 'In standard Tamil tables they are designed not to overlap, though local sunrise adjustments should be checked when living abroad.',
      },
    ],
  },

  'tithi-nakshatra-yogam-karanam': {
    slug: 'tithi-nakshatra-yogam-karanam',
    titleTa: 'திதி, நட்சத்திரம், யோகம், கரணம்: எளிய விளக்கம் மற்றும் 27 நட்சத்திர அட்டவணை',
    titleEn: 'Tithi, Nakshatra, Yogam & Karanam Explained with 27-Star Reference',
    summaryTa:
      '30 திதிகளின் வகைப்பாடு (நந்தா, பத்ரா, ஜயா, ரிக்தா, பூர்ணா), 27 நட்சத்திரங்களின் பெயர்களும் அவற்றுக்கான நாள் வகையும், சித்த-அமிர்த-மரண யோகங்கள் மற்றும் 11 கரணங்களின் முழுமையான வழிகாட்டி.',
    summaryEn:
      'A comprehensive guide to the 5 Tithi groups, all 27 Nakshatras with their Mel/Keezh/Sama Nokku classification, Yogam types, and 11 Karanas.',
    readTime: '9 min read',
    publishedDate: '2026-01-05',
    lastUpdated: '2026-12-17',
    sourcesTa: 'பாரம்பரிய தமிழ் பஞ்சாங்க நூல்கள், 27 நட்சத்திர நாள் வகை மரபு மற்றும் சித்தாந்த திதி வகைப்பாடு.',
    sourcesEn: 'Classical Tamil Panchangam texts, 27-Nakshatra Naal Vagai classification, and traditional Tithi groupings.',
    relatedSlugs: ['what-is-panchangam', 'naal-vagai-mel-keezh-sama-nokku', 'chandrashtamam-tarabalam-guide'],
    table: {
      captionTa: '30 திதிகளின் 5 வகைப்பாடுகள் (பஞ்ச திதி பிரிவு)',
      captionEn: 'Five Classical Categories of the 30 Lunar Tithis',
      headersTa: ['பிரிவு', 'அடங்கும் திதிகள்', 'சுபத் தன்மை & பயன்பாடு'],
      headersEn: ['Category', 'Included Tithis', 'Traditional Suitability'],
      rowsTa: [
        ['நந்தா திதிகள்', 'பிரதமை (1), சஷ்டி (6), ஏகாதசி (11)', 'மகிழ்ச்சி, விரதம், ஆலய வழிபாடு மற்றும் கலைப் பணிகளுக்கு நன்று'],
        ['பத்ரா திதிகள்', 'துவிதியை (2), சப்தமி (7), துவாதசி (12)', 'திருமணம், பயணம், புதிய தொழில் தொடங்க மிகவும் மங்களகரம்'],
        ['ஜயா திதிகள்', 'திருதியை (3), அஷ்டமி (8), திரயோதசி (13)', 'திருதியை & திரயோதசி வெற்றி தரும்; அஷ்டமி வழிபாட்டிற்கு மட்டும்'],
        ['ரிக்தா திதிகள்', 'சதுர்த்தி (4), நவமி (9), சதுர்த்தசி (14)', 'பொருள் நஷ்டம் தவிர்க்க புதிய சுப காரியங்களுக்கு விலக்கப்படும்'],
        ['பூர்ணா திதிகள்', 'பஞ்சமி (5), தசமி (10), பௌர்ணமி (15) / அமாவாசை', 'பஞ்சமி, தசமி, பௌர்ணமி சுபம்; அமாவாசை பித்ரு தர்ப்பணத்திற்கு உரியது'],
      ],
      rowsEn: [
        ['Nanda Tithis', 'Prathamai (1), Sashti (6), Ekadashi (11)', 'Joy, fasting vows, temple prayers, creative beginnings'],
        ['Bhadra Tithis', 'Dwitiya (2), Saptami (7), Dwadashi (12)', 'Highly auspicious for weddings, travel, and business starts'],
        ['Jaya Tithis', 'Tritiya (3), Ashtami (8), Trayodashi (13)', 'Tritiya & Trayodashi favor victory; Ashtami reserved for prayer'],
        ['Rikta Tithis', 'Chaturthi (4), Navami (9), Chaturdashi (14)', 'Traditionally avoided for initiating new auspicious ventures'],
        ['Purna Tithis', 'Panchami (5), Dasami (10), Pournami / Amavasai', 'Panchami/Dasami/Pournami auspicious; Amavasai for ancestral rites'],
      ],
    },
    sections: [
      {
        headingTa: '1. திதி என்றால் என்ன? வளர்பிறையும் தேய்பிறையும்',
        headingEn: '1. What is Tithi? Waxing (Valarpirai) vs Waning (Theypirai)',
        contentTa:
          'வானில் சூரியனிடமிருந்து சந்திரன் நகரும் கோண இடைவெளியே திதி ஆகும். ஒவ்வொரு 12 பாகை நகர்விற்கும் ஒரு திதி மாறுகிறது. அமாவாசையில் சூரியனும் சந்திரனும் ஒரே பாகையில் (0°) இருப்பர். அங்கிருந்து சந்திரன் விலகிச் செல்லும் 15 திதிகள் "வளர்பிறை" (சுக்ல பட்சம்) எனவும், பௌர்ணமிக்குப் (180°) பிறகு மீண்டும் சூரியனை நோக்கித் திரும்பும் 15 திதிகள் "தேய்பிறை" (கிருஷ்ண பட்சம்) எனவும் அழைக்கப்படுகின்றன.\n' +
          'பொதுவாகத் திருமணம், கிரகப்பிரவேசம், புதிய கடை திறப்பு போன்ற வளர்ச்சி சார்ந்த சுப காரியங்களுக்கு வளர்பிறை திதிகளான துவிதியை, திருதியை, பஞ்சமி, சப்தமி, தசமி, திரயோதசி ஆகியவை முன்னுரிமை பெறுகின்றன. தேய்பிறை சதுர்த்தி (சங்கடஹர சதுர்த்தி), தேய்பிறை அஷ்டமி (காலபைரவர் வழிபாடு), தேய்பிறை திரயோதசி (பிரதோஷம்) ஆகியவை ஆன்மிக சாதனைக்கும் தடை நீக்கத்திற்கும் மிகச் சிறந்தவை.',
        contentEn:
          'A Tithi equals a 12-degree angular separation between Sun and Moon. The 15 waxing phases from New Moon to Full Moon form Valarpirai (Shukla Paksha), favored for growth-oriented auspicious events. The 15 waning phases form Theypirai (Krishna Paksha), deeply valued for spiritual fasting such as Sankatahara Chaturthi and Pradosham.',
      },
      {
        headingTa: '2. 27 நட்சத்திரங்களும் அவற்றின் ஆன்மிகத் தன்மையும்',
        headingEn: '2. The 27 Nakshatras and How They Shape Daily Energy',
        contentTa:
          'சந்திரன் ஒரு முழு சுற்று (360°) சுற்றி வர சுமார் 27.3 நாட்கள் ஆகும். இந்தப் பாதை 13 பாகை 20 கலை வீதம் 27 நட்சத்திர மண்டலங்களாகப் பிரிக்கப்பட்டுள்ளது:\n' +
          '1. அசுவினி, 2. பரணி, 3. கிருத்திகை, 4. ரோகிணி, 5. மிருகசீரிடம், 6. திருவாதிரை, 7. புனர்பூசம், 8. பூசம், 9. ஆயில்யம், 10. மகம், 11. பூரம், 12. உத்திரம், 13. அஸ்தம், 14. சித்திரை, 15. சுவாதி, 16. விசாகம், 17. அனுஷம், 18. கேட்டை, 19. மூலம், 20. பூராடம், 21. உத்திராடம், 22. திருவோணம், 23. அவிட்டம், 24. சதயம், 25. பூரட்டாதி, 26. உத்திரட்டாதி, 27. ரேவதி.\n' +
          'நமது பாரம்பரியத்தில் ரோகிணி, உத்திரம், அஸ்தம், சுவாதி, அனுஷம், திருவோணம், ரேவதி ஆகியவை "மிருது மற்றும் சிப்பர" நட்சத்திரங்களாகவும்; கிருத்திகை, விசாகம் போன்றவை கலப்புத் தன்மை கொண்டவையாகவும்; பரணி, ஆயில்யம், கேட்டை, மூலம் போன்றவை கடுமையான அல்லது தீவிரச் செயல்களுக்கு உரியவையாகவும் வகைப்படுத்தப்பட்டுள்ளன.',
        contentEn:
          'The Moon traverses 27 constellations of 13°20\' each over roughly 27.3 days. Soft and swift stars like Rohini, Uthiram, Hastham, Swathi, Anusham, Thiruvonam, and Revathi are prized for weddings and learning, while intense stars like Bharani, Ayilyam, Kettai, and Moolam are approached with caution for gentle ceremonies.',
      },
      {
        headingTa: '3. யோகம்: சித்த, அமிர்த மற்றும் மரண யோகங்கள்',
        headingEn: '3. Yogam: Siddha, Amrita, and Marana Yogas',
        contentTa:
          'அன்றைய கிழமையும் நட்சத்திரமும் இணையும் போது உருவாகும் பலனே தினசரி யோகம். உதாரணமாக:\n' +
          '• அமிர்த யோகம்: மிக உயர்ந்த சுப பலன் தரும்; மருத்துவ சிகிச்சை தொடங்க, கல்வி கற்க, திருமணப் பேச்சு வார்த்தைக்குச் சிறந்தது.\n' +
          '• சித்த யோகம்: எடுத்த காரியம் வெற்றியடையத் துணைபுரியும் சராசரிக்கு மேற்பட்ட நல்ல யோகம்.\n' +
          '• மரண யோகம்: புதிய முக்கியப் பயணங்களோ, ஒப்பந்தங்களோ தொடங்காமல் வழக்கமான அன்றாடப் பணிகளைச் செய்ய வேண்டிய எச்சரிக்கை நேரம். மரண யோக வேளையில் சுப காரியம் செய்ய வேண்டிய சூழல் வந்தால், நல்ல நேரம் மற்றும் சுப ஹோரை பார்த்துச் செயல்படுவது வழக்கம்.',
        contentEn:
          'Daily Yogam arises from the combination of weekday and Nakshatra. Amrita Yogam brings peak auspiciousness; Siddha Yogam supports steady accomplishment; Marana Yogam signals pausing new launches and sticking to routine duties.',
      },
      {
        headingTa: '4. 11 கரணங்கள் மற்றும் அன்றாடச் செயல்பாடு',
        headingEn: '4. The 11 Karanas in Daily Practice',
        contentTa:
          'ஒரு திதியில் இரண்டு கரணங்கள் இருக்கும். பவம், பாலவம், கௌலவம், தைதுலம், கரஜை, வணிஜை, பத்திரை (விஷ்டி) ஆகிய ஏழும் மாறி மாறி வரும் சர கரணங்கள். சகுனி, சதுஷ்பாதம், நாகவம், கிம்ஸ்துக்னம் ஆகிய நான்கும் மாதத்திற்கு ஒருமுறை அமாவாசை ஒட்டி வரும் ஸ்திர கரணங்கள். இதில் "விஷ்டி" (பத்திரை) கரணத்தில் முக்கிய சுப காரியங்களைத் தவிர்ப்பது மரபு.',
        contentEn:
          'Each Tithi holds two Karanas. Seven movable Karanas rotate through the month, while four fixed Karanas cluster around Amavasai. Vishti (Bhadra) Karana is traditionally avoided for auspicious beginnings.',
      },
    ],
    faqs: [
      {
        qTa: 'அஷ்டமி, நவமி திதிகளில் ஏன் சுப காரியங்கள் செய்வதில்லை?',
        aTa: 'பஞ்ச திதி வகைப்பாட்டில் நவமி "ரிக்தா" (வெறுமை) பிரிவிலும், அஷ்டமி "உக்கிர" தன்மையிலும் உள்ளதால் புதிய லௌகீகத் தொடக்கங்களைத் தவிர்த்து இறை வழிபாட்டிற்கு ஒதுக்கப்படுகிறது. ஆனால் கோகுலாஷ்டமி, ராமநவமி போன்ற இறை அவதார தினங்கள் மிகப் புனிதமானவை.',
        qEn: 'Why are Ashtami and Navami avoided for new ventures?',
        aEn: 'Navami falls under Rikta (empty) Tithis and Ashtami carries intense energy, so both are dedicated to spiritual worship rather than commercial launches—yet sacred festivals like Gokulashtami and Rama Navami are deeply auspicious.',
      },
      {
        qTa: 'தினசரி காலண்டரில் சித்த யோகமும் மரண யோகமும் ஒரே நாளில் வருவது ஏன்?',
        aTa: 'நட்சத்திரம் ஒரு நாளின் பாதியில் மாறும்போது, புதிய நட்சத்திரத்திற்கு ஏற்ப யோகமும் மாறும். எனவே "காலை 10:30 வரை சித்த யோகம் பின்பு மரண யோகம்" என இரு யோகங்களும் குறிக்கப்படுகின்றன.',
        qEn: 'Why do two Yogas appear on the same calendar day?',
        aEn: 'When the Moon transitions from one Nakshatra to the next mid-day, the weekday-star combination updates, changing the active Yogam at that exact transition time.',
      },
    ],
  },

  'rahu-kalam-yamagandam-nalla-neram': {
    slug: 'rahu-kalam-yamagandam-nalla-neram',
    titleTa: 'இராகு காலம், எமகண்டம், குளிகை & நல்ல நேரம்: முழு விளக்கம்',
    titleEn: 'Rahu Kalam, Yamagandam, Kuligai & Nalla Neram Explained',
    summaryTa:
      '7 கிழமைகளுக்கான இராகு காலம், எமகண்டம், குளிகை நேர அட்டவணை, 1-2-3-4 சூத்திரம், குளிகை காலத்தில் செய்யக்கூடியவை & தவிர்க்க வேண்டியவை, மற்றும் காலை-மாலை நல்ல நேர விதிகள்.',
    summaryEn:
      'Complete weekday timetable for Rahu Kalam, Yamagandam, Kuligai, and Nalla Neram, including the traditional calculation logic and what each time window actually means.',
    readTime: '8 min read',
    publishedDate: '2026-01-08',
    lastUpdated: '2026-12-17',
    sourcesTa: 'பாரம்பரிய தமிழ் காலக் கணிப்பு சூத்திரம் மற்றும் சென்னை காலை 6:00 மணி சூரிய உதய அடிப்படை அட்டவணை.',
    sourcesEn: 'Traditional Tamil daytime division formulas anchored to a standard 06:00 AM sunrise reference.',
    relatedSlugs: ['how-to-calculate-rahu-kalam-by-weekday', 'gowri-panchangam-hora-guide', 'what-is-panchangam'],
    table: {
      captionTa: '7 கிழமைகளுக்கான இராகு காலம், எமகண்டம் & குளிகை (சூரிய உதயம் காலை 6:00 அடிப்படையில்)',
      captionEn: 'Weekday Rahu Kalam, Yamagandam & Kuligai (6:00 AM Sunrise Baseline)',
      headersTa: ['கிழமை', 'இராகு காலம்', 'எமகண்டம்', 'குளிகை'],
      headersEn: ['Weekday', 'Rahu Kalam', 'Yamagandam', 'Kuligai'],
      rowsTa: [
        ['ஞாயிறு', 'மாலை 4:30 – 6:00', 'மதியம் 12:00 – 1:30', 'மாலை 3:00 – 4:30'],
        ['திங்கள்', 'காலை 7:30 – 9:00', 'காலை 10:30 – 12:00', 'மதியம் 1:30 – 3:00'],
        ['செவ்வாய்', 'மதியம் 3:00 – 4:30', 'காலை 9:00 – 10:30', 'மதியம் 12:00 – 1:30'],
        ['புதன்', 'மதியம் 12:00 – 1:30', 'காலை 7:30 – 9:00', 'காலை 10:30 – 12:00'],
        ['வியாழன்', 'மதியம் 1:30 – 3:00', 'காலை 6:00 – 7:30', 'காலை 9:00 – 10:30'],
        ['வெள்ளி', 'காலை 10:30 – 12:00', 'மதியம் 3:00 – 4:30', 'காலை 7:30 – 9:00'],
        ['சனி', 'காலை 9:00 – 10:30', 'மதியம் 1:30 – 3:00', 'காலை 6:00 – 7:30'],
      ],
      rowsEn: [
        ['Sunday', '04:30 PM – 06:00 PM', '12:00 PM – 01:30 PM', '03:00 PM – 04:30 PM'],
        ['Monday', '07:30 AM – 09:00 AM', '10:30 AM – 12:00 PM', '01:30 PM – 03:00 PM'],
        ['Tuesday', '03:00 PM – 04:30 PM', '09:00 AM – 10:30 AM', '12:00 PM – 01:30 PM'],
        ['Wednesday', '12:00 PM – 01:30 PM', '07:30 AM – 09:00 AM', '10:30 AM – 12:00 PM'],
        ['Thursday', '01:30 PM – 03:00 PM', '06:00 AM – 07:30 AM', '09:00 AM – 10:30 AM'],
        ['Friday', '10:30 AM – 12:00 PM', '03:00 PM – 04:30 PM', '07:30 AM – 09:00 AM'],
        ['Saturday', '09:00 AM – 10:30 AM', '01:30 PM – 03:00 PM', '06:00 AM – 07:30 AM'],
      ],
    },
    sections: [
      {
        headingTa: '1. இராகு காலம்: ஏன் தவிர்க்கப்படுகிறது? எப்போது விசேஷ பூஜை?',
        headingEn: '1. Rahu Kalam: Why New Starts Wait & When It Supports Prayer',
        contentTa:
          'சூரிய உதயம் முதல் அஸ்தமனம் வரையிலான பகல் 12 மணி நேரத்தை 8 சம பாகங்களாகப் பிரித்தால், ஒவ்வொரு பாகமும் 1 மணி 30 நிமிடங்கள் கொண்டதாக அமையும். இதில் சாயா கிரகமான இராகுவின் ஆதிக்கம் உள்ள 90 நிமிடங்களே "இராகு காலம்" ஆகும்.\n' +
          'இராகு மாயை மற்றும் எதிர்பாராத தாமதங்களைக் குறிக்கும் கிரகம் என்பதால், புதிய தொழில் ஒப்பந்தம், திருமணப் பேச்சுவார்த்தை, வீடு குடிபுகுதல் ஆகியவற்றை இந்த 90 நிமிடங்களில் தொடங்குவதைத் தவிர்ப்பர். ஆனால் ஏற்கனவே தொடங்கி நடந்துகொண்டிருக்கும் வழக்கமான அலுவலகப் பணிகளுக்கு இராகு காலம் தடையில்லை. மேலும் செவ்வாய், வெள்ளி, ஞாயிறு ஆகிய நாட்களில் இராகு காலத்தில் துர்க்கை அம்மனுக்கு எலுமிச்சை தீபம் ஏற்றி வழிபடுவது தடைகளை நீக்கும் மிகச் சிறந்த ஆன்மிகப் பரிகாரமாகும்.',
        contentEn:
          'Dividing a 12-hour daylight span into eight 90-minute segments yields Rahu Kalam—90 minutes governed by the shadow node Rahu. New contracts, weddings, and housewarmings wait until Rahu Kalam ends, while ongoing daily work continues normally. Lighting a lamp for Goddess Durga during Tuesday, Friday, or Sunday Rahu Kalam is a beloved spiritual practice in Tamil Nadu.',
      },
      {
        headingTa: '2. எமகண்டம் & குளிகை — முக்கிய வேறுபாடு',
        headingEn: '2. Yamagandam vs Kuligai: The Crucial Difference',
        contentTa:
          '• எமகண்டம்: எம தர்மராஜனின் ஆதிக்க நேரம். இது மந்தமான மற்றும் தடை தரும் வேளையாகக் கருதப்படுவதால் சுப காரியங்களுக்கு விலக்கப்படுகிறது.\n' +
          '• குளிகை (மிக முக்கியக் குறிப்பு): குளிகை காலத்தில் நாம் செய்யும் எந்தவொரு செயலும் மீண்டும் மீண்டும் திரும்பத் தொடரும் ("பெருகும்") என்பது நம்பிக்கை! எனவே:\n' +
          '  ✓ செய்ய உகந்தவை: கடன் திருப்பிக் கொடுத்தல், வங்கியில் பணம் சேமித்தல், சொத்து வாங்குதல், விதை விதைத்தல்.\n' +
          '  ✗ தவிர்க்க வேண்டியவை: கடன் வாங்குதல், இறந்தவர்களுக்கான இறுதிச் சடங்குகள் (இவை திரும்பத் திரும்ப வரக்கூடாது என்பதால்).',
        contentEn:
          '• Yamagandam: Governed by Yama; new auspicious starts are avoided.\n' +
          '• Kuligai (Special Rule): Actions performed in Kuligai are believed to repeat and multiply! Thus repaying debt, depositing savings, and buying property are welcomed in Kuligai, whereas borrowing money or funeral rites are strictly avoided.',
      },
      {
        headingTa: '3. நல்ல நேரம்: சூரிய உதயத்தைப் பொறுத்து மாறுமா?',
        headingEn: '3. Nalla Neram and Sunrise Adjustment Across Cities',
        contentTa:
          'தமிழ் நாட்காட்டிகளில் வழங்கப்படும் "நல்ல நேரம்" என்பது அந்தந்தக் கிழமைக்கான சுப ஹோரைகளும் அசுப நேரங்களும் விலக்கப்பட்ட மிகத் தூய்மையான நேரமாகும். சில நாட்களில் (குறிப்பாக வியாழக்கிழமைகளில்) இரண்டாவது நல்ல நேரம் மதியம் 12:15 – 01:15 அல்லது பிற்பகலில் அமையலாம்; சில நாட்களில் மாலை நல்ல நேரம் இல்லாமலும் இருக்கலாம். மேலும் சிங்கப்பூர், மலேசியா, மதுரை, லண்டன் போன்ற இடங்களில் வசிப்பவர்கள் உள்ளூர் சூரிய உதயத்திற்கு ஏற்ப நேரத்தைச் சரிசெய்ய வேண்டும்.',
        contentEn:
          'Nalla Neram highlights clean windows free of Rahu Kalam and Yamagandam. On certain weekdays (like Thursdays), the second Nalla Neram window falls around noon (12:15–01:15) rather than late evening. Overseas Tamils should adjust timings for local sunrise.',
      },
    ],
    faqs: [
      {
        qTa: 'அவசர மருத்துவ சிகிச்சை அல்லது பிரசவத்திற்கு இராகு காலம் பார்க்க வேண்டுமா?',
        aTa: 'கூடவே கூடாது. உயிர் காக்கும் மருத்துவ சிகிச்சைகள், அவசரப் பயணங்கள் மற்றும் படிப்பு சார்ந்த தேர்வுகளுக்கு இராகு காலம், எமகண்டம் எதுவும் பார்க்கத் தேவையில்லை.',
        qEn: 'Should Rahu Kalam delay emergency medical care or exams?',
        aEn: 'Never. Medical emergencies, urgent travel, and scheduled school/work exams always take absolute priority.',
      },
      {
        qTa: 'இராகு காலம் முடிந்த உடனே நல்ல நேரம் தொடங்குமா?',
        aTa: 'எல்லா நாட்களிலும் அப்படி இருக்காது; திங்கள், சனி போன்ற நாட்களில் நல்ல நேரமும் இராகு காலமும் தனித்தனி இடைவெளியில் அமையும். தினசரி அட்டவணையைப் பார்த்து உறுதி செய்வதே சிறந்தது.',
        qEn: 'Does Nalla Neram always start right after Rahu Kalam?',
        aEn: 'Not always—the spacing varies by weekday, so checking the daily calendar card is recommended.',
      },
    ],
  },

  'tamil-months-vs-english-months': {
    slug: 'tamil-months-vs-english-months',
    titleTa: 'தமிழ் மாதங்கள் vs ஆங்கில மாதங்கள்: சூரிய இயக்கமும் பருவ காலங்களும்',
    titleEn: 'Tamil Months vs English Months: Solar Zodiac & 6 Seasons Explained',
    summaryTa:
      'சித்திரை முதல் பங்குனி வரையிலான 12 தமிழ் மாதங்கள், அவை எந்த ஆங்கில தேதிகளில் பிறக்கின்றன, 12 இராசிகளுடனான தொடர்பு, தமிழ் 6 பருவ காலங்கள் (அறுபருவம்) மற்றும் உத்தராயணம்-தட்சிணாயனம் விளக்கம்.',
    summaryEn:
      'Complete mapping of all 12 Tamil solar months (Chithirai to Panguni) to Gregorian dates, solar Rasi transits, the 6 Tamil seasons, and Uttarayanam vs Dakshinayanam.',
    readTime: '7 min read',
    publishedDate: '2026-01-10',
    lastUpdated: '2026-12-17',
    sourcesTa: 'தமிழ் இலக்கிய அறுபருவ மரபு, சூரிய சங்கிராந்தி கணக்கு மற்றும் 2026–2027 தமிழ் காலண்டர் தரவு.',
    sourcesEn: 'Classical Tamil six-season tradition, Surya Sankranti solar ingress rules, and 2026–2027 calendar dataset.',
    relatedSlugs: ['60-tamil-years-prabhava-to-akshaya', 'what-is-panchangam'],
    table: {
      captionTa: '12 தமிழ் மாதங்கள், சூரிய இராசி, ஆங்கிலத் தேதிகள் & பருவ காலம்',
      captionEn: '12 Tamil Months, Solar Sign, Approximate Gregorian Span & Season',
      headersTa: ['தமிழ் மாதம்', 'சூரியன் சஞ்சரிக்கும் இராசி', 'ஆங்கில மாத இணைப்பு', 'தமிழ்ப் பருவம்'],
      headersEn: ['Tamil Month', 'Solar Rasi', 'Approx. Gregorian Span', 'Tamil Season'],
      rowsTa: [
        ['1. சித்திரை', 'மேஷம்', 'ஏப்ரல் 14 – மே 14', 'இளவேனில்'],
        ['2. வைகாசி', 'ரிஷபம்', 'மே 15 – ஜூன் 14', 'இளவேனில்'],
        ['3. ஆனி', 'மிதுனம்', 'ஜூன் 15 – ஜூலை 16', 'முதுவேனில்'],
        ['4. ஆடி', 'கடகம்', 'ஜூலை 17 – ஆகஸ்ட் 16', 'முதுவேனில்'],
        ['5. ஆவணி', 'சிம்மம்', 'ஆகஸ்ட் 17 – செப்டம்பர் 16', 'கார் (மழை)'],
        ['6. புரட்டாசி', 'கன்னி', 'செப்டம்பர் 17 – அக்டோபர் 17', 'கார் (மழை)'],
        ['7. ஐப்பசி', 'துலாம்', 'அக்டோபர் 18 – நவம்பர் 16', 'கூதிர் (குளிர்)'],
        ['8. கார்த்திகை', 'விருச்சிகம்', 'நவம்பர் 17 – டிசம்பர் 15', 'கூதிர் (குளிர்)'],
        ['9. மார்கழி', 'தனுசு', 'டிசம்பர் 16 – ஜனவரி 13', 'முன்பனி'],
        ['10. தை', 'மகரம்', 'ஜனவரி 14 – பிப்ரவரி 12', 'முன்பனி'],
        ['11. மாசி', 'கும்பம்', 'பிப்ரவரி 13 – மார்ச் 13', 'பின்பனி'],
        ['12. பங்குனி', 'மீனம்', 'மார்ச் 14 – ஏப்ரல் 13', 'பின்பனி'],
      ],
      rowsEn: [
        ['1. Chithirai', 'Mesha (Aries)', 'Apr 14 – May 14', 'Ilavenil (Spring)'],
        ['2. Vaikasi', 'Rishabha (Taurus)', 'May 15 – Jun 14', 'Ilavenil (Spring)'],
        ['3. Aani', 'Mithuna (Gemini)', 'Jun 15 – Jul 16', 'Muthuvenil (Summer)'],
        ['4. Aadi', 'Kataka (Cancer)', 'Jul 17 – Aug 16', 'Muthuvenil (Summer)'],
        ['5. Avani', 'Simha (Leo)', 'Aug 17 – Sep 16', 'Kaar (Monsoon)'],
        ['6. Purattasi', 'Kanni (Virgo)', 'Sep 17 – Oct 17', 'Kaar (Monsoon)'],
        ['7. Aippasi', 'Thula (Libra)', 'Oct 18 – Nov 16', 'Koothir (Cool)'],
        ['8. Karthigai', 'Vrischika (Scorpio)', 'Nov 17 – Dec 15', 'Koothir (Cool)'],
        ['9. Margazhi', 'Dhanus (Sagittarius)', 'Dec 16 – Jan 13', 'Munpani (Early Dew)'],
        ['10. Thai', 'Makara (Capricorn)', 'Jan 14 – Feb 12', 'Munpani (Early Dew)'],
        ['11. Masi', 'Kumbha (Aquarius)', 'Feb 13 – Mar 13', 'Pinpani (Late Dew)'],
        ['12. Panguni', 'Meena (Pisces)', 'Mar 14 – Apr 13', 'Pinpani (Late Dew)'],
      ],
    },
    sections: [
      {
        headingTa: '1. தமிழ் மாதங்கள் ஏன் 29 முதல் 32 நாட்கள் வரை மாறுபடுகின்றன?',
        headingEn: '1. Why Tamil Months Have 29 to 32 Days',
        contentTa:
          'ஆங்கில கிரிகோரியன் மாதங்கள் (ஜனவரி 31, பிப்ரவரி 28/29) நிலையான மனிதர்களால் வகுக்கப்பட்ட எண் கணக்கு. ஆனால் தமிழ் மாதங்கள் பூமி சூரியனை நீள்வட்டப் பாதையில் (Elliptical Orbit) சுற்றி வரும் உண்மையான வானியல் இயக்கத்தை அடிப்படையாகக் கொண்டவை.\n' +
          'சூரியன் ஒவ்வொரு 30 பாகை கொண்ட ராசி மண்டலத்தையும் கடக்கும் கால அளவே ஒரு தமிழ் மாதம். பூமி சூரியனுக்கு அருகில் இருக்கும் மார்கழி-தை மாதங்களில் (டிசம்பர்–ஜனவரி) பூமியின் வேகம் அதிகமாக இருப்பதால் அந்த மாதங்கள் 29 அல்லது 30 நாட்களில் முடிவடைகின்றன. ஆனால் கோடைக் காலமான வைகாசி-ஆனி மாதங்களில் பூமியின் வேகம் சற்றுக் குறைவாக இருப்பதால் அந்த மாதங்கள் 31 அல்லது 32 நாட்கள் வரை நீடிக்கின்றன.',
        contentEn:
          'While Gregorian months use fixed arbitrary day counts, Tamil solar months track Earth’s real elliptical orbit across each 30-degree zodiac sign. Earth moves faster near perihelion (Margazhi–Thai, yielding 29–30 days) and slower near aphelion (Vaikasi–Aani, yielding 31–32 days).',
      },
      {
        headingTa: '2. உத்தராயணம் vs தட்சிணாயனம்: சூரியனின் இரு பெரும் பயணங்கள்',
        headingEn: '2. Uttarayanam and Dakshinayanam Explained',
        contentTa:
          '• உத்தராயணம் (தை முதல் ஆனி வரை — 6 மாதங்கள்): தை 1-ம் நாள் (மகர சங்கராந்தி / பொங்கல்) சூரியன் வடதிசை நோக்கி நகரும் புண்ணிய காலம் தொடங்குகிறது. இது தேவர்களின் பகல் பொழுதாகப் போற்றப்பட்டு திருமணம் மற்றும் சுபகாரியங்களுக்கு மிகவும் உகந்த காலமாகக் கருதப்படுகிறது.\n' +
          '• தட்சிணாயனம் (ஆடி முதல் மார்கழி வரை — 6 மாதங்கள்): ஆடி 1-ம் நாள் சூரியன் தென்திசை நோக்கி நகரும் காலம் தொடங்குகிறது. இது ஆன்மிக வழிபாடு, விரதங்கள், அம்மன் திருவிழாக்கள் (ஆடி), பித்ரு வழிபாடு (ஆடி அமாவாசை, புரட்டாசி மகாளயம்), நவராத்திரி மற்றும் தீபாவளி ஆகியவற்றிற்கு உரிய ஆன்மிகப் பருவமாகும்.',
        contentEn:
          '• Uttarayanam (Thai to Aani): The Sun’s northward journey beginning on Thai 1 (Pongal), traditionally favored for weddings and auspicious beginnings.\n' +
          '• Dakshinayanam (Aadi to Margazhi): The Sun’s southward journey starting on Aadi 1, rich in Shakthi worship, ancestral rites, Navaratri, and Deepavali.',
      },
    ],
    faqs: [
      {
        qTa: 'ஒரே ஆங்கில மாதத்தில் ஏன் இரண்டு தமிழ் மாதங்கள் வருகின்றன?',
        aTa: 'தமிழ் மாதங்கள் பெரும்பாலும் ஆங்கில மாதத்தின் நடுப்பகுதியில் (14-ம் தேதி முதல் 18-ம் தேதிக்குள்) பிறப்பதால், ஒவ்வொரு ஆங்கில மாதத்தின் முதல் பாதி ஒரு தமிழ் மாதமாகவும், இரண்டாம் பாதி அடுத்த தமிழ் மாதமாகவும் அமைகிறது.',
        qEn: 'Why do two Tamil months fall inside every English month?',
        aEn: 'Because Surya Sankranti (solar ingress) occurs around the 14th–18th of each Gregorian month, splitting every English month across two Tamil solar months.',
      },
      {
        qTa: 'தமிழ் தேதி எப்போது மாறும் — நள்ளிரவு 12 மணிக்கா, சூரிய உதயத்திற்கா?',
        aTa: 'ஆங்கிலத் தேதி நள்ளிரவு 12 மணிக்கு மாறும்; ஆனால் பாரம்பரியத் தமிழ் தேதி சூரிய உதயத்திற்குப் பிறகே (காலை சுமார் 6 மணிக்கு) அடுத்த நாளாகக் கணக்கிடப்படுகிறது.',
        qEn: 'When does a Tamil date change—at midnight or sunrise?',
        aEn: 'Unlike the Gregorian midnight boundary, a traditional Tamil calendar day begins at local sunrise.',
      },
    ],
  },

  'amavasai-pournami-ekadashi-pradosham': {
    slug: 'amavasai-pournami-ekadashi-pradosham',
    titleTa: 'அமாவாசை, பௌர்ணமி, ஏகாதசி, சஷ்டி & பிரதோஷம்: விரத விதிகளும் ஆன்மிகப் பலன்களும்',
    titleEn: 'Amavasai, Pournami, Ekadashi, Sashti & Pradosham: Fasting Rules & Significance',
    summaryTa:
      'தமிழ் வழிபாட்டில் முதன்மையான 5 விரத தினங்களின் வானியல் மற்றும் ஆன்மிகக் காரணம், ஒவ்வொரு விரதத்திற்கும் உரிய தெய்வம், உண்ணும்/தவிர்க்கும் முறைகள் மற்றும் பலன்கள்.',
    summaryEn:
      'Detailed spiritual and practical guide to the five most observed Tamil fasting days: Amavasai, Pournami, Ekadashi, Sashti, and Pradosham.',
    readTime: '8 min read',
    publishedDate: '2026-01-12',
    lastUpdated: '2026-12-17',
    sourcesTa: 'தமிழ் சைவ-வைணவ விரத மரபுகள் மற்றும் பாரம்பரிய பஞ்சாங்க திதி விதிகள்.',
    sourcesEn: 'Tamil Shaiva and Vaishnava fasting traditions and Panchangam Tithi observances.',
    relatedSlugs: ['pradosham-fasting-rules-and-benefits', 'ekadashi-vratham-rules-tamil', 'amavasai-tharpanam-guide'],
    table: {
      captionTa: '5 முக்கிய தமிழ் விரத தினங்கள் — ஒப்பீட்டு அட்டவணை',
      captionEn: 'Five Key Tamil Fasting Days — Quick Comparison',
      headersTa: ['விரதம்', 'திதி / காலம்', 'வழிபடும் தெய்வம்', 'முதன்மை வழிபாடு'],
      headersEn: ['Observance', 'Lunar Tithi', 'Deity', 'Primary Practice'],
      rowsTa: [
        ['அமாவாசை', 'தேய்பிறை 15-ம் திதி', 'முன்னோர்கள் (பித்ருக்கள்)', 'எள்-நீர் தர்ப்பணம், பசுவுக்கு அகத்திக்கீரை, அன்னதானம்'],
        ['பௌர்ணமி', 'வளர்பிறை 15-ம் திதி', 'சத்யநாராயணர் / அம்பிகை / சிவன்', 'கிரிவலம், விளக்கு பூஜை, அன்னதானம்'],
        ['ஏகாதசி', 'வளர்பிறை & தேய்பிறை 11-ம் திதி', 'ஸ்ரீ மகாவிஷ்ணு', 'உபவாசம், துளசி தீர்த்தம், மறுநாள் துவாதசி பாரணை'],
        ['சஷ்டி', 'வளர்பிறை & தேய்பிறை 6-ம் திதி', 'முருகப் பெருமான்', 'கந்த சஷ்டி கவசம் பாராயணம், வேல் வழிபாடு'],
        ['பிரதோஷம்', 'வளர்பிறை & தேய்பிறை 13-ம் திதி (திரயோதசி)', 'சிவபெருமான் & நந்தி தேவர்', 'மாலை 4:30 – 6:00 நந்தி அபிஷேகம், வில்வ அர்ச்சனை'],
      ],
      rowsEn: [
        ['Amavasai', '15th Waning Tithi', 'Ancestors (Pitrus)', 'Sesame-water Tharpanam, feeding cows, charity'],
        ['Pournami', '15th Waxing Tithi', 'Satyanarayana / Devi / Shiva', 'Girivalam, lamp worship, meditation'],
        ['Ekadashi', '11th Waxing/Waning Tithi', 'Lord Maha Vishnu', 'Fasting, Tulsi water, Dwadashi Parana next morning'],
        ['Sashti', '6th Waxing/Waning Tithi', 'Lord Murugan', 'Kanda Sashti Kavacham recital, Vel worship'],
        ['Pradosham', '13th Tithi (Trayodashi)', 'Lord Shiva & Nandi', '4:30–6:00 PM twilight Nandi abhishekam & Vilva offering'],
      ],
    },
    sections: [
      {
        headingTa: '1. விரதம் என்பது உடலுக்கும் மனதுக்கும் தரும் ஆரோக்கியம்',
        headingEn: '1. Why Periodic Fasting Aligns Body and Mind',
        contentTa:
          'சந்திரனின் ஈர்ப்பு விசை கடல் அலைகளை மட்டுமல்ல, மனித உடலில் உள்ள நீர்ச்சத்தையும் மன ஓட்டத்தையும் பாதிக்கிறது என்று நமது முன்னோர் உணர்ந்திருந்தனர். குறிப்பாக அமாவாசை, பௌர்ணமி, ஏகாதசி ஆகிய நாட்களில் செரிமான மண்டலத்திற்கு ஓய்வு கொடுத்து, எளிய பழங்கள் அல்லது திரவ உணவுடன் இறை சிந்தனையில் ஈடுபடுவது உடலைச் சுத்திகரித்து மன அமைதியைத் தருகிறது.',
        contentEn:
          'Tamil tradition recognized that lunar cycles subtly influence bodily fluids and mental restlessness. Pausing heavy meals on Ekadashi or Amavasai gives the digestive system rest while anchoring focus in prayer and gratitude.',
      },
      {
        headingTa: '2. ஒவ்வொரு விரதத்தின் தனித்துவமான வழிபாட்டு முறை',
        headingEn: '2. Distinct Rituals for Each Observance',
        contentTa:
          '• அமாவாசை: காலை குளித்த பின் முன்னோர்களை நினைத்து எள் மற்றும் தண்ணீர் சமர்ப்பிக்கும் தர்ப்பணம் செய்வது சிறப்பு. குறிப்பாக தை, ஆடி, புரட்டாசி (மகாளய) அமாவாசைகள் மிக உயர்ந்தவை.\n' +
          '• பௌர்ணமி: திருவண்ணாமலை கிரிவலம், வீட்டில் சத்யநாராயண பூஜை மற்றும் பெண்கள் திருவிளக்கு பூஜை செய்வது மனத் தெளிவைத் தரும்.\n' +
          '• ஏகாதசி: அரிசி உணவைத் தவிர்த்து விரதம் இருந்து, மறுநாள் துவாதசி அன்று அதிகாலை அகத்திக்கீரை, நெல்லிக்காய், சுண்டைக்காய் சேர்த்துப் பாரணை முடிப்பது முழுப் பலனைத் தரும்.\n' +
          '• சஷ்டி: கந்த சஷ்டி கவசம் படித்து, மிளகு சேர்த்த எளிய உணவுடன் விரதம் இருப்பது மன உறுதியையும் எதிர்ப்பு சக்தியையும் வளர்க்கும்.\n' +
          '• பிரதோஷம்: திரயோதசி மாலை 4:30 முதல் 6:00 மணி வரை சிவாலயங்களில் நந்தி தேவருக்கு அருகம்புல் மாலையும் வில்வ இலையும் சமர்ப்பித்து வழிபடுவது சகல தோஷங்களையும் நீக்கும்.',
        contentEn:
          '• Amavasai: Morning sesame-water Tharpanam honoring ancestors, especially on Thai, Aadi, and Mahalaya Amavasai.\n' +
          '• Pournami: Girivalam at Arunachala, Satyanarayana puja, and evening lamp prayers.\n' +
          '• Ekadashi: Avoiding grains on the 11th lunar day and breaking the fast on Dwadashi morning with traditional greens and gooseberry.\n' +
          '• Sashti: Reciting Kanda Sashti Kavacham for courage and clarity.\n' +
          '• Pradosham: Twilight worship of Nandi and Lord Shiva between 4:30 PM and 6:00 PM on Trayodashi.',
      },
    ],
    faqs: [
      {
        qTa: 'நோயாளிகள் அல்லது கர்ப்பிணிகள் கடுமையான பட்டினி விரதம் இருக்க வேண்டுமா?',
        aTa: 'இல்லை. உடல்நலம் பாதிக்கப்பட்டவர்கள், முதியவர்கள் மற்றும் கர்ப்பிணிகள் பட்டினி இருக்கக் கூடாது; பால், பழங்கள் அல்லது எளிய சைவ உணவு எடுத்துக்கொண்டு மனதால் இறைவனை வழிபட்டாலே போதுமானது.',
        qEn: 'Should seniors or pregnant women observe strict water-only fasting?',
        aEn: 'No. Health always comes first; light fruit, milk, or simple sattvic meals alongside sincere prayer are completely acceptable in Tamil tradition.',
      },
      {
        qTa: 'சனிப் பிரதோஷம் ஏன் மிகவும் சிறப்பாகக் கருதப்படுகிறது?',
        aTa: 'பிரதோஷம் சனிக்கிழமையன்று வரும்போது அது "சனி மகா பிரதோஷம்" எனப்படுகிறது. ஒரு சனிப் பிரதோஷ வழிபாடு பல சாதாரண பிரதோஷங்களுக்குச் சமமான புண்ணியத்தைத் தரும் என்பது ஐதீகம்.',
        qEn: 'Why is Sani Pradosham considered extra special?',
        aEn: 'When Trayodashi twilight falls on a Saturday, it is revered as Sani Maha Pradosham, traditionally held to bring heightened spiritual merit.',
      },
    ],
  },
};
