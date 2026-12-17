import { getTamilYearForDate } from '@/lib/dateUtils';
import type { FestivalDetail } from './festivalsContent';

export const FESTIVALS_EXTRA: Record<string, FestivalDetail> = {
  'aadi-amavasai': {
    slug: 'aadi-amavasai',
    nameTa: 'ஆடி அமாவாசை (Aadi Amavasai)',
    nameEn: 'Aadi Amavasai (Sacred Ancestor Remembrance)',
    subtitleTa: 'தட்சிணாயன காலத்தின் முதல் அமாவாசை — பித்ரு தர்ப்பணம் மற்றும் புண்ணிய நதி நீராடல்',
    subtitleEn: 'The First New Moon of Dakshinayanam — Sacred Pitru Tharpanam & River Snanam',
    tamilMonthSeasonTa: 'ஆடி மாதம் அமாவாசை திதி (கடக சூரியன்)',
    tamilMonthSeasonEn: 'Aadi Month New Moon (Cancer Solar Transit)',
    dates: {
      year2026: {
        gregorian: '12 ஆகஸ்ட் 2026 (புதன்)',
        tamil: `ஆடி 27, ${getTamilYearForDate('2026-08-12')} ஆண்டு`,
        day: 'ஆடி அமாவாசை',
      },
      year2027: {
        gregorian: '02 ஆகஸ்ட் 2027 (திங்கள்)',
        tamil: `ஆடி 17, ${getTamilYearForDate('2027-08-02')} ஆண்டு`,
        day: 'ஆடி அமாவாசை',
      },
    },
    significanceTa:
      'ஆடி மாதம் சூரியன் தெற்கு நோக்கிப் பயணிக்கும் தட்சிணாயனப் புண்ணிய காலத்தின் தொடக்கமாகும். இக்காலத்தில் வரும் முதல் அமாவாசையான ஆடி அமாவாசை, மறைந்த முன்னோர்களுக்கு (பித்ருக்களுக்கு) நன்றி செலுத்தும் மிகப் புனிதமான நாளாகத் தமிழ்நாட்டில் கடைப்பிடிக்கப்படுகிறது. பித்ரு லோகத்தில் இருந்து முன்னோர்கள் பூமிக்கு ஆசி வழங்க வரும் நாளாக ஐதீகம் போற்றுகிறது.',
    significanceEn:
      'Occurring at the onset of Dakshinayanam when the Sun shifts southward, Aadi Amavasai is Tamil Nadu’s foremost mid-year day for honoring departed parents and ancestors through gratitude, charity, and sacred water offerings.',
    celebrationTamilNaduTa:
      'ராமேஸ்வரம் அக்னி தீர்த்தம், கன்னியாகுமரி முக்கடல் சங்கமம், காவிரி படித்துறைகள் (திருவையாறு, ஸ்ரீரங்கம், பவானி கூடுதுறை) மற்றும் குற்றாலம் போன்ற புண்ணியத் தலங்களில் லட்சக்கணக்கான மக்கள் அதிகாலையில் நீராடி எள்-நீர் தர்ப்பணம் செய்கின்றனர்.',
    celebrationTamilNaduEn:
      'Devotees gather at Rameswaram Agni Theertham, Kanyakumari Triveni Sangam, and Kaveri ghats at Bhavani and Srirangam for dawn bathing and sesame-water Tharpanam.',
    ritualsTa: [
      'அதிகாலை குளித்து, தூய ஆடை அணிந்து கிழக்கு அல்லது தெற்கு திசை நோக்கி எள் மற்றும் தண்ணீரால் பித்ரு தர்ப்பணம் செய்தல்.',
      'முன்னோர்களின் படத்திற்கு மாலை அணிவித்து, காகத்திற்கு உணவு வைத்த பின் குடும்பத்துடன் மதிய உணவு அருந்துதல்.',
      'பசுவிற்கு அகத்திக்கீரை மற்றும் வாழைப்பழம் வழங்கி, இயலாதவர்களுக்கு அன்னதானம் செய்தல்.',
    ],
    ritualsEn: [
      'Take a dawn bath and perform sesame-water Tharpanam remembering departed elders.',
      'Offer a portion of freshly cooked sattvic food to crows before the family meal.',
      'Feed Agathi greens to cows and share food charity (Annadanam) with those in need.',
    ],
    traditionalFoodsTa: [
      'அமாவாசை படையல் சைவ உணவு (பாகற்காய், வாழைக்காய், பிரண்டை துவையல், பருப்பு பாயசம்)',
      'வெங்காயம், பூண்டு இல்லாத சாத்வீக காய்கறி கூட்டு மற்றும் வடை',
    ],
    traditionalFoodsEn: [
      'Traditional sattvic Padayal meal with raw banana, bitter gourd, and lentil payasam',
      'Pure vegetarian dishes prepared without onion or garlic',
    ],
    dosTa: [
      'காலை வேளையில் தாமதமின்றித் தர்ப்பணக் கடமைகளை நிறைவேற்றி நன்றி உணர்வுடன் பிரார்த்தனை செய்யவும்.',
    ],
    dosEn: [
      'Complete ancestral offerings peacefully in the morning hours with humility and gratitude.',
    ],
    dontsTa: [
      'காகத்திற்கு உணவு வைக்கும் முன்பு வீட்டில் உள்ளவர்கள் சாப்பிடுவதைத் தவிர்க்க வேண்டும் என்பது குடும்ப மரபு.',
    ],
    dontsEn: [
      'Traditional households refrain from eating lunch until crows have been offered food.',
    ],
    faqs: [
      {
        questionTa: 'நதிக்கரைக்குச் செல்ல முடியாதவர்கள் வீட்டிலேயே ஆடி அமாவாசை வழிபாடு செய்யலாமா?',
        answerTa: 'ஆம். வீட்டிலேயே காலை குளித்து, சுத்தமான இடத்தில் முன்னோர்களை நினைத்து எள்-நீர் தர்ப்பணம் அல்லது படையல் இட்டு, பசுவிற்கு அகத்திக்கீரையும் காகத்திற்கு உணவும் வைத்து வழிபடலாம்.',
        questionEn: 'Can Aadi Amavasai rituals be done at home if unable to visit a river?',
        answerEn: 'Yes. Families can perform clean home Padayal prayers, offer food to crows, and give charity locally.',
      },
    ],
  },

  'varalakshmi-vratham': {
    slug: 'varalakshmi-vratham',
    nameTa: 'வரலட்சுமி விரதம் (Varalakshmi Vratham)',
    nameEn: 'Varalakshmi Vratham (Auspicious Friday Goddess Worship)',
    subtitleTa: 'ஆவணி பௌர்ணமிக்கு முந்தைய வெள்ளிக்கிழமை — அஷ்டலட்சுமி அருளும் சுமங்கலி விரதம்',
    subtitleEn: 'Friday Preceding Full Moon in Aadi/Avani — Invoking Ashta Lakshmi Grace',
    tamilMonthSeasonTa: 'ஆடி/ஆவணி பௌர்ணமிக்கு முந்தைய வெள்ளிக்கிழமை',
    tamilMonthSeasonEn: 'Friday before Pournami in Aadi/Avani',
    dates: {
      year2026: {
        gregorian: '21 ஆகஸ்ட் 2026 (வெள்ளி)',
        tamil: `ஆவணி 4, ${getTamilYearForDate('2026-08-21')} ஆண்டு`,
        day: 'ஸ்ரீ வரலட்சுமி விரதம்',
      },
      year2027: {
        gregorian: '13 ஆகஸ்ட் 2027 (வெள்ளி)',
        tamil: `ஆடி 28, ${getTamilYearForDate('2027-08-13')} ஆண்டு`,
        day: 'ஸ்ரீ வரலட்சுமி விரதம்',
      },
    },
    significanceTa:
      'வரங்களை அள்ளித் தரும் மகாலட்சுமியின் எட்டு வடிவங்களையும் (அஷ்டலட்சுமிகள்) ஒருசேர வழிபடும் புனித நாளே வரலட்சுமி விரதம். ஆவணி மாதப் பௌர்ணமிக்கு முந்தைய வெள்ளிக்கிழமையன்று (சில ஆண்டுகளில் ஆடி இறுதியில்) சுமங்கலிப் பெண்களும் கன்னிப் பெண்களும் குடும்ப நலம், ஐஸ்வர்யம் மற்றும் தீர்க்க சுமங்கலி பாக்கியம் வேண்டி கலசம் வைத்துப் பூஜை செய்கின்றனர்.',
    significanceEn:
      'Varalakshmi Vratham honors all eight manifestations of Goddess Lakshmi (Ashta Lakshmi) for family harmony, health, and abundance. Observed on the Friday before Pournami in Avani (or late Aadi), it centers on Kalasha worship and tying the blessed yellow Raksha thread.',
    celebrationTamilNaduTa:
      'வீடுகளில் அரிசி மீது வெள்ளி அல்லது பித்தளைக் கலசம் வைத்து, அம்மன் முகம் (லட்சுமி முகம்) அலங்கரித்து, மஞ்சள் சரடு (நோன்புக் கயிறு) வைத்துப் பூஜிக்கப்படுகிறது. மாலையில் அக்கம் பக்கத்து சுமங்கலிகளை அழைத்து மஞ்சள், குங்குமம், வெற்றிலை பாக்கு, சுண்டல் மற்றும் பழங்கள் வழங்கும் "தாம்பூல வைபவம்" களைகட்டும்.',
    celebrationTamilNaduEn:
      'Homes decorate a sacred Kalasha adorned with Goddess Lakshmi’s visage, silk sari draping, and flowers, followed by inviting neighbors in the evening for auspicious Thamboolam exchange.',
    ritualsTa: [
      'வியாழக்கிழமை மாலையே பூஜை அறையைச் சுத்தம் செய்து கோலமிட்டு, வெள்ளிக்கிழமை காலை கலசத்தில் அரிசி, நீர், மாவிலை, தேங்காய் வைத்து அம்மனை ஆவாஹனம் செய்தல்.',
      'மஞ்சள் சரட்டில் 9 முடிச்சுகள் இட்டு கலசத்தின் அருகே வைத்து லலிதா சஹஸ்ரநாமம் அல்லது அஷ்டலட்சுமி ஸ்தோத்திரம் பாராயணம் செய்தல்.',
      'பூஜை நிறைவில் சுமங்கலிப் பெண்களின் வலது கையில் மஞ்சள் நோன்புக் கயிறு கட்டிக்கொள்ளுதல்.',
    ],
    ritualsEn: [
      'Prepare a clean altar with Kolam and set up the sacred Kalasha filled with rice/water, mango leaves, and coconut.',
      'Place a 9-knotted turmeric thread beside the Kalasha and chant Ashtalakshmi Stotram.',
      'Tie the blessed yellow thread (Nombu Saradu) on the right wrist after Arathi.',
    ],
    traditionalFoodsTa: [
      'கொழுக்கட்டை (இனிப்பு மற்றும் காரம்)',
      'பாசிப்பருப்பு பாயசம், வடை, சுண்டல் மற்றும் சர்க்கரைப் பொங்கல்',
    ],
    traditionalFoodsEn: [
      'Sweet and savory Kozhukattai (steamed rice dumplings)',
      'Moong dal Payasam, Medu Vadai, Sundal, and Sakkarai Pongal',
    ],
    dosTa: [
      'பூஜைக்குத் தாமரை மலர் அல்லது துளசி, மல்லிகைப்பூ வைத்து அமைதியான மனதுடன் வழிபடவும்.',
    ],
    dosEn: [
      'Offer fresh lotus, jasmine, and lamps with calm devotion and hospitality to guests.',
    ],
    dontsTa: [
      'வீட்டிற்கு வரும் சுமங்கலிகளை வெறும் கையுடன் அனுப்பாமல் மஞ்சள்-குங்குமம், பழம் வழங்கி உபசரிக்க வேண்டும்.',
    ],
    dontsEn: [
      'Ensure visiting guests receive traditional Thamboolam (turmeric, kumkum, betel, and fruit).',
    ],
    faqs: [
      {
        questionTa: 'கலசம் வைக்காத குடும்பங்களில் வரலட்சுமி விரதம் இருக்கலாமா?',
        answerTa: 'வழக்கமாகப் பெரியோர்கள் கலசம் வைக்கும் மரபு இல்லாவிட்டால், மகாலட்சுமி திருவுருவப் படத்திற்கு விளக்கேற்றி, பழம் நைவேத்தியம் செய்து வழிபடுவதும் சிறந்தது.',
        questionEn: 'Can families without a Kalasha tradition observe Varalakshmi Vratham?',
        answerEn: 'Yes, offering lamps, flowers, and prasad before a framed Goddess Lakshmi image is completely appropriate.',
      },
    ],
  },

  'krishna-jayanthi': {
    slug: 'krishna-jayanthi',
    nameTa: 'ஸ்ரீ கிருஷ்ண ஜெயந்தி / கோகுலாஷ்டமி (Krishna Jayanthi)',
    nameEn: 'Krishna Jayanthi / Gokulashtami (Lord Krishna’s Advent)',
    subtitleTa: 'ஆவணி மாதத் தேய்பிறை அஷ்டமி — குட்டிக் கண்ணனின் பாதச் சுவடுகளும் நள்ளிரவுப் பூஜையும்',
    subtitleEn: 'Aavani Krishna Paksha Ashtami — Little Krishna Footprints & Midnight Celebrations',
    tamilMonthSeasonTa: 'ஆவணி மாதம் தேய்பிறை அஷ்டமி & ரோகிணி நட்சத்திரம்',
    tamilMonthSeasonEn: 'Aavani Waning Ashtami & Rohini Nakshatra',
    dates: {
      year2026: {
        gregorian: '4 செப்டம்பர் 2026 (வெள்ளி)',
        tamil: `ஆவணி 18, ${getTamilYearForDate('2026-09-04')} ஆண்டு`,
        day: 'கிருஷ்ண ஜெயந்தி / கோகுலாஷ்டமி',
      },
      year2027: {
        gregorian: '24 – 25 ஆகஸ்ட் 2027 (செவ்வாய் / புதன்)',
        tamil: `ஆவணி 7–8, ${getTamilYearForDate('2027-08-25')} ஆண்டு`,
        day: 'கிருஷ்ண ஜெயந்தி (24) & கோகுலாஷ்டமி (25)',
      },
    },
    significanceTa:
      'மகாவிஷ்ணுவின் பத்தாவது அவதாரங்களில் மிகப் பிரியமான ஸ்ரீ கிருஷ்ண பரமாத்மா ஆவணி மாதத் தேய்பிறை அஷ்டமி, ரோகிணி நட்சத்திர நள்ளிரவில் அவதரித்த திருநாளே கிருஷ்ண ஜெயந்தி (கோகுலாஷ்டமி). அதர்மத்தை அழித்து தர்மத்தை நிலைநாட்டவும், பகவத் கீதையின் உன்னத ஞானத்தை உலகிற்கு அருளவும் கண்ணன் பிறந்த நாளாகக் கொண்டாடப்படுகிறது.',
    significanceEn:
      'Krishna Jayanthi celebrates the birth of Lord Krishna at midnight on Ashtami under Rohini star in the month of Aavani. Across Tamil Nadu, homes joyfully welcome "Kutti Kannan" with tiny rice-flour footprints leading from the doorstep to the puja room.',
    celebrationTamilNaduTa:
      'வீட்டு வாசலில் இருந்து பூஜை அறை வரை அரிசி மாவால் குழந்தைக் கண்ணனின் பிஞ்சுக் காலடித் தடங்களை வரைவது தமிழ்நாட்டின் தனித்துவமான அழகிய வழக்கம்! குழந்தைகளுக்குக் கண்ணன் மற்றும் ராதை வேடமிட்டும், தெருக்களில் உறியடி (தஹி ஹண்டி) விளையாட்டும் மகிழ்ச்சியுடன் நடத்தப்படும்.',
    celebrationTamilNaduEn:
      'Drawing tiny rice-flour footprints from the threshold to the altar, dressing toddlers as little Krishna, and neighborhood Uriyadi pot-breaking games define Tamil Nadu’s festive spirit.',
    ritualsTa: [
      'அரிசி மாவு கோலமாவினால் வாசல் முதல் பூஜை மேடை வரை கண்ணன் பாதம் வரைதல்.',
      'மாலை அல்லது நள்ளிரவு 12 மணிக்கு வெண்ணெய், அவல், சீடை, முறுக்கு ஆகியவற்றை நைவேத்தியம் செய்து பஜனை பாடுதல்.',
    ],
    ritualsEn: [
      'Draw tiny rice-paste footprints entering the home toward the puja altar.',
      'Offer fresh butter, beaten rice (Aval), Seedai, and Murukku during twilight or midnight prayers.',
    ],
    traditionalFoodsTa: [
      'உப்பு சீடை, வெல்ல சீடை, தட்டை, கைமுறுக்கு',
      'வெண்ணெய், பால் பாயசம், வெல்ல அவல் மற்றும் நாவற்பழம்',
    ],
    traditionalFoodsEn: [
      'Savory and sweet Seedai, Thattai, and hand-twisted Kai Murukku',
      'Fresh white butter, sweet Aval (poha with jaggery), and jamun fruit',
    ],
    dosTa: [
      'குழந்தைகளுடன் இணைந்து மகிழ்ச்சியாகக் கண்ணன் பாடல்கள் மற்றும் பகவத் கீதை சுலோகங்கள் பாடி வழிபடவும்.',
    ],
    dosEn: [
      'Involve children in drawing footprints and singing joyful Krishna bhajans.',
    ],
    dontsTa: [
      'சீடை தயாரிக்கும்போது வெடிக்காமல் இருக்க அரிசி மாவைச் சரியாகச் சலித்து கவனமாகப் பொரிக்கவும்.',
    ],
    dontsEn: [
      'Sift rice flour thoroughly when frying Seedai to keep kitchen preparation safe.',
    ],
    faqs: [
      {
        questionTa: 'கிருஷ்ண ஜெயந்திக்கும் கோகுலாஷ்டமிக்கும் என்ன வித்தியாசம்?',
        answerTa: 'சில ஆண்டுகளில் ரோகிணி நட்சத்திரமும் அஷ்டமி திதியும் அடுத்தடுத்த நாட்களில் வரும். சைவ-ஸ்மார்த்த மரபில் அஷ்டமி திதிக்கு கோகுலாஷ்டமி எனவும், வைணவப் பாஞ்சராத்ர மரபில் ரோகிணி நட்சத்திரத்திற்கு ஸ்ரீ ஜெயந்தி (கிருஷ்ண ஜெயந்தி) எனவும் கொண்டாடப்படுகிறது.',
        questionEn: 'Why do Krishna Jayanthi and Gokulashtami sometimes fall one day apart?',
        answerEn: 'When Ashtami Tithi and Rohini star occur on consecutive days, Smartha calendars mark Ashtami as Gokulashtami while Pancharatra Vaishnava temples celebrate Rohini as Sri Jayanthi.',
      },
    ],
  },

  'saraswathi-pooja': {
    slug: 'saraswathi-pooja',
    nameTa: 'சரஸ்வதி பூஜை & விஜயதசமி (Saraswathi Pooja & Vijayadasami)',
    nameEn: 'Saraswathi Pooja, Ayudha Pooja & Vijayadasami',
    subtitleTa: 'நவராத்திரி நவமி மற்றும் தசமி — கல்வி, கலை, தொழில் கருவிகளுக்கு நன்றி செலுத்தும் திருவிழா',
    subtitleEn: 'Navaratri Day 9 & 10 — Honoring Books, Tools of Trade, and New Learning',
    tamilMonthSeasonTa: 'புரட்டாசி/ஐப்பசி வளர்பிறை நவமி & தசமி',
    tamilMonthSeasonEn: 'Purattasi/Aippasi Shukla Navami & Dasami',
    dates: {
      year2026: {
        gregorian: '19 – 20 அக்டோபர் 2026 (திங்கள் & செவ்வாய்)',
        tamil: `ஐப்பசி 2–3, ${getTamilYearForDate('2026-10-19')} ஆண்டு`,
        day: 'சரஸ்வதி/ஆயுத பூஜை (19) & விஜயதசமி (20)',
      },
      year2027: {
        gregorian: '8 – 9 அக்டோபர் 2027 (வெள்ளி & சனி)',
        tamil: `புரட்டாசி 21–22, ${getTamilYearForDate('2027-10-08')} ஆண்டு`,
        day: 'சரஸ்வதி/ஆயுத பூஜை (8) & விஜயதசமி (9)',
      },
    },
    significanceTa:
      'நவராத்திரியின் 9-ம் நாளான மகா நவமி அன்று கல்வித் தெய்வமான சரஸ்வதி தேவியையும், நம் வாழ்வாதாரத்திற்கு உதவும் கருவிகள், புத்தகங்கள், வாகனங்கள் மற்றும் இயந்திரங்களையும் சுத்தம் செய்து வழிபடும் "சரஸ்வதி பூஜை மற்றும் ஆயுத பூஜை" கொண்டாடப்படுகிறது. 10-ம் நாளான விஜயதசமி "வெற்றியின் நாள்" ஆகும் — அன்று தொடங்கப்படும் கல்வி, இசை, புதிய தொழில் அனைத்தும் வெற்றி பெறும் என்பது நம்பிக்கை.',
    significanceEn:
      'On Mahanavami, Tamils clean and honor books, musical instruments, computers, vehicles, and workplace tools in gratitude for livelihood and wisdom. The next morning, Vijayadasami (Day 10), marks Vidyarambham—the auspicious start of children’s schooling and new ventures.',
    celebrationTamilNaduTa:
      'வீடுகள், பள்ளிகள், தொழிற்சாலைகள் மற்றும் கடைகளில் வாழைக்கன்று கட்டி, பூசணிக்காய்-எலுமிச்சை திருஷ்டி சுற்றி, கருவிகளுக்குச் சந்தனம்-குங்குமம் வைத்துப் பொரி, கடலை, சுண்டல் நைவேத்தியம் செய்கின்றனர். விஜயதசமி காலை குழந்தைகளுக்கு நெல்லில் "அ" எழுதப் பழக்கும் "வித்யாரம்பம்" கோயில்களில் நடைபெறும்.',
    celebrationTamilNaduEn:
      'Offices, shops, and homes decorate tools with sandalwood paste and flowers, offering puffed rice (Pori) and roasted Bengal gram, while schools welcome new students on Vijayadasami morning.',
    ritualsTa: [
      'நவமி காலை புத்தகங்கள், மடிக்கணினி, வியாபாரக் கருவிகளைத் துடைத்துப் பூஜை மேடையில் அடுக்கி சந்தனம்-குங்குமம் இடுதல்.',
      'மறுநாள் விஜயதசமி காலை புனர் பூஜை செய்த பின்னரே புத்தகங்களையும் கருவிகளையும் எடுத்துப் பயன்படுத்துதல்.',
    ],
    ritualsEn: [
      'Arrange cleaned books and work tools on Navami morning with sandalwood and flowers.',
      'Perform brief morning thanksgiving prayers on Vijayadasami before resuming reading or work.',
    ],
    traditionalFoodsTa: [
      'பொரி, பொட்டுக்கடலை, அவல், வெல்லம் கலந்த நைவேத்தியம்',
      'சர்க்கரைப் பொங்கல், சுண்டல், வாழைப்பழம்',
    ],
    traditionalFoodsEn: [
      'Pori (puffed rice), Pottukadalai (roasted gram), Aval, and jaggery',
      'Sakkarai Pongal and spiced chickpea Sundal',
    ],
    dosTa: [
      'நமது அறிவுக்கும் தொழிலுக்கும் துணைநிற்கும் கருவிகளை மரியாதையுடன் பராமரித்து நன்றி கூறுங்கள்.',
    ],
    dosEn: [
      'Treat study materials and tools of livelihood with care, gratitude, and cleanliness.',
    ],
    dontsTa: [
      'ஆயுத பூஜை அன்று பூஜையில் வைத்த புத்தகங்களையோ கருவிகளையோ மறுநாள் விஜயதசமி பூஜை முடியும் வரை எடுக்கக் கூடாது என்பது மரபு.',
    ],
    dontsEn: [
      'Avoid disturbing books or tools placed on the altar until Vijayadasami morning prayers conclude.',
    ],
    faqs: [
      {
        questionTa: 'விஜயதசமி அன்று எப்போது புதிய தொழில் அல்லது கல்வி தொடங்கலாம்?',
        answerTa: 'விஜயதசமி அன்றைய நாள் முழுவதுமே சுபமானது என்றாலும், காலை 9:00 மணிக்கு முன் அல்லது அன்றைய நல்ல நேரத்தில் வித்யாரம்பம் செய்வது மிகவும் சிறந்தது.',
        questionEn: 'What is the best time for Vidyarambham on Vijayadasami?',
        answerEn: 'While the entire Vijayadasami day is auspicious, early morning (before 9:00 AM) or the day’s Nalla Neram is traditionally preferred.',
      },
    ],
  },

  'vaikunda-ekadashi': {
    slug: 'vaikunda-ekadashi',
    nameTa: 'வைகுண்ட ஏகாதசி (Vaikunda Ekadashi)',
    nameEn: 'Vaikunda Ekadashi (Opening of Paramapada Vasal)',
    subtitleTa: 'மார்கழி வளர்பிறை ஏகாதசி — பெருமாள் ஆலயங்களில் சொர்க்கவாசல் திறப்புத் திருவிழா',
    subtitleEn: 'Margazhi Shukla Ekadashi — Sacred Opening of the Celestial Gateway at Vishnu Temples',
    tamilMonthSeasonTa: 'மார்கழி மாதம் வளர்பிறை ஏகாதசி',
    tamilMonthSeasonEn: 'Margazhi Waxing 11th Lunar Day',
    dates: {
      year2026: {
        gregorian: '20 டிசம்பர் 2026 (ஞாயிறு)',
        tamil: `மார்கழி 5, ${getTamilYearForDate('2026-12-20')} ஆண்டு`,
        day: 'வைகுண்ட ஏகாதசி',
      },
      year2027: {
        gregorian: 'ஜனவரி 2028 (2027-ல் மார்கழி ஏகாதசி இல்லை)',
        tamil: `மார்கழி, ${getTamilYearForDate('2027-12-20')} ஆண்டு (ஜனவரி 2028)`,
        day: 'வைகுண்ட ஏகாதசி (அடுத்த நிகழ்வு: ஜனவரி 2028)',
      },
    },
    significanceTa:
      'வருடத்தில் வரும் 24 ஏகாதசிகளிலும் தலையாயது மார்கழி மாத வளர்பிறையில் வரும் "வைகுண்ட ஏகாதசி" ஆகும். திருவரங்கம் (ஸ்ரீரங்கம்) உள்ளிட்ட அனைத்துப் பெருமாள் கோயில்களிலும் அதிகாலை "பரமபத வாசல்" எனப்படும் சொர்க்கவாசல் திறக்கப்பட்டு, நம்பெருமாள் ரத்தின அங்கி சேவையில் எழுந்தருளிப் பக்தர்களுக்கு அருள்பாலிப்பார்.',
    significanceEn:
      'Celebrated during Margazhi, Vaikunda Ekadashi is the most revered of all 24 annual Ekadashis. At Srirangam and Vishnu temples worldwide, the northern Paramapada Vasal (Gateway to Vaikunda) opens before dawn amidst Divya Prabandham chanting.',
    celebrationTamilNaduTa:
      'ஸ்ரீரங்கம் ரங்கநாதர் கோயிலில் 21 நாட்கள் நடைபெறும் பகல் பத்து-இராப்பத்து உற்சவத்தின் சிகர நாளாக வைகுண்ட ஏகாதசி கொண்டாடப்படுகிறது. பக்தர்கள் இரவு முழுவதும் கண்விழித்து விஷ்ணு சஹஸ்ரநாமம் மற்றும் திருப்பாவை பாடிப் பெருமாளைத் தரிசிக்கின்றனர்.',
    celebrationTamilNaduEn:
      'Srirangam celebrates the 21-day Adhyayana Utsavam (Pagal Pathu & Ira Pathu), where devotees keep night vigil reciting Thiruppavai and Nalayira Divya Prabandham.',
    ritualsTa: [
      'ஏகாதசி நாள் முழுவதும் அரிசி உணவு தவிர்த்துத் துளசி தீர்த்தம், பழங்கள் எடுத்து உபவாசம் இருத்தல்.',
      'அதிகாலை பெருமாள் கோயில் சொர்க்கவாசல் வழியே சென்று பெருமாளைத் தரிசித்தல்.',
      'மறுநாள் துவாதசி காலை அகத்திக்கீரை, நெல்லிக்காய், சுண்டைக்காய் சேர்த்துப் பாரணை முடித்தல்.',
    ],
    ritualsEn: [
      'Abstain from grains on Ekadashi and recite Vishnu Sahasranamam or Thiruppavai.',
      'Pass through the Paramapada Vasal at dawn at a Vishnu temple.',
      'Break the fast on Dwadashi morning with traditional greens and gooseberry.',
    ],
    traditionalFoodsTa: [
      'துளசி தீர்த்தம் & பழங்கள் (விரத நாளில்)',
      'துவாதசி பாரணை: அகத்திக்கீரை, நெல்லிக்காய் பச்சடி, சுண்டைக்காய் குழம்பு',
    ],
    traditionalFoodsEn: [
      'Tulsi water and light fruit during the fast',
      'Dwadashi Parana meal featuring Agathi greens, Amla, and Sundakkai',
    ],
    dosTa: [
      'உபவாச நாளில் கோபம், வீண் பேச்சைத் தவிர்த்து அமைதியான பக்தியுடன் நேரத்தைச் செலவிடுங்கள்.',
    ],
    dosEn: [
      'Spend the day in peaceful prayer, kindness, and simplicity.',
    ],
    dontsTa: [
      'மறுநாள் துவாதசி வேளையில் பகலில் தூங்குவதைத் தவிர்ப்பது பாரம்பரிய விரத விதியாகும்.',
    ],
    dontsEn: [
      'Traditional Ekadashi rules advise against daytime napping on Dwadashi morning after Parana.',
    ],
    faqs: [
      {
        questionTa: '2027-ம் ஆண்டில் வைகுண்ட ஏகாதசி ஏன் டிசம்பரில் வரவில்லை?',
        answerTa: '2026-ல் ஜனவரி (2025-26 மார்கழி) மற்றும் டிசம்பர் 20 (2026 மார்கழி) என இருமுறை மார்கழி ஏகாதசி வந்ததால், அடுத்த மார்கழி வளர்பிறை ஏகாதசி 2028 ஜனவரி மாதத்தில் அமைகிறது.',
        questionEn: 'Why is there no Vaikunda Ekadashi in December 2027?',
        answerEn: 'Because lunar cycles shift relative to the Gregorian calendar, the Margazhi Shukla Ekadashi for the 2027–28 cycle falls in January 2028.',
      },
    ],
  },

  'arudra-darshan': {
    slug: 'arudra-darshan',
    nameTa: 'ஆருத்ரா தரிசனம் / திருவாதிரை (Arudra Darshan)',
    nameEn: 'Arudra Darshan (Cosmic Dance of Lord Nataraja)',
    subtitleTa: 'மார்கழி பௌர்ணமி & திருவாதிரை நட்சத்திரம் — சிதம்பரம் நடராஜர் மகா அபிஷேகம் & திருவாதிரை களி',
    subtitleEn: 'Margazhi Full Moon & Thiruvathirai Star — Chidambaram Nataraja Abhishekam & Kali Offering',
    tamilMonthSeasonTa: 'மார்கழி மாதம் திருவாதிரை நட்சத்திரம் & பௌர்ணமி',
    tamilMonthSeasonEn: 'Margazhi Thiruvathirai Nakshatra & Pournami',
    dates: {
      year2026: {
        gregorian: '3 ஜனவரி 2026 & 24 டிசம்பர் 2026',
        tamil: `மார்கழி 19 (${getTamilYearForDate('2026-01-03')}) & மார்கழி 9 (${getTamilYearForDate('2026-12-24')})`,
        day: 'ஆருத்ரா தரிசனம்',
      },
      year2027: {
        gregorian: 'ஜனவரி 2028 (அடுத்த மார்கழி திருவாதிரை)',
        tamil: `மார்கழி, ${getTamilYearForDate('2027-12-24')} ஆண்டு (ஜனவரி 2028)`,
        day: 'ஆருத்ரா தரிசனம் (அடுத்த நிகழ்வு: ஜனவரி 2028)',
      },
    },
    significanceTa:
      'சிவபெருமானின் நட்சத்திரமான திருவாதிரையும் (ஆருத்ரா) மார்கழி மாதப் பௌர்ணமியும் இணையும் நன்னாள் "ஆருத்ரா தரிசனம்" ஆகும். பஞ்ச சபைகளில் முதன்மையான சிதம்பரம் பொன்னம்பலத்தில் ஸ்ரீ நடராஜப் பெருமானுக்கும் சிவகாமசுந்தரி அம்மனுக்கும் நடைபெறும் ஆறு முக்கிய அபிஷேகங்களில் இதுவே தலையாயதாகும். சேந்தனார் என்ற ஏழை பக்தரின் அன்பிற்காக நடராஜர் திருவாதிரை அன்று களி அமுது ஏற்ற வரலாறு இத்திருவிழாவின் உயிர்நாடியாகும்.',
    significanceEn:
      'Arudra Darshan celebrates Lord Shiva as Cosmic Dancer Nataraja on the Full Moon aligned with Thiruvathirai star in Margazhi. It commemorates the devotion of Saint Sendanar, whose humble offering of Sweet Kali was joyfully accepted by Lord Nataraja.',
    celebrationTamilNaduTa:
      'சிதம்பரம், உத்திரகோசமங்கை (மரகத நடராஜர்), மதுரை வெள்ளி அம்பலம், திருவாலங்காடு உள்ளிட்ட அனைத்து சிவாலயங்களிலும் அதிகாலை மகா அபிஷேகமும் தேரோட்டமும் நடைபெறும். தமிழக இல்லங்களில் மார்கழி அதிகாலையில் திருவெம்பாவை பாடி, "திருவாதிரை களி" மற்றும் "ஏழுகறி கூட்டு" சமைத்து இறைவனுக்குப் படைக்கப்படும்.',
    celebrationTamilNaduEn:
      'Chidambaram, Uthirakosamangai, and Madurai temples host grand pre-dawn Nataraja Abhishekam and car processions, while homes cook iconic Thiruvathirai Kali and 7-vegetable Kootu.',
    ritualsTa: [
      'மார்கழி திருவாதிரை அதிகாலை குளித்து, மாணிக்கவாசகரின் திருவெம்பாவை பாடல்களைப் பாடி சிவபெருமானை வழிபடுதல்.',
      'பச்சரிசி, பாசிப்பருப்பு, வெல்லம் கலந்த திருவாதிரை களியையும், 7 காய்கறிகள் சேர்ந்த கூட்டுப் பொரியலையும் நைவேத்தியம் செய்தல்.',
    ],
    ritualsEn: [
      'Recite Manickavasagar’s Thiruvempavai hymns at dawn during Margazhi.',
      'Prepare and offer sweet Thiruvathirai Kali alongside seven-vegetable Thalagam Kootu.',
    ],
    traditionalFoodsTa: [
      'திருவாதிரை களி (பச்சரிசி, பாசிப்பருப்பு, வெல்லம், நெய், தேங்காய்)',
      'ஏழுகறி கூட்டு / தளகம் (சேனைக்கிழங்கு, சர்க்கரைவள்ளிக்கிழங்கு, பூசணி, அவரை, வாழைக்காய் உள்ளிட்ட 7 காய்கறிகள்)',
    ],
    traditionalFoodsEn: [
      'Thiruvathirai Kali (sweet roasted rice-lentil jaggery pudding with ghee & coconut)',
      'Ezhu-Kari Kootu (7-vegetable winter harvest stew)',
    ],
    dosTa: [
      'மார்கழி அதிகாலையில் திருப்பாவை மற்றும் திருவெம்பாவை பாடி வழிபடுவது உடல்-மன உற்சாகத்தைத் தரும்.',
    ],
    dosEn: [
      'Chanting Thiruvempavai at dawn brings peaceful mindfulness in the cool Margazhi morning.',
    ],
    dontsTa: [
      'நைவேத்தியம் செய்யும் முன் திருவாதிரை களியை ருசி பார்க்காமல் இறைவனுக்குப் படைத்த பின்னரே குடும்பத்துடன் உண்ண வேண்டும்.',
    ],
    dontsEn: [
      'Offer the freshly prepared Kali to the altar before serving the family.',
    ],
    faqs: [
      {
        questionTa: 'ஆருத்ரா தரிசனத்தில் ஏன் 7 காய்கறி கூட்டு (தளகம்) சமைக்கப்படுகிறது?',
        answerTa: 'மார்கழி குளிர்காலத்தில் பூமியில் விளையும் கிழங்குகள் மற்றும் சத்தான 7 வகை காய்கறிகளைச் சேர்த்து உண்பது உடலுக்கு நோய் எதிர்ப்பு சக்தியையும் கதகதப்பையும் தரும் என்ற தமிழர் உணவு மருத்துவ அறிவியலும் பக்தியும் இணைந்த மரபு இது.',
        questionEn: 'Why is 7-vegetable Kootu paired with Sweet Kali on Arudra Darshan?',
        answerEn: 'Combining seven seasonal winter vegetables and tubers balances the sweetness of Kali while providing warmth and immunity during cool Margazhi weather.',
      },
    ],
  },
};
