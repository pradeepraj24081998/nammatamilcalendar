import { CalendarDay, Locale } from './types';

// ============================================================================
// 1. TAMIL -> ENGLISH TRANSLATION & CLEANUP MAPS
// ============================================================================

const TAMIL_MONTHS_EN: Record<string, string> = {
  'சித்திரை': 'Chithirai',
  'வைகாசி': 'Vaikasi',
  'ஆனி': 'Aani',
  'ஆடி': 'Aadi',
  'ஆவணி': 'Avani',
  'புரட்டாசி': 'Purattasi',
  'ஐப்பசி': 'Aippasi',
  'கார்த்திகை': 'Karthigai',
  'மார்கழி': 'Margazhi',
  'தை': 'Thai',
  'மாசி': 'Masi',
  'பங்குனி': 'Panguni',
};

const TAMIL_YEARS_EN: Record<string, string> = {
  'விசுவாவசு': 'Visuvavasu',
  'பராபவ': 'Parabhava',
  'பிலவங்க': 'Plavanga',
  'பிலவ': 'Pilava',
  'சுபகிருது': 'Subhakruthu',
};

const TITHI_EN: Record<string, string> = {
  'பிரதமை': 'Prathamai (1st Lunar Day)',
  'துவிதியை': 'Dwitiya (2nd Lunar Day)',
  'திருதியை': 'Tritiya (3rd Lunar Day)',
  'திரிதியை': 'Tritiya (3rd Lunar Day)',
  'சதுர்த்தி': 'Chaturthi (4th Lunar Day)',
  'பஞ்சமி': 'Panchami (5th Lunar Day)',
  'சஷ்டி': 'Sashti (6th Lunar Day)',
  'ஷஷ்டி': 'Sashti (6th Lunar Day)',
  'சப்தமி': 'Saptami (7th Lunar Day)',
  'ஸப்தமி': 'Saptami (7th Lunar Day)',
  'அஷ்டமி': 'Ashtami (8th Lunar Day)',
  'நவமி': 'Navami (9th Lunar Day)',
  'தசமி': 'Dasami (10th Lunar Day)',
  'ஏகாதசி': 'Ekadashi (11th Lunar Day)',
  'துவாதசி': 'Dwadashi (12th Lunar Day)',
  'திரயோதசி': 'Trayodashi (13th Lunar Day)',
  'சதுர்த்தசி': 'Chaturdashi (14th Lunar Day)',
  'பௌர்ணமி': 'Pournami (Full Moon)',
  'அமாவாசை': 'Amavasai (New Moon)',
  'அமவாசை': 'Amavasai (New Moon)',
};

const NAKSHATRA_MAP: Array<{ ta: string; en: string; rulerTa: string; rulerEn: string }> = [
  { ta: 'அசுவினி', en: 'Ashwini', rulerTa: 'கேது', rulerEn: 'Ketu' },
  { ta: 'பரணி', en: 'Bharani', rulerTa: 'சுக்கிரன்', rulerEn: 'Venus' },
  { ta: 'கார்த்திகை', en: 'Krittika', rulerTa: 'சூரியன்', rulerEn: 'Sun' },
  { ta: 'ரோகிணி', en: 'Rohini', rulerTa: 'சந்திரன்', rulerEn: 'Moon' },
  { ta: 'மிருகசீரிஷம்', en: 'Mrigashirsha', rulerTa: 'செவ்வாய்', rulerEn: 'Mars' },
  { ta: 'திருவாதிரை', en: 'Thiruvathirai (Ardra)', rulerTa: 'ராகு', rulerEn: 'Rahu' },
  { ta: 'புனர்பூசம்', en: 'Punarpoosam (Punarvasu)', rulerTa: 'குரு', rulerEn: 'Jupiter' },
  { ta: 'பூசம்', en: 'Poosam (Pushya)', rulerTa: 'சனி', rulerEn: 'Saturn' },
  { ta: 'ஆயில்யம்', en: 'Ayilyam (Ashlesha)', rulerTa: 'புதன்', rulerEn: 'Mercury' },
  { ta: 'மகம்', en: 'Magam (Magha)', rulerTa: 'கேது', rulerEn: 'Ketu' },
  { ta: 'பூரம்', en: 'Pooram (Purva Phalguni)', rulerTa: 'சுக்கிரன்', rulerEn: 'Venus' },
  { ta: 'உத்திரம்', en: 'Uthiram (Uttara Phalguni)', rulerTa: 'சூரியன்', rulerEn: 'Sun' },
  { ta: 'ஹஸ்தம்', en: 'Hastham (Hasta)', rulerTa: 'சந்திரன்', rulerEn: 'Moon' },
  { ta: 'சித்திரை', en: 'Chithirai (Chitra)', rulerTa: 'செவ்வாய்', rulerEn: 'Mars' },
  { ta: 'சுவாதி', en: 'Swathi', rulerTa: 'ராகு', rulerEn: 'Rahu' },
  { ta: 'விசாகம்', en: 'Visakam (Vishakha)', rulerTa: 'குரு', rulerEn: 'Jupiter' },
  { ta: 'அனுஷம்', en: 'Anusham (Anuradha)', rulerTa: 'சனி', rulerEn: 'Saturn' },
  { ta: 'கேட்டை', en: 'Kettai (Jyeshtha)', rulerTa: 'புதன்', rulerEn: 'Mercury' },
  { ta: 'மூலம்', en: 'Moolam (Mula)', rulerTa: 'கேது', rulerEn: 'Ketu' },
  { ta: 'பூராடம்', en: 'Pooradam (Purva Ashadha)', rulerTa: 'சுக்கிரன்', rulerEn: 'Venus' },
  { ta: 'உத்திராடம்', en: 'Uthiradam (Uttara Ashadha)', rulerTa: 'சூரியன்', rulerEn: 'Sun' },
  { ta: 'திருவோணம்', en: 'Thiruvonam (Shravana)', rulerTa: 'சந்திரன்', rulerEn: 'Moon' },
  { ta: 'அவிட்டம்', en: 'Avittam (Dhanishta)', rulerTa: 'செவ்வாய்', rulerEn: 'Mars' },
  { ta: 'சதயம்', en: 'Sathayam (Shatabhisha)', rulerTa: 'ராகு', rulerEn: 'Rahu' },
  { ta: 'பூரட்டாதி', en: 'Poorattathi (Purva Bhadrapada)', rulerTa: 'குரு', rulerEn: 'Jupiter' },
  { ta: 'உத்திரட்டாதி', en: 'Uthirattathi (Uttara Bhadrapada)', rulerTa: 'சனி', rulerEn: 'Saturn' },
  { ta: 'ரேவதி', en: 'Revathi', rulerTa: 'புதன்', rulerEn: 'Mercury' },
];

const NAKSHATRA_ALIASES: Record<string, string> = {
  'அஸ்வினி': 'Ashwini',
  'கிருத்திகை': 'Krittika',
  'மிருகசீரிடம்': 'Mrigashirsha',
  'அஸ்தம்': 'Hastham',
  'சுவாதி': 'Swathi',
  'ஸ்வாதி': 'Swathi',
  'பூராட்டாதி': 'Poorattathi',
};

const YOGAM_EN: Record<string, string> = {
  'சித்த': 'Siddha Yogam (Auspicious)',
  'அமிர்த': 'Amrita Yogam (Highly Auspicious)',
  'மரண': 'Marana Yogam (Exercise Caution)',
  'சித்த, அமிர்த': 'Siddha & Amrita Yogam',
  'சித்த, மரண': 'Siddha followed by Marana Yogam',
  'அமிர்த, மரண': 'Amrita followed by Marana Yogam',
  'மரண, சித்த': 'Marana followed by Siddha Yogam',
  'மரண, அமிர்த': 'Marana followed by Amrita Yogam',
  'அமிர்த, சித்த': 'Amrita & Siddha Yogam',
};

const NAAL_VAGAI_EN: Record<string, string> = {
  'மேல் நோக்கு நாள்': 'Mel Nokku Naal (Upward-Facing Day)',
  'கீழ் நோக்கு நாள்': 'Keezh Nokku Naal (Downward-Facing Day)',
  'சம நோக்கு நாள்': 'Sama Nokku Naal (Balanced / Neutral Day)',
};

const SOOLAM_EN: Record<string, string> = {
  'கிழக்கு (East)': 'East (Avoid Eastward Travel)',
  'மேற்கு (West)': 'West (Avoid Westward Travel)',
  'வடக்கு (North)': 'North (Avoid Northward Travel)',
  'தெற்கு (South)': 'South (Avoid Southward Travel)',
  'கிழக்கு': 'East',
  'மேற்கு': 'West',
  'வடக்கு': 'North',
  'தெற்கு': 'South',
};

const PARIGARAM_EN: Record<string, string> = {
  'தயிர் (Curd)': 'Curd (Consume Curd Before Travel)',
  'பால் (Milk)': 'Milk (Consume Milk Before Travel)',
  'தைலம் (Oil)': 'Sesame Oil (Apply Tilak/Oil Remedy)',
  'வெல்லம் (Jaggery)': 'Jaggery (Consume Jaggery Before Travel)',
  'தயிர்': 'Curd',
  'பால்': 'Milk',
  'தைலம்': 'Oil',
  'வெல்லம்': 'Jaggery',
};

const AUSPICIOUS_TERM_EN: Record<string, string> = {
  'வளர்பிறை பிரதோஷம்': 'Valarpirai Pradosham (Shukla Paksha)',
  'தேய்பிறை பிரதோஷம்': 'Theypirai Pradosham (Krishna Paksha)',
  'பௌர்ணமி': 'Pournami (Full Moon)',
  'அமாவாசை': 'Amavasai (New Moon)',
  'சங்கடஹர சதுர்த்தி': 'Sankatahara Chaturthi',
  'சதுர்த்தி': 'Chaturthi',
  'சஷ்டி': 'Sashti',
  'சஷ்டி விரதம்': 'Sashti Viratham',
  'அஷ்டமி': 'Ashtami',
  'நவமி': 'Navami',
  'ஏகாதசி': 'Ekadashi Fasting Day',
  'சிவராத்திரி': 'Masik Shivaratri',
  'திருவோணம் விரதம்': 'Thiruvonam Viratham',
  'கிருத்திகை': 'Krithigai Star Fasting',
  'சுப தினம்': 'Regular Auspicious Day',
};

const FESTIVAL_PHRASE_EN: Record<string, string> = {
  'ஆங்கில புத்தாண்டு': "English New Year's Day",
  'ஆங்கிலப் புத்தாண்டு': "English New Year's Day",
  'பௌர்ணமி கிரிவலம்': 'Pournami Girivalam (Tiruvannamalai)',
  'ஆருத்ரா தரிசனம்': 'Arudra Darisanam',
  'கூடாரவல்லி': 'Koodaravalli (Margazhi)',
  'கெர்போட்ட நிவர்த்தி': 'Garbhotam Completion',
  'கெர்போட்ட ஆரம்பம்': 'Garbhotam Begins',
  'போகிப் பண்டிகை': 'Bhogi Festival',
  'போகி பண்டிகை': 'Bhogi Festival',
  'தைப்பொங்கல்': 'Thai Pongal Harvest Festival',
  'தைப் பொங்கல்': 'Thai Pongal Harvest Festival',
  'மாட்டுப் பொங்கல்': 'Mattu Pongal',
  'திருவள்ளுவர் தினம்': 'Thiruvalluvar Day',
  'காணும் பொங்கல்': 'Kaanum Pongal',
  'உழவர் திருநாள்': 'Uzhavar Thirunal (Farmers Day)',
  'தை அமாவாசை': 'Thai Amavasai',
  'தை அமவாசை': 'Thai Amavasai',
  'ரதசப்தமி': 'Ratha Saptami',
  'ரத ஸப்தமி': 'Ratha Saptami',
  'குடியரசு தினம்': 'Republic Day of India',
  'தை கிருத்திகை': 'Thai Krithigai',
  'தைப்பூசம்': 'Thai Poosam',
  'தைப் பூசம்': 'Thai Poosam',
  'வசந்த பஞ்சமி': 'Vasantha Panchami',
  'தேவமாதா பரிசுத்தரான திருநாள்': 'Presentation of the Lord',
  'சனி மஹாப்பிரதோஷம்': 'Sani Maha Pradosham',
  'மஹா சிவராத்திரி': 'Maha Shivaratri',
  'மஹாசிவராத்திரி': 'Maha Shivaratri',
  'ஆஷ் வெனஸ்டே': 'Ash Wednesday',
  'ரம்ஜான் முதல் தேதி': 'Ramadan Begins',
  'மாசிமகம்': 'Masi Magam',
  'மாசி மகம்': 'Masi Magam',
  'ஹோலிப் பண்டிகை': 'Holi Festival',
  'ஹோலி பண்டிகை': 'Holi Festival',
  'காரடையான் நோன்பு': 'Karadayan Nombu',
  'லைலத்துல் கதர்': 'Laylat al-Qadr',
  'தெலுங்கு வருடப்பிறப்பு': 'Ugadi (Telugu New Year)',
  'தெலுங்கு வருடப் பிறப்பு': 'Ugadi (Telugu New Year)',
  'பாம் ஸன்டே': 'Palm Sunday',
  'ரம்ஜான் பண்டிகை': 'Eid-ul-Fitr (Ramzan)',
  'ஸ்ரீராமநவமி': 'Sri Rama Navami',
  'ராம நவமி': 'Sri Rama Navami',
  'மகாவீர் ஜெயந்தி': 'Mahavir Jayanti',
  'வங்கி முழு வருட கணக்கு முடிவு': 'Bank Annual Closing Day',
  'பங்குனி உத்திரம்': 'Panguni Uthiram',
  'பெரிய வியாழன்': 'Maundy Thursday',
  'புனித வெள்ளி': 'Good Friday',
  'ஈஸ்டர்': 'Easter Sunday',
  'ஈஸ்டர் ஸன்டே': 'Easter Sunday',
  'தமிழ் வருடப்பிறப்பு': 'Tamil New Year (Puthandu)',
  'தமிழ் வருடப்பிறப்ப்': 'Tamil New Year (Puthandu)',
  'தமிழ் புத்தாண்டு': 'Tamil New Year (Puthandu)',
  'அக்ஷய திரிதியை': 'Akshaya Tritiya',
  'அட்சய திரிதியை': 'Akshaya Tritiya',
  'ஸ்ரீமத் சங்கரஜெயந்தி': 'Adi Shankaracharya Jayanti',
  'சங்கர ஜயந்தி': 'Adi Shankaracharya Jayanti',
  'ஆதி சங்கரர் ஜெயந்தி': 'Adi Shankaracharya Jayanti',
  'ராமானுஜர் ஜெயந்தி': 'Sri Ramanujar Jayanti',
  'மீனாட்சி திருக்கல்யாணம்': 'Madurai Meenakshi Thirukalyanam',
  'கள்ளழகர் எதிர்ஸேவை': 'Kallazhagar Ethirsevai',
  'மே தினம்': 'May Day (Labour Day)',
  'சித்ரா பௌர்ணமி': 'Chitra Pournami',
  'ஸ்ரீகள்ளழகர் வைகை எழுந்தருளல': 'Kallazhagar Vaigai River Entry',
  'ஸ்ரீகள்ளழகர் வைகை எழுந்தருளல்': 'Kallazhagar Vaigai River Entry',
  'அக்னி நட்சத்திரம் ஆரம்பம்': 'Agni Nakshatram Begins',
  'அக்னி நட்சத்திரம் துவக்கம்': 'Agni Nakshatram Begins',
  'அக்னி நட்சத்திரம் நிறைவு': 'Agni Nakshatram Ends',
  'அக்னி நட்சத்திரம் முடிவு': 'Agni Nakshatram Ends',
  'பக்ரீத் பண்டிகை': 'Bakrid (Eid al-Adha)',
  'நரசிம்ம ஜெயந்தி': 'Narasimha Jayanti',
  'வைகாசி விசாகம்': 'Vaikasi Visakam',
  'புத்த பூர்ணிமா': 'Buddha Purnima',
  'ஹிஜிரி வருடப்பிறப்பு': 'Islamic Hijri New Year',
  'ஹிஜிரி வருடப் பிறப்பு': 'Islamic Hijri New Year',
  'ஆனி உத்திர தரிசனம்': 'Aani Thirumanjanam (Uthira Darisanam)',
  'மொஹரம் பண்டிகை': 'Muharram',
  'தேவமாதா காட்சியருளிய நாள்': 'Feast of Our Lady of Mount Carmel',
  'சங்கரன்கோவில் தபசு': 'Sankarankoil Aadi Thapasu',
  'ஆடிப்பெருக்கு': 'Aadi Perukku (Aadi 18)',
  'ஆடிப்பெருக்கு விழா': 'Aadi Perukku (Aadi 18)',
  'ஆடி கிருத்திகை': 'Aadi Krithigai',
  'ஆடி அமாவாசை': 'Aadi Amavasai',
  'ஆடிப்பூரம்': 'Aadi Pooram',
  'ஆடிப் பூரம்': 'Aadi Pooram',
  'திருஆடிப்பூரம்': 'Aadi Pooram',
  'சுதந்திர தினம்': 'Indian Independence Day',
  'நாக சதுர்த்தி': 'Naga Chaturthi',
  'நாக பஞ்சமி': 'Naga Panchami',
  'கருட பஞ்சமி': 'Garuda Panchami',
  'கெருட பஞ்சமி': 'Garuda Panchami',
  'வரலட்சுமி விரதம்': 'Varalakshmi Vratham',
  'ஸ்ரீவரலட்சுமி விரதம்': 'Varalakshmi Vratham',
  'ஓணம் பண்டிகை': 'Onam Festival',
  'மிலாடி நபி': 'Milad-un-Nabi',
  'மீலாது நபி': 'Milad-un-Nabi',
  'ஆவணி அவிட்டம்': 'Avani Avittam',
  'ஸ்ரீகாயத்ரி ஜெபம்': 'Gayatri Japam',
  'மஹா சங்கடஹர சதுர்த்தி': 'Maha Sankatahara Chaturthi',
  'ஸ்ரீமஹா சங்கடஹர சதுர்த்தி': 'Maha Sankatahara Chaturthi',
  'பலராம ஜெயந்தி': 'Balarama Jayanti',
  'கிருஷ்ண ஜெயந்தி': 'Krishna Jayanthi',
  'கோகுலாஷ்டமி': 'Gokulashtami (Janmashtami)',
  'தேவமாதா பிறந்த நாள்': 'Nativity of the Blessed Virgin Mary',
  'விநாயகர் சதுர்த்தி': 'Vinayagar Chaturthi',
  'ஸ்ரீவிநாயகர் சதுர்த்தி': 'Vinayagar Chaturthi',
  'மஹாளய பட்சம் ஆரம்பம்': 'Mahalaya Paksha Begins',
  'மஹாளய பட்சாரம்பம்': 'Mahalaya Paksha Begins',
  'மஹாபரணி': 'Maha Bharani',
  'காந்தி ஜெயந்தி': 'Gandhi Jayanti',
  'மஹாளய அமாவாசை': 'Mahalaya Amavasai',
  'மஹாளய அமவாஸ்யை': 'Mahalaya Amavasai',
  'நவராத்திரி ஆரம்பம்': 'Navaratri Begins',
  'நவராத்திரி துவக்கம்': 'Navaratri Begins',
  'சரஸ்வதி பூஜை': 'Saraswathi Pooja',
  'ஆயுத பூஜை': 'Ayudha Pooja',
  'விஜய தசமி': 'Vijayadasami',
  'விஜயா தசமி': 'Vijayadasami',
  'தீபாவளி பண்டிகை': 'Deepavali Festival',
  'கேதார கௌரி விரதம்': 'Kedara Gowri Vratham',
  'கந்த சஷ்டி விரதம் ஆரம்பம்': 'Kanda Sashti Fasting Begins',
  'கந்த ஷஷ்டி துவக்கம்': 'Kanda Sashti Fasting Begins',
  'கந்த சஷ்டி': 'Kanda Sashti',
  'சூரசம்ஹாரம்': 'Soorasamharam',
  'துளசி கல்யாணம்': 'Tulasi Vivah (Kalyanam)',
  'திருக்கார்த்திகை தீபம்': 'Thirukarthigai Deepam',
  'கார்த்திகை தீபம்': 'Karthigai Deepam',
  'பாஞ்சராத்திரதீபம்': 'Pancharatra Deepam',
  'தேவமாதா கருவுற்ற நாள்': 'Feast of the Immaculate Conception',
  'கால பைரவர் அஷ்டமி': 'Kala Bhairava Ashtami',
  'வைகுண்ட ஏகாதசி': 'Vaikunta Ekadashi',
  'கிறிஸ்துமஸ்': 'Christmas',
  'கிறிஸ்துமஸ் பண்டிகை': 'Christmas',
  'ஸ்ரீஅனுமந் ஜெயந்தி': 'Hanuman Jayanti',
  'அனுமன் ஜெயந்தி': 'Hanuman Jayanti',
  'கரி நாள்': 'Kari Naal (Inauspicious Day)',
  'வாஸ்து நாள்': 'Vasthu Day (Auspicious for Construction)',
  'சுவாமி விவேகானந்தர் பிறந்தநாள்': 'Swami Vivekananda Jayanti',
  'சுபாஷ் சந்திர போஸ் பிறந்தநாள்': 'Netaji Subhas Chandra Bose Jayanti',
  'உலக மகளிர் தினம்': "International Women's Day",
  'டாக்டர் அம்பேத்கர் பிறந்த நாள்': 'Dr. B.R. Ambedkar Jayanti',
  'ஆசிரியர் தினம்': "Teachers' Day",
  'டாக்டர். அப்துல் கலாம் பிறந்தநாள்': 'Dr. A.P.J. Abdul Kalam Birthday',
  'அன்னாபிஷேகப் பெருவிழா': 'Aippasi Annabhishekam',
  'குழந்தைகள் தினம்': "Children's Day",
};

const TYPO_CLEANUPS: Array<[RegExp, string]> = [
  [/தமிழ் வருடப்பிறப்ப்/g, 'தமிழ் வருடப்பிறப்பு'],
  [/ஸ்ரீகள்ளழகர் வைகை எழுந்தருளல(?!்)/g, 'ஸ்ரீகள்ளழகர் வைகை எழுந்தருளல்'],
  [/அமவாசை/g, 'அமாவாசை'],
  [/அமவாஸ்யை/g, 'அமாவாசை'],
];

/**
 * Normalizes and deduplicates comma-separated festival or observance strings.
 */
export function cleanCalendarText(raw?: string): string {
  if (!raw) return '';
  let text = raw.trim();
  for (const [pattern, replacement] of TYPO_CLEANUPS) {
    text = text.replace(pattern, replacement);
  }
  const parts = text
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);

  // Deduplicate exact matches and near-duplicate spacing variations
  const seen = new Set<string>();
  const unique: string[] = [];
  for (const part of parts) {
    const key = part.replace(/\s+/g, '').replace(/ப்/g, 'ப');
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(part);
    }
  }
  return unique.join(', ');
}

export function translateTamilMonth(month: string, locale: Locale): string {
  if (locale === 'ta') return month;
  return TAMIL_MONTHS_EN[month.trim()] || month;
}

export function translateTamilYear(year: string, locale: Locale): string {
  if (locale === 'ta') return year;
  return TAMIL_YEARS_EN[year.trim()] || year;
}

export function translateYogam(yogam: string, locale: Locale): string {
  if (!yogam) return locale === 'ta' ? 'சித்த' : 'Siddha Yogam';
  if (locale === 'ta') return `${yogam} யோகம்`;
  return YOGAM_EN[yogam.trim()] || `${yogam} Yogam`;
}

export function translatePirai(pirai: string | undefined, locale: Locale): string {
  const isTheypirai = pirai === 'T' || (pirai && pirai.includes('தேய்பிறை'));
  if (locale === 'ta') return isTheypirai ? 'தேய்பிறை' : 'வளர்பிறை';
  return isTheypirai ? 'Theypirai (Waning Moon)' : 'Valarpirai (Waxing Moon)';
}

export function translateNaalVagai(val: string, locale: Locale): string {
  if (locale === 'ta') return val;
  return NAAL_VAGAI_EN[val] || val;
}

export function translateSoolam(val: string, locale: Locale): string {
  if (locale === 'ta') return val;
  return SOOLAM_EN[val] || val;
}

export function translateParigaram(val: string, locale: Locale): string {
  if (locale === 'ta') return val;
  return PARIGARAM_EN[val] || val;
}

/**
 * Translates Tithi / Nakshatra strings like "இன்று இரவு 09:48 வரை ரோகிணி பின்பு மிருகசீரிஷம்"
 */
export function translatePanchangamPhrase(raw: string, locale: Locale): string {
  if (!raw) return '';
  if (locale === 'ta') return raw;

  let out = raw;
  const timePhrases: Array<[RegExp, string]> = [
    [/இன்று அதிகாலை/g, 'Early morning today until'],
    [/இன்று காலை/g, 'Morning today until'],
    [/இன்று நண்பகல்/g, 'Midday today until'],
    [/இன்று மதியம்/g, 'Afternoon today until'],
    [/இன்று மாலை/g, 'Evening today until'],
    [/இன்று இரவு/g, 'Night today until'],
    [/நாளை அதிகாலை/g, 'Early morning tomorrow until'],
    [/நாளை காலை/g, 'Tomorrow morning until'],
    [/பின்பு/g, '→ then'],
    [/வரை/g, '—'],
    [/முழுவதும்/g, '(Full Day)'],
    [/இல்லை/g, 'None today'],
    [/மற்றும்/g, '&'],
  ];

  for (const [re, rep] of timePhrases) {
    out = out.replace(re, rep);
  }

  for (const [ta, en] of Object.entries(TITHI_EN)) {
    out = out.replace(new RegExp(ta, 'g'), en.split(' (')[0]);
  }
  for (const n of NAKSHATRA_MAP) {
    out = out.replace(new RegExp(n.ta, 'g'), n.en.split(' (')[0]);
  }
  for (const [ta, en] of Object.entries(NAKSHATRA_ALIASES)) {
    out = out.replace(new RegExp(ta, 'g'), en);
  }

  // Clean extra spaces
  return out.replace(/\s+/g, ' ').trim();
}

export function translateObservanceList(raw: string | undefined, locale: Locale): string {
  const cleaned = cleanCalendarText(raw);
  if (!cleaned) return '';
  if (locale === 'ta') return cleaned;

  const parts = cleaned.split(',').map((p) => p.trim()).filter(Boolean);
  const translated = parts.map((p) => FESTIVAL_PHRASE_EN[p] || AUSPICIOUS_TERM_EN[p] || p);
  return Array.from(new Set(translated)).join(', ');
}

// ============================================================================
// 2. RASI PALAN TRANSLATION & PRACTICAL DAILY GUIDANCE
// ============================================================================

export interface RasiInsight {
  word: string;
  tone: 'auspicious' | 'neutral' | 'caution';
  guidance: string;
}

interface RasiWordEntry {
  en: string;
  tone: 'auspicious' | 'neutral' | 'caution';
  taDesc: string;
  enDesc: string;
}

const RASI_WORD_DICT: Record<string, RasiWordEntry> = {
  'நலம்': { en: 'Well-being', tone: 'auspicious', taDesc: 'உடல் ஆரோக்கியமும் மன மகிழ்ச்சியும் சிறப்பாக இருக்கும்.', enDesc: 'Good health, comfort, and steady vitality throughout the day.' },
  'இலாபம்': { en: 'Profit', tone: 'auspicious', taDesc: 'வணிகம் மற்றும் முதலீடுகளில் எதிர்பார்த்த லாபம் கிடைக்கும்.', enDesc: 'Favorable gains in business, trade, and financial dealings.' },
  'சாந்தம்': { en: 'Peacefulness', tone: 'auspicious', taDesc: 'குடும்பத்தில் அமைதியும் மன நிம்மதியும் நிலவும்.', enDesc: 'Calm mindset and harmonious interactions at home and work.' },
  'போட்டி': { en: 'Competition', tone: 'neutral', taDesc: 'பணியில் போட்டி இருந்தாலும் முயற்சியால் சமாளிப்பீர்கள்.', enDesc: 'Mild competition at work; steady effort keeps you ahead.' },
  'நட்பு': { en: 'Friendship', tone: 'auspicious', taDesc: 'நண்பர்கள் மற்றும் சக ஊழியர்களின் ஒத்துழைப்பு கிடைக்கும்.', enDesc: 'Warm support from friends, peers, and trusted allies.' },
  'ஆதரவு': { en: 'Support', tone: 'auspicious', taDesc: 'மேலதிகாரிகள் மற்றும் குடும்பத்தினரின் ஆதரவு கிடைக்கும்.', enDesc: 'Helpful backing from elders, mentors, or colleagues.' },
  'சலனம்': { en: 'Restlessness', tone: 'caution', taDesc: 'மனக் குழப்பத்தைத் தவிர்த்து நிதானமாக முடிவெடுக்கவும்.', enDesc: 'Avoid hasty choices; pause and stay grounded.' },
  'கவனம்': { en: 'Caution', tone: 'caution', taDesc: 'பணப் பரிவர்த்தனை மற்றும் பயணங்களில் கவனம் தேவை.', enDesc: 'Exercise extra care in expenses, documents, and travel.' },
  'உதவி': { en: 'Assistance', tone: 'auspicious', taDesc: 'சரியான நேரத்தில் பிறரின் உதவி தேடி வரும்.', enDesc: 'Timely help arrives to clear pending tasks smoothly.' },
  'தேர்ச்சி': { en: 'Proficiency', tone: 'auspicious', taDesc: 'கல்வி, தேர்வு மற்றும் திறன் சார்ந்த பணிகளில் வெற்றி.', enDesc: 'Strong focus for exams, learning, and skill execution.' },
  'புகழ்': { en: 'Recognition', tone: 'auspicious', taDesc: 'சமூகத்திலும் பணியிடத்திலும் நற்பெயர் உயரும்.', enDesc: 'Respect and appreciation for your recent efforts.' },
  'நன்மை': { en: 'Goodness', tone: 'auspicious', taDesc: 'இன்று எடுக்கும் முயற்சிகள் அனைத்தும் நல்ல பலன் தரும்.', enDesc: 'Overall auspicious flow supporting daily responsibilities.' },
  'செலவு': { en: 'Expenses', tone: 'caution', taDesc: 'எதிர்பாராத செலவுகள் வரலாம்; பட்ஜெட்டைக் கவனிக்கவும்.', enDesc: 'Unplanned spending possible; prioritize essential purchases.' },
  'மேன்மை': { en: 'Elevation', tone: 'auspicious', taDesc: 'பதவி, மதிப்பு மற்றும் வாழ்க்கைத் தரம் உயரும் நாள்.', enDesc: 'Progress in status, confidence, and long-term plans.' },
  'விவேகம்': { en: 'Wisdom', tone: 'auspicious', taDesc: 'புத்திசாலித்தனமான முடிவுகளால் சிக்கல்கள் தீரும்.', enDesc: 'Clear judgment helps resolve tricky situations wisely.' },
  'தடங்கல்': { en: 'Minor Delay', tone: 'caution', taDesc: 'காரியங்களில் சிறு தாமதம் ஏற்படலாம்; பொறுமை காக்கவும்.', enDesc: 'Expect minor delays; patience keeps outcomes smooth.' },
  'அமைதி': { en: 'Serenity', tone: 'auspicious', taDesc: 'அமைதியான அணுகுமுறையால் மன நிறைவு பெறுவீர்கள்.', enDesc: 'Peaceful day suited for reflection and family time.' },
  'அன்பு': { en: 'Affection', tone: 'auspicious', taDesc: 'குடும்ப உறவுகளில் பாசமும் அன்பும் அதிகரிக்கும்.', enDesc: 'Warmth and harmony flourish in family relationships.' },
  'மகிழ்ச்சி': { en: 'Joy', tone: 'auspicious', taDesc: 'நல்ல செய்திகள் வந்து சேர்ந்து மகிழ்ச்சி தரும்.', enDesc: 'Cheerful mood and pleasant news from loved ones.' },
  'வெற்றி': { en: 'Victory', tone: 'auspicious', taDesc: 'தொடங்கிய காரியங்களில் முழு வெற்றி கிட்டும்.', enDesc: 'Successful completion of goals and competitive tasks.' },
  'இன்பம்': { en: 'Happiness', tone: 'auspicious', taDesc: 'உள்ளத்தில் மகிழ்ச்சியும் சுப நிகழ்வுகளும் உண்டாகும்.', enDesc: 'Joyful moments and contentment throughout the day.' },
  'நிம்மதி': { en: 'Peace of Mind', tone: 'auspicious', taDesc: 'பழைய கவலைகள் நீங்கி மன நிம்மதி பிறக்கும்.', enDesc: 'Relief from stress and a calm, balanced evening.' },
  'எதிர்ப்பு': { en: 'Opposition', tone: 'caution', taDesc: 'வீண் வாக்குவாதங்களைத் தவிர்த்து அமைதியாகச் செயல்படவும்.', enDesc: 'Steer clear of arguments; handle critics calmly.' },
  'வரவு': { en: 'Income', tone: 'auspicious', taDesc: 'பண வரவு திருப்திகரமாகவும் தேவையைப் பூர்த்தி செய்வதாகவும் இருக்கும்.', enDesc: 'Steady inflow of income or delayed dues cleared.' },
  'துன்பம்': { en: 'Strain', tone: 'caution', taDesc: 'சற்று சோர்வான நாள்; இறை வழிபாடும் ஓய்வும் உதவும்.', enDesc: 'Take things slow today; avoid overloading your schedule.' },
  'ஊக்கம்': { en: 'Motivation', tone: 'auspicious', taDesc: 'புதிய உற்சாகத்துடன் பணிகளை விரைந்து முடிப்பீர்கள்.', enDesc: 'Fresh energy and drive to tackle pending work.' },
  'மறதி': { en: 'Forgetfulness', tone: 'caution', taDesc: 'முக்கிய பொருட்கள் மற்றும் நேர அட்டவணையைச் சரிபார்க்கவும்.', enDesc: 'Double-check keys, deadlines, and notes to avoid slips.' },
  'அசதி': { en: 'Fatigue', tone: 'caution', taDesc: 'உடலுக்குப் போதுமான ஓய்வும் ஆரோக்கிய உணவும் தேவை.', enDesc: 'Prioritize hydration and rest; pace your physical effort.' },
  'பெருமை': { en: 'Pride & Honor', tone: 'auspicious', taDesc: 'குடும்பம் மற்றும் பணியிடத்தில் பாராட்டு கிடைக்கும்.', enDesc: 'A proud moment or recognition from peers.' },
  'ஆக்கம்': { en: 'Progress', tone: 'auspicious', taDesc: 'ஆக்கப்பூர்வமான எண்ணங்களும் வளர்ச்சியும் ஏற்படும்.', enDesc: 'Constructive growth and positive momentum in projects.' },
  'பக்தி': { en: 'Devotion', tone: 'auspicious', taDesc: 'ஆன்மிக ஈடுபாடும் கோயில் தரிசனமும் நன்மை தரும்.', enDesc: 'Spiritual focus and temple prayers bring clarity.' },
  'பரிசு': { en: 'Gift / Reward', tone: 'auspicious', taDesc: 'அன்பளிப்பு அல்லது எதிர்பாராத நற்பலன் கிடைக்கும்.', enDesc: 'Pleasant surprise, token of appreciation, or bonus.' },
  'பயம்': { en: 'Apprehension', tone: 'caution', taDesc: 'தேவையற்ற அச்சம் நீக்கி தன்னம்பிக்கையுடன் செயல்படுங்கள்.', enDesc: 'Let go of unnecessary worry; focus on small wins.' },
  'பரிவு': { en: 'Kindness', tone: 'auspicious', taDesc: 'அன்பான அணுகுமுறையால் மற்றவர்களின் மனதை வெல்வீர்கள்.', enDesc: 'Compassion and gentle words strengthen your bonds.' },
  'பாராட்டு': { en: 'Appreciation', tone: 'auspicious', taDesc: 'உங்கள் உழைப்பிற்கு தகுந்த பாராட்டு கிடைக்கும்.', enDesc: 'Well-deserved praise for dedication and quality work.' },
  'பிரீதி': { en: 'Harmony', tone: 'auspicious', taDesc: 'மனதிற்கு இனிமையான சந்திப்புகளும் விருந்தும் அமையும்.', enDesc: 'Cordial gatherings and mutual goodwill with others.' },
  'ஓய்வு': { en: 'Rest', tone: 'neutral', taDesc: 'பரபரப்பின்றி சற்று ஓய்வெடுத்து புத்துணர்ச்சி பெறவும்.', enDesc: 'Good day to slow down, recharge, and plan ahead.' },
  'ஆர்வம்': { en: 'Enthusiasm', tone: 'auspicious', taDesc: 'புதிய விஷயங்களைக் கற்கவும் செயல்படுத்தவும் ஆர்வம் பிறக்கும்.', enDesc: 'Curiosity and zeal spark productive new ideas.' },
  'சிக்கல்': { en: 'Complexity', tone: 'caution', taDesc: 'முக்கிய ஆவணங்களைப் படித்துவிட்டு கையெழுத்திடவும்.', enDesc: 'Untangle problems step by step; avoid rushing deals.' },
  'உயர்வு': { en: 'Growth', tone: 'auspicious', taDesc: 'தொழில் மற்றும் தனிப்பட்ட வாழ்வில் முன்னேற்றம் காண்பீர்கள்.', enDesc: 'Upward trend in career responsibility or finances.' },
  'தனம்': { en: 'Wealth', tone: 'auspicious', taDesc: 'பொருளாதார நிலை மேம்பட்டு சேமிப்பு உயரும்.', enDesc: 'Favorable financial flow and sound asset decisions.' },
  'நிறைவு': { en: 'Fulfillment', tone: 'auspicious', taDesc: 'பணிகளைத் திருப்தியுடன் முடித்து மன நிறைவு காண்பீர்கள்.', enDesc: 'Sense of closure and satisfaction from finished duties.' },
  'களிப்பு': { en: 'Delight', tone: 'auspicious', taDesc: 'கொண்டாட்டமும் குதூகலமும் நிறைந்த இனிய நாள்.', enDesc: 'Upbeat mood and cheerful moments with family.' },
  'அச்சம்': { en: 'Hesitation', tone: 'caution', taDesc: 'தயக்கத்தை விட்டு தெளிவான திட்டத்துடன் முன்னேறுங்கள்.', enDesc: 'Seek trusted advice before taking major risks.' },
  'சுகம்': { en: 'Comfort', tone: 'auspicious', taDesc: 'இல்லத்தில் சுகமும் உடல் ஆரோக்கியமும் மேம்படும்.', enDesc: 'Physical comfort and pleasant domestic atmosphere.' },
  'சிரமம்': { en: 'Effort Required', tone: 'caution', taDesc: 'சற்று கூடுதல் உழைப்பு தேவைப்படும்; நிதானம் அவசியம்.', enDesc: 'Extra persistence needed today; keep expectations realistic.' },
  'இரக்கம்': { en: 'Compassion', tone: 'auspicious', taDesc: 'பிறருக்கு உதவும் குணத்தால் நற்பெயர் கிடைக்கும்.', enDesc: 'Charitable gestures bring inner peace and goodwill.' },
  'உற்சாகம்': { en: 'Vigour', tone: 'auspicious', taDesc: 'சுறுசுறுப்பாகப் பணிகளை முடித்து வெற்றி காண்பீர்கள்.', enDesc: 'High enthusiasm makes tough tasks feel effortless.' },
  'ஆதாயம்': { en: 'Gain', tone: 'auspicious', taDesc: 'தொழில் மற்றும் முயற்சிகளில் நல்ல ஆதாயம் உண்டு.', enDesc: 'Net positive outcomes from recent investments of time.' },
  'இழப்பு': { en: 'Loss Alert', tone: 'caution', taDesc: 'புதிய முதலீடுகளைத் தவிர்த்து உடைமைகளைப் பாதுகாக்கவும்.', enDesc: 'Avoid speculative risks; safeguard valuables carefully.' },
  'கவலை': { en: 'Worry', tone: 'caution', taDesc: 'சிறு கவலைகளைப் பெரிதுபடுத்தாமல் இறை நம்பிக்கையோடு இருங்கள்.', enDesc: 'Keep perspective; talk through concerns with family.' },
  'விருத்தி': { en: 'Prosperity', tone: 'auspicious', taDesc: 'குடும்ப வளர்ச்சியும் தொழில் விரிவாக்கமும் ஏற்படும்.', enDesc: 'Expansion and steady prosperity in key areas.' },
  'பொறாமை': { en: 'Envy Alert', tone: 'caution', taDesc: 'உங்கள் திட்டங்களை ரகசியமாக வைத்துக் கொள்வது நல்லது.', enDesc: 'Keep personal plans private and avoid comparing paths.' },
  'கீர்த்தி': { en: 'Fame', tone: 'auspicious', taDesc: 'உங்கள் திறமையால் நற்புகழும் மரியாதையும் கூடும்.', enDesc: 'Positive reputation spreads among peers and community.' },
  'சோர்வு': { en: 'Tiredness', tone: 'caution', taDesc: 'வேலைப் பளுவைக் குறைத்து போதுமான தூக்கம் கொள்ளவும்.', enDesc: 'Conserve energy today and postpone non-urgent chores.' },
  'ஈகை': { en: 'Charity', tone: 'auspicious', taDesc: 'தான தர்மங்கள் செய்வதன் மூலம் மன நிம்மதி கிட்டும்.', enDesc: 'Generosity and helping the needy bring spiritual merit.' },
  'நேர்மை': { en: 'Integrity', tone: 'auspicious', taDesc: 'நேர்மையான அணுகுமுறை நீண்டகால நன்மையைத் தரும்.', enDesc: 'Honesty and fairness win lasting trust today.' },
  'பாசம்': { en: 'Warmth', tone: 'auspicious', taDesc: 'உறவினர்கள் மற்றும் நண்பர்களுடன் இணக்கம் அதிகரிக்கும்.', enDesc: 'Deep affection and bonding with close family members.' },
  'தெளிவு': { en: 'Clarity', tone: 'auspicious', taDesc: 'பழைய குழப்பங்கள் நீங்கி மனதில் தெளிவு பிறக்கும்.', enDesc: 'Sharp mental clarity helps solve lingering doubts.' },
  'பணிவு': { en: 'Humility', tone: 'auspicious', taDesc: 'பணிவான பேச்சால் பெரியோரின் ஆசியைப் பெறுவீர்கள்.', enDesc: 'Polite, humble conduct opens helpful doors.' },
  'உறுதி': { en: 'Determination', tone: 'auspicious', taDesc: 'எடுத்த முடிவில் உறுதியாக நின்று வெற்றி பெறுவீர்கள்.', enDesc: 'Steadfast resolve carries your plans to completion.' },
  'அலைச்சல்': { en: 'Busy Travel', tone: 'caution', taDesc: 'பயணங்கள் அதிகரிக்கலாம்; நேரத்தைத் திட்டமிட்டுக் கொள்ளுங்கள்.', enDesc: 'Running errands may tire you; batch tasks efficiently.' },
  'துணிவு': { en: 'Courage', tone: 'auspicious', taDesc: 'தைரியமாக புதிய சவால்களை எதிர்கொண்டு வெல்வீர்கள்.', enDesc: 'Bold confidence helps you overcome hesitation.' },
  'முயற்சி': { en: 'Initiative', tone: 'auspicious', taDesc: 'தொடர் முயற்சிகள் நல்ல பலன்களைக் கொண்டு வரும்.', enDesc: 'Active effort today lays groundwork for future gains.' },
  'சினம்': { en: 'Temper Alert', tone: 'caution', taDesc: 'கோபத்தைக் கட்டுப்படுத்தி நிதானமாகப் பேசுவது அவசியம்.', enDesc: 'Count to ten before reacting; protect peace of mind.' },
  'நோய்': { en: 'Health Care', tone: 'caution', taDesc: 'உணவுக் கட்டுப்பாடும் உடல்நலப் பாதுகாப்பும் முக்கியம்.', enDesc: 'Pay attention to digestion, rest, and seasonal care.' },
  'தாமதம்': { en: 'Delay', tone: 'caution', taDesc: 'பயணத்திலும் பணிகளிலும் சற்று முன்கூட்டியே கிளம்பவும்.', enDesc: 'Allow buffer time for meetings and approvals.' },
  'ஆசை': { en: 'Desire', tone: 'neutral', taDesc: 'நல்ல ஆசைகள் நிறைவேறும்; பேராசையைத் தவிர்க்கவும்.', enDesc: 'Focus ambitions constructively on realistic priorities.' },
  'வாழ்வு': { en: 'Prosperous Living', tone: 'auspicious', taDesc: 'குடும்ப வாழ்க்கையில் மகிழ்ச்சியும் வளமும் பெருகும்.', enDesc: 'Balanced domestic life and steady progress.' },
  'நேசம்': { en: 'Love & Care', tone: 'auspicious', taDesc: 'அன்புக்குரியவர்களுடன் இனிமையான நேரம் செலவிடுவீர்கள்.', enDesc: 'Loving moments and mutual understanding at home.' },
  'நற்செயல்': { en: 'Virtuous Deed', tone: 'auspicious', taDesc: 'நல்ல காரியங்களில் ஈடுபட்டு மன நிறைவு அடைவீர்கள்.', enDesc: 'Meaningful, ethical actions bring lasting satisfaction.' },
  'பிரிவு': { en: 'Separation / Distance', tone: 'caution', taDesc: 'கருத்து வேறுபாடுகளைப் பெரிதுபடுத்தாமல் அனுசரித்துச் செல்லவும்.', enDesc: 'Avoid misunderstandings; communicate gently with loved ones.' },
  'சாதனை': { en: 'Achievement', tone: 'auspicious', taDesc: 'முக்கிய இலக்கை அடைந்து சாதனை படைக்கும் நாள்.', enDesc: 'Notable accomplishment in career or personal goals.' },
  'சுபம்': { en: 'Auspiciousness', tone: 'auspicious', taDesc: 'சுப காரியங்களுக்கு ஏற்ற மிகச் சிறந்த நன்னாள்.', enDesc: 'Favorable energy for ceremonies, plans, and good news.' },
  'திறமை': { en: 'Skill', tone: 'auspicious', taDesc: 'உங்கள் தனித்திறமை வெளிப்பட்டு பாராட்டு பெறும்.', enDesc: 'Your expertise shines in problem-solving today.' },
  'திடம்': { en: 'Strength', tone: 'auspicious', taDesc: 'மன உறுதியுடன் சவால்களை எளிதாகக் கடப்பீர்கள்.', enDesc: 'Inner resilience keeps you steady under pressure.' },
  'ஏமாற்றம்': { en: 'Disappointment Alert', tone: 'caution', taDesc: 'மற்றவர்களை அதிகம் நம்பாமல் சுய முயற்சியில் நம்பிக்கை வையுங்கள்.', enDesc: 'Verify promises in writing and keep expectations modest.' },
  'சிந்தனை': { en: 'Reflection', tone: 'neutral', taDesc: 'ஆழ்ந்த சிந்தனையோடு திட்டமிட ஏற்ற நாள்.', enDesc: 'Good day for research, planning, and careful thought.' },
  'வருத்தம்': { en: 'Low Mood', tone: 'caution', taDesc: 'பழைய விஷயங்களை மறந்து நேர்மறையாகச் சிந்திக்கவும்.', enDesc: 'Seek uplifting company or soothing music today.' },
  'உழைப்பு': { en: 'Hard Work', tone: 'neutral', taDesc: 'உழைப்புக்கு ஏற்ற பலன் நிச்சயம் வந்து சேரும்.', enDesc: 'Diligent effort today builds reliable rewards.' },
  'குழப்பம்': { en: 'Confusion', tone: 'caution', taDesc: 'பெரிய முடிவுகளை இன்று தள்ளிப் போட்டுத் தெளிவு பெறவும்.', enDesc: 'Postpone major commitments until facts are clear.' },
  'தொல்லை': { en: 'Disturbance', tone: 'caution', taDesc: 'தேவையற்ற விவகாரங்களில் தலையிடாமல் ஒதுங்கி இருக்கவும்.', enDesc: 'Maintain healthy boundaries and avoid drama.' },
  'யோகம்': { en: 'Fortune', tone: 'auspicious', taDesc: 'அதிர்ஷ்டமும் நல்வாய்ப்புகளும் தேடி வரும் நாள்.', enDesc: 'Lucky breakthroughs and timely opportunities appear.' },
  'துயரம்': { en: 'Grief / Stress', tone: 'caution', taDesc: 'மன அமைதிக்காக தியானம் மற்றும் இறை வழிபாடு செய்யவும்.', enDesc: 'Be gentle with yourself and lean on close support.' },
  'பொறுமை': { en: 'Patience', tone: 'neutral', taDesc: 'பொறுமையுடன் காத்திருந்தால் காரியம் கைகூடும்.', enDesc: 'Patience is your strongest asset in negotiations today.' },
  'பேராசை': { en: 'Greed Alert', tone: 'caution', taDesc: 'அதிக லாப ஆசை காட்டும் திட்டங்களில் எச்சரிக்கை தேவை.', enDesc: 'Avoid get-rich-quick offers; stick to safe choices.' },
  'அனுகூலம்': { en: 'Favorable', tone: 'auspicious', taDesc: 'சூழ்நிலைகள் அனைத்தும் உங்களுக்குச் சாதகமாக அமையும்.', enDesc: 'Circumstances align smoothly in your favor.' },
  'கோபம்': { en: 'Anger Control', tone: 'caution', taDesc: 'அவசர வார்த்தைகளைத் தவிர்த்து அமைதி காக்கவும்.', enDesc: 'Stay calm in traffic and tense conversations.' },
  'சஞ்சலம்': { en: 'Wavering Mind', tone: 'caution', taDesc: 'உறுதியான மனநிலையுடன் ஒரே இலக்கில் கவனம் செலுத்தவும்.', enDesc: 'Simplify your to-do list to reduce mental clutter.' },
  'தடை': { en: 'Obstacle', tone: 'caution', taDesc: 'தடைகளைக் கண்டு தளராமல் மாற்று வழியில் முயற்சிக்கவும்.', enDesc: 'Re-route patiently if a plan meets resistance.' },
  'நஷ்டம்': { en: 'Financial Caution', tone: 'caution', taDesc: 'பண விஷயத்தில் கவனமும் சிக்கனமும் அவசியம்.', enDesc: 'Avoid lending or risky spending today.' },
  'தீரம்': { en: 'Valour', tone: 'auspicious', taDesc: 'நெஞ்சுரத்துடன் சிக்கலான பணிகளைச் செய்து முடிப்பீர்கள்.', enDesc: 'Fearless clarity helps solve tough challenges.' },
  'நற்சொல்': { en: 'Good Counsel', tone: 'auspicious', taDesc: 'இனிமையான பேச்சால் நல்ல உறவுகள் மலரும்.', enDesc: 'Kind words and helpful advice bring positive results.' },
  'பிரமை': { en: 'Illusion', tone: 'caution', taDesc: 'வதந்திகளை நம்பாமல் உண்மையைச் சரிபார்த்து செயல்படுங்கள்.', enDesc: 'Stick to verified facts rather than assumptions.' },
  'வீரம்': { en: 'Bravery', tone: 'auspicious', taDesc: 'துணிச்சலான நடவடிக்கைகள் வெற்றி தேடித்தரும்.', enDesc: 'Confident action earns respect from others.' },
  'பயணம்': { en: 'Travel', tone: 'neutral', taDesc: 'பயணங்களால் புதிய அனுபவமும் நன்மையும் கிடைக்கும்.', enDesc: 'Short trips or commuting dominate; plan timings well.' },
  'சோதனை': { en: 'Test of Patience', tone: 'caution', taDesc: 'சவால்களைப் பாடமாக ஏற்று நிதானமாகச் செயல்படவும்.', enDesc: 'Stay disciplined; temporary tests pass quickly.' },
  'உதவு': { en: 'Helping Hand', tone: 'auspicious', taDesc: 'மற்றவர்களுக்கு உதவுவதால் மன மகிழ்ச்சி உண்டாகும்.', enDesc: 'Supporting someone today brings unexpected goodwill.' },
  'இன்சொல்': { en: 'Sweet Words', tone: 'auspicious', taDesc: 'மென்மையான பேச்சு குடும்ப ஒற்றுமையை வளர்க்கும்.', enDesc: 'Diplomatic speech smooths out tricky discussions.' },
  'நற்செய்தி': { en: 'Good News', tone: 'auspicious', taDesc: 'எதிர்பார்த்துக் காத்திருந்த இனிமையான செய்தி வரும்.', enDesc: 'Encouraging news arrives via phone or message.' },
  'பிரயாணம்': { en: 'Journey', tone: 'neutral', taDesc: 'வெளியூர் பயணங்களில் நல்ல நேரம் பார்த்துப் புறப்படவும்.', enDesc: 'Check Soolam direction before setting out on travel.' },
  'முன்னேற்றம்': { en: 'Advancement', tone: 'auspicious', taDesc: 'தொழில் மற்றும் கல்வியில் சிறப்பான முன்னேற்றம் உண்டு.', enDesc: 'Clear forward movement in ongoing goals.' },
  'சந்தோஷம்': { en: 'Cheerfulness', tone: 'auspicious', taDesc: 'மகிழ்ச்சியான நிகழ்வுகளால் இல்லம் களைகட்டும்.', enDesc: 'Uplifting energy and joyful family conversations.' },
  'வேதனை': { en: 'Emotional Strain', tone: 'caution', taDesc: 'மனதைக் கலங்க விடாமல் தியானத்தில் ஈடுபடுங்கள்.', enDesc: 'Give yourself grace today; avoid harsh self-criticism.' },
  'சிரத்தை': { en: 'Diligence', tone: 'auspicious', taDesc: 'கடமையில் காட்டும் அக்கறை சிறந்த பலன் தரும்.', enDesc: 'Careful attention to detail pays off nicely.' },
  'நம்பிக்கை': { en: 'Confidence', tone: 'auspicious', taDesc: 'தன்னம்பிக்கையோடு எடுக்கும் முயற்சிகள் வெற்றி பெறும்.', enDesc: 'Optimism and self-belief drive strong progress.' },
  'பிரயாசை': { en: 'Persistence', tone: 'neutral', taDesc: 'கடின முயற்சிக்குப் பின் வெற்றி நிச்சயம்.', enDesc: 'Steady perseverance turns effort into results.' },
  'பகை': { en: 'Friction Alert', tone: 'caution', taDesc: 'பகைமை பாராட்டாமல் விட்டுக்கொடுத்துச் செல்வது நன்று.', enDesc: 'Avoid petty rivalries; choose diplomacy over conflict.' },
  'விருப்பம்': { en: 'Wish Fulfilled', tone: 'auspicious', taDesc: 'மனதிற்குப் பிடித்த காரியம் நிறைவேறும் நாள்.', enDesc: 'Favorable day for personal wishes and creative plans.' },
  'துணிச்சல்': { en: 'Boldness', tone: 'auspicious', taDesc: 'தயக்கமின்றி செயல்பட்டு இலக்கை அடைவீர்கள்.', enDesc: 'Decisive action clears long-pending tasks.' },
  'கடமை': { en: 'Duty', tone: 'neutral', taDesc: 'பொறுப்புகளைச் செவ்வனே நிறைவேற்றும் நாள்.', enDesc: 'Focus on commitments and timely execution.' },
  'ஆரோக்கியம்': { en: 'Health', tone: 'auspicious', taDesc: 'உடல் நலம் சீராகி சுறுசுறுப்பு அதிகரிக்கும்.', enDesc: 'Vitality improves; great day for wellness routines.' },
  'சாந்தி': { en: 'Tranquility', tone: 'auspicious', taDesc: 'அமைதியும் சாந்தமும் நிறைந்த ஆன்மிக நாள்.', enDesc: 'Inner calm and balanced emotions all day.' },
  'காரியனுகூலம்': { en: 'Task Success', tone: 'auspicious', taDesc: 'நினைத்த காரியங்கள் அனைத்தும் எளிதில் கைகூடும்.', enDesc: 'Smooth success in planned errands and work.' },
  'தோல்வி': { en: 'Setback Alert', tone: 'caution', taDesc: 'அவசர முடிவுகளைத் தவிர்த்து மீண்டும் திட்டமிடுங்கள்.', enDesc: 'Hold off on high-stakes bets; review strategy calmly.' },
  'ஜெயம்': { en: 'Triumph', tone: 'auspicious', taDesc: 'போட்டிகளிலும் வழக்குகளிலும் வெற்றி கிட்டும்.', enDesc: 'Decisive success in debates, interviews, or work.' },
  'கஷ்டம்': { en: 'Challenge', tone: 'caution', taDesc: 'சிறு சிரமங்களைப் பொறுமையுடன் கடந்து விடுவீர்கள்.', enDesc: 'Pace yourself; temporary hurdles ease by evening.' },
  'கடன்தீரல்': { en: 'Debt Relief', tone: 'auspicious', taDesc: 'பழைய கடன்களை அடைக்க வழி பிறக்கும் நாள்.', enDesc: 'Progress toward clearing dues and easing obligations.' },
  'பண்பு': { en: 'Grace', tone: 'auspicious', taDesc: 'நல்ல பண்பால் அனைவரின் அன்பையும் பெறுவீர்கள்.', enDesc: 'Good manners and warmth earn lasting respect.' },
  'பீடை': { en: 'Discomfort', tone: 'caution', taDesc: 'சோம்பலைத் தவிர்த்து விழிப்புணர்வுடன் செயல்படவும்.', enDesc: 'Stay alert and avoid unnecessary risks or late nights.' },
  'வீம்பு': { en: 'Stubbornness', tone: 'caution', taDesc: 'பிடிவாதத்தைத் தவிர்த்து மற்றவர் கருத்தையும் கேளுங்கள்.', enDesc: 'Stay flexible; stubbornness can stall progress.' },
  'சாதகம்': { en: 'Advantageous', tone: 'auspicious', taDesc: 'சூழல் சாதகமாக உள்ளதால் பணிகளை விரைந்து முடிக்கவும்.', enDesc: 'Conditions support new starts and agreements.' },
  'குரோதம்': { en: 'Resentment Alert', tone: 'caution', taDesc: 'மனக்கசப்பை மறந்து அமைதி காப்பது நன்மை தரும்.', enDesc: 'Release grudges and focus on constructive priorities.' },
  'தேர்வு': { en: 'Evaluation', tone: 'neutral', taDesc: 'திறமைகளை நிரூபிக்க வேண்டிய முக்கிய தருணம்.', enDesc: 'Preparation pays off in interviews, tests, or reviews.' },
  'காரியசித்தி': { en: 'Accomplishment', tone: 'auspicious', taDesc: 'தொட்டதெல்லாம் துலங்கும் வெற்றிகரமான நாள்.', enDesc: 'High success rate across personal and work goals.' },
  'தனலாபம்': { en: 'Monetary Gain', tone: 'auspicious', taDesc: 'பண வரவும் வியாபார லாபமும் சிறப்பாக இருக்கும்.', enDesc: 'Strong financial day with welcome income gains.' },
  'சுபசெலவு': { en: 'Auspicious Spending', tone: 'auspicious', taDesc: 'குடும்ப சுப நிகழ்ச்சி அல்லது நற்காரியத்திற்காக செலவு.', enDesc: 'Meaningful spending on family, gifts, or celebrations.' },
  'வலிமை': { en: 'Vitality', tone: 'auspicious', taDesc: 'உடல் மற்றும் மன வலிமை மேலோங்கும் நாள்.', enDesc: 'Strong stamina and confidence throughout the day.' },
  'வேலை': { en: 'Workload', tone: 'neutral', taDesc: 'அலுவலகப் பணிகள் சுறுசுறுப்பாக நகரும்.', enDesc: 'Productive workday focused on steady execution.' },
  'மனக்கவலை': { en: 'Mental Stress', tone: 'caution', taDesc: 'அமைதியான பிரார்த்தனை மற்றும் குடும்ப உரையாடல் உதவும்.', enDesc: 'Take short breaks and avoid overthinking minor issues.' },
};

export function getRasiPalanInsight(rawWord: string, locale: Locale): RasiInsight {
  const key = (rawWord || 'நன்மை').trim();
  const entry = RASI_WORD_DICT[key];
  if (!entry) {
    return {
      word: locale === 'ta' ? key : 'Balanced',
      tone: 'neutral',
      guidance:
        locale === 'ta'
          ? 'நிதானமான அணுகுமுறையுடன் அன்றாடப் பணிகளைச் செய்ய நலம் உண்டாகும்.'
          : 'Maintain a steady, balanced approach to daily duties.',
    };
  }
  return {
    word: locale === 'ta' ? key : entry.en,
    tone: entry.tone,
    guidance: locale === 'ta' ? entry.taDesc : entry.enDesc,
  };
}

// ============================================================================
// 3. PLANETARY HORA & GOWRI PANCHANGAM CALCULATORS
// ============================================================================

export interface HoraSlot {
  hourNumber: number;
  timeRange: string;
  planetTa: string;
  planetEn: string;
  quality: 'auspicious' | 'neutral' | 'caution';
  bestForTa: string;
  bestForEn: string;
}

// Chaldean order: Sun(0), Venus(1), Mercury(2), Moon(3), Saturn(4), Jupiter(5), Mars(6)
const CHALDEAN_PLANETS = [
  { ta: 'சூரிய ஹோரை', en: 'Sun (Surya) Hora', quality: 'neutral' as const, bestForTa: 'அரசுப் பணிகள், நிர்வாகம், உயரதிகாரி சந்திப்பு', bestForEn: 'Government work, leadership & authority meetings' },
  { ta: 'சுக்கிர ஹோரை', en: 'Venus (Sukra) Hora', quality: 'auspicious' as const, bestForTa: 'திருமணப் பேச்சு, ஆடை ஆபரணம், கலை, சுபகாரியம்', bestForEn: 'Marriage talks, jewelry, arts, vehicle & home purchases' },
  { ta: 'புதன் ஹோரை', en: 'Mercury (Budha) Hora', quality: 'auspicious' as const, bestForTa: 'கல்வி, கணக்கு, வியாபாரம், ஒப்பந்தம், தகவல் தொடர்பு', bestForEn: 'Education, accounting, business deals & agreements' },
  { ta: 'சந்திர ஹோரை', en: 'Moon (Chandra) Hora', quality: 'auspicious' as const, bestForTa: 'பயணம், உணவு, தோட்டம், குடும்ப சுப நிகழ்வு', bestForEn: 'Travel, agriculture, hospitality & family gatherings' },
  { ta: 'சனி ஹோரை', en: 'Saturn (Sani) Hora', quality: 'caution' as const, bestForTa: 'இரும்பு, விவசாயம், பழைய வேலை முடித்தல் (சுபம் தவிர்க்க)', bestForEn: 'Routine cleanup, machinery & agriculture (avoid new launches)' },
  { ta: 'குரு ஹோரை', en: 'Jupiter (Guru) Hora', quality: 'auspicious' as const, bestForTa: 'மிகச் சிறந்தது: பண முதலீடு, நகை, கல்வி, ஆன்மிகம்', bestForEn: 'Best Hora: Finance, gold, spiritual rituals & mentoring' },
  { ta: 'செவ்வாய் ஹோரை', en: 'Mars (Chevvai) Hora', quality: 'caution' as const, bestForTa: 'நிலம், கட்டுமானம், தர்க்கம் (சுப முகூர்த்தம் தவிர்க்க)', bestForEn: 'Land, engineering & physical tasks (avoid soft diplomacy)' },
];

// Dataset weekday: 0=Mon, 1=Tue, 2=Wed, 3=Thu, 4=Fri, 5=Sat, 6=Sun
// Map dataset weekday -> Chaldean planet index at Sunrise
const WEEKDAY_TO_CHALDEAN_START: Record<number, number> = {
  0: 3, // Mon -> Moon
  1: 6, // Tue -> Mars
  2: 2, // Wed -> Mercury
  3: 5, // Thu -> Jupiter
  4: 1, // Fri -> Venus
  5: 4, // Sat -> Saturn
  6: 0, // Sun -> Sun
};

function parseTimeToMinutes(timeStr: string): number {
  const m = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!m) return 360;
  let hh = parseInt(m[1], 10);
  const mm = parseInt(m[2], 10);
  const mer = (m[3] || '').toUpperCase();
  if (mer === 'PM' && hh < 12) hh += 12;
  if (mer === 'AM' && hh === 12) hh = 0;
  return hh * 60 + mm;
}

export function formatMinutesTo12h(totalMinutes: number): string {
  const normalized = ((Math.round(totalMinutes) % 1440) + 1440) % 1440;
  const h24 = Math.floor(normalized / 60);
  const mm = normalized % 60;
  const mer = h24 >= 12 ? 'PM' : 'AM';
  const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
  return `${String(h12).padStart(2, '0')}:${String(mm).padStart(2, '0')} ${mer}`;
}

export function computeDayPlanetaryHoras(
  weekday: number,
  sunriseStr = '06:00 AM',
  sunsetStr = '06:00 PM'
): HoraSlot[] {
  const startMin = parseTimeToMinutes(sunriseStr);
  const endMin = parseTimeToMinutes(sunsetStr);
  const dayLen = endMin > startMin ? endMin - startMin : 720;
  const slotLen = dayLen / 12;
  const startPlanetIdx = WEEKDAY_TO_CHALDEAN_START[weekday] ?? 0;

  return Array.from({ length: 12 }, (_, i) => {
    const p = CHALDEAN_PLANETS[(startPlanetIdx + i) % 7];
    const from = startMin + i * slotLen;
    const to = startMin + (i + 1) * slotLen;
    return {
      hourNumber: i + 1,
      timeRange: `${formatMinutesTo12h(from)} – ${formatMinutesTo12h(to)}`,
      planetTa: p.ta,
      planetEn: p.en,
      quality: p.quality,
      bestForTa: p.bestForTa,
      bestForEn: p.bestForEn,
    };
  });
}

export interface GowriSlot {
  slotIndex: number;
  timeRange: string;
  nameTa: string;
  nameEn: string;
  isGood: boolean;
  meaningTa: string;
  meaningEn: string;
}

const GOWRI_TYPES = [
  { ta: 'உத்தி', en: 'Uthi', isGood: true, mTa: 'புதிய முயற்சி & தொழில் தொடக்கம்', mEn: 'New ventures, career & travel' },
  { ta: 'அமிர்தம்', en: 'Amirtham', isGood: true, mTa: 'அனைத்து சுப காரியங்களுக்கும் உத்தமம்', mEn: 'Supreme for all auspicious events' },
  { ta: 'ரோகம்', en: 'Rogam', isGood: false, mTa: 'தவிர்க்கவும் (உடல்நலம்/மந்தம்)', mEn: 'Avoid new starts & health commitments' },
  { ta: 'லாபம்', en: 'Labam', isGood: true, mTa: 'வியாபாரம், பண வரவு, லாபம்', mEn: 'Trade, business profit & deals' },
  { ta: 'தனம்', en: 'Dhanam', isGood: true, mTa: 'பொருளாதாரம், சேமிப்பு, நகை வாங்க', mEn: 'Finance, investments & valuables' },
  { ta: 'சுகம்', en: 'Sugam', isGood: true, mTa: 'இன்பம், பயணம், குடும்ப சந்திப்பு', mEn: 'Comfort, travel & family peace' },
  { ta: 'சோரம்', en: 'Soram', isGood: false, mTa: 'தவிர்க்கவும் (தடை/நஷ்ட அபாயம்)', mEn: 'Avoid signing contracts or lending' },
  { ta: 'விஷம்', en: 'Visham', isGood: false, mTa: 'மிக அசுபம் — சுப காரியம் தவிர்க்கவும்', mEn: 'Inauspicious — postpone critical work' },
];

// Weekday index (0=Mon..6=Sun) -> starting index in GOWRI_TYPES
// Verified traditional order: Sun=Uthi(0), Mon=Amirtham(1), Tue=Rogam(2), Wed=Labam(3), Thu=Dhanam(4), Fri=Sugam(5), Sat=Soram(6)
const WEEKDAY_TO_GOWRI_START: Record<number, number> = {
  6: 0, // Sun
  0: 1, // Mon
  1: 2, // Tue
  2: 3, // Wed
  3: 4, // Thu
  4: 5, // Fri
  5: 6, // Sat
};

export function computeGowriPanchangam(
  weekday: number,
  sunriseStr = '06:00 AM',
  sunsetStr = '06:00 PM'
): GowriSlot[] {
  const startMin = parseTimeToMinutes(sunriseStr);
  const endMin = parseTimeToMinutes(sunsetStr);
  const dayLen = endMin > startMin ? endMin - startMin : 720;
  const slotLen = dayLen / 8;
  const startIdx = WEEKDAY_TO_GOWRI_START[weekday] ?? 0;

  return Array.from({ length: 8 }, (_, i) => {
    const g = GOWRI_TYPES[(startIdx + i) % 8];
    const from = startMin + i * slotLen;
    const to = startMin + (i + 1) * slotLen;
    return {
      slotIndex: i + 1,
      timeRange: `${formatMinutesTo12h(from)} – ${formatMinutesTo12h(to)}`,
      nameTa: g.ta,
      nameEn: g.en,
      isGood: g.isGood,
      meaningTa: g.mTa,
      meaningEn: g.mEn,
    };
  });
}

// ============================================================================
// 4. GLOBAL CITIES SOLAR TIMING ADJUSTER
// ============================================================================

export interface GlobalCityOption {
  id: string;
  nameTa: string;
  nameEn: string;
  regionEn: string;
  offsetMinutesFromChennai: number;
  noteTa: string;
  noteEn: string;
}

export const GLOBAL_CITIES: GlobalCityOption[] = [
  { id: 'chennai', nameTa: 'சென்னை (அடிப்படை நேரம்)', nameEn: 'Chennai, India (Base IST)', regionEn: 'Tamil Nadu', offsetMinutesFromChennai: 0, noteTa: 'பஞ்சாங்க அடிப்படை நேரம் (IST)', noteEn: 'Standard Panchangam baseline' },
  { id: 'trichy', nameTa: 'திருச்சி / தஞ்சாவூர்', nameEn: 'Trichy / Thanjavur', regionEn: 'Tamil Nadu', offsetMinutesFromChennai: 6, noteTa: 'சென்னையை விட +6 நிமிடங்கள்', noteEn: '+6 mins solar offset from Chennai' },
  { id: 'madurai', nameTa: 'மதுரை', nameEn: 'Madurai', regionEn: 'Tamil Nadu', offsetMinutesFromChennai: 9, noteTa: 'சென்னையை விட +9 நிமிடங்கள்', noteEn: '+9 mins solar offset from Chennai' },
  { id: 'tirunelveli', nameTa: 'திருநெல்வேலி / கன்னியாகுமரி', nameEn: 'Tirunelveli / Kanyakumari', regionEn: 'Tamil Nadu', offsetMinutesFromChennai: 11, noteTa: 'சென்னையை விட +11 நிமிடங்கள்', noteEn: '+11 mins solar offset from Chennai' },
  { id: 'coimbatore', nameTa: 'கோயம்புத்தூர் / ஈரோடு', nameEn: 'Coimbatore / Erode', regionEn: 'Tamil Nadu', offsetMinutesFromChennai: 13, noteTa: 'சென்னையை விட +13 நிமிடங்கள்', noteEn: '+13 mins solar offset from Chennai' },
  { id: 'jaffna', nameTa: 'யாழ்ப்பாணம் / கொழும்பு', nameEn: 'Jaffna / Colombo (Sri Lanka)', regionEn: 'Sri Lanka', offsetMinutesFromChennai: 1, noteTa: 'இலங்கை நேரம் (IST-க்கு இணையானது)', noteEn: '+1 min solar offset (SLST = IST)' },
  { id: 'singapore', nameTa: 'சிங்கப்பூர் (SGT)', nameEn: 'Singapore (Local SGT)', regionEn: 'Southeast Asia', offsetMinutesFromChennai: 46, noteTa: 'சிங்கப்பூர் உள்ளூர் சூரிய உதயம் (~6:50 AM SGT)', noteEn: 'Adjusted for Singapore local sunrise (~6:50 AM SGT)' },
  { id: 'kl', nameTa: 'கோலாலம்பூர், மலேசியா (MYT)', nameEn: 'Kuala Lumpur, Malaysia (MYT)', regionEn: 'Southeast Asia', offsetMinutesFromChennai: 54, noteTa: 'மலேசிய உள்ளூர் சூரிய உதயம் (~7:00 AM MYT)', noteEn: 'Adjusted for KL local sunrise (~7:00 AM MYT)' },
  { id: 'dubai', nameTa: 'துபாய், UAE (GST)', nameEn: 'Dubai, UAE (Local GST)', regionEn: 'Middle East', offsetMinutesFromChennai: 20, noteTa: 'உள்ளூர் சூரிய உதயம் அடிப்படையில் (GST)', noteEn: 'Adjusted to local UAE sunrise (GST)' },
  { id: 'london', nameTa: 'லண்டன், UK (GMT)', nameEn: 'London, UK (Local Time)', regionEn: 'Europe', offsetMinutesFromChennai: 30, noteTa: 'உள்ளூர் நேரப்படி தோராய சரிசெய்தல்', noteEn: 'Approximate local sunrise alignment (GMT)' },
];

export function shiftTimingRange(rangeStr: string | undefined, offsetMinutes: number): string {
  if (!rangeStr || rangeStr.trim() === '-' || offsetMinutes === 0) return rangeStr || '-';
  const parts = rangeStr.split('-').map((s) => s.trim());
  if (parts.length !== 2) return rangeStr;

  const hasMer = /AM|PM/i.test(rangeStr);
  const parsePart = (p: string, fallbackPmIfSmall: boolean) => {
    const m = p.match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
    if (!m) return null;
    let h = parseInt(m[1], 10);
    const min = parseInt(m[2], 10);
    const mer = (m[3] || '').toUpperCase();
    if (mer === 'PM' && h < 12) h += 12;
    else if (mer === 'AM' && h === 12) h = 0;
    else if (!mer && fallbackPmIfSmall && h < 12) h += 12;
    return h * 60 + min;
  };

  // For strings without AM/PM (like nalla_neram_evening "04:45 - 05:45"), keep compact format
  const startM = parsePart(parts[0], false);
  const endM = parsePart(parts[1], false);
  if (startM === null || endM === null) return rangeStr;

  if (hasMer) {
    return `${formatMinutesTo12h(startM + offsetMinutes)} - ${formatMinutesTo12h(endM + offsetMinutes)}`;
  }

  const fmtShort = (tot: number) => {
    const norm = ((tot % 720) + 720) % 720;
    const h = Math.floor(norm / 60) || 12;
    const m = norm % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  };
  return `${fmtShort(startM + offsetMinutes)} - ${fmtShort(endM + offsetMinutes)}`;
}

// ============================================================================
// 5. DAILY ACTIONABLE BRIEFING GENERATOR
// ============================================================================

export interface DailyBriefing {
  naalMeaningTa: string;
  naalMeaningEn: string;
  yogamAdviceTa: string;
  yogamAdviceEn: string;
  idealForTa: string[];
  idealForEn: string[];
  avoidTodayTa: string[];
  avoidTodayEn: string[];
  bestHorasTa: string;
  bestHorasEn: string;
}

export function buildDailyBriefing(day: CalendarDay): DailyBriefing {
  const naalVagai = day.additional_details?.naal_vagai || 'சம நோக்கு நாள்';
  const yogam = day.panchangam?.yogam || 'சித்த';
  const isTheypirai = day.panchangam?.pirai === 'T' || (day.panchangam?.pirai || '').includes('தேய்பிறை');
  const isKariNaal = (day.festival_addon || '').includes('கரி நாள்');
  const isVasthuNaal = (day.festival_addon || '').includes('வாஸ்து');

  let naalMeaningTa =
    'சம நோக்கு நாள் — பொதுவான அன்றாடப் பணிகள், வியாபாரம், பயணங்கள், கல்வி மற்றும் வாகனப் பயன்பாட்டிற்கு நடுத்தரமான நன்மை தரும் நாள்.';
  let naalMeaningEn =
    'Sama Nokku Naal (Balanced Day) — Well-suited for daily commerce, routine travel, education, meetings, and vehicle-related activities.';

  if (naalVagai.includes('மேல் நோக்கு')) {
    naalMeaningTa =
      'மேல் நோக்கு நாள் — கட்டிடம் கட்டுதல், மேல் மாடி அமைத்தல், கொடி மற்றும் உயரமாக வளரும் மரங்கள் நடுதல், பதவி ஏற்பு போன்ற உயர்வு சார்ந்த செயல்களுக்கு மிகச் சிறப்பு.';
    naalMeaningEn =
      'Mel Nokku Naal (Upward Day) — Traditionally ideal for upward construction, roofing, planting tall crops/trees, promotions, and ambitious launches.';
  } else if (naalVagai.includes('கீழ் நோக்கு')) {
    naalMeaningTa =
      'கீழ் நோக்கு நாள் — கிணறு தோண்டுதல், போர்வெல் அமைத்தல், அடித்தளம் இடுதல், கிழங்கு வகைப் பயிர்கள் நடுதல் மற்றும் நிலத்தடிப் பணிகளுக்கு உகந்த நாள்.';
    naalMeaningEn =
      'Keezh Nokku Naal (Downward Day) — Auspicious for foundation digging, borewell/well excavation, root crops, and underground utility work.';
  }

  const hasAmirtha = yogam.includes('அமிர்த');
  const hasSiddha = yogam.includes('சித்த');
  const hasMarana = yogam.includes('மரண');

  let yogamAdviceTa = 'சித்த யோகம் இருப்பதால் எடுக்கும் முயற்சிகள் தடையின்றி வெற்றி தரும்.';
  let yogamAdviceEn = 'Siddha Yogam prevails, lending smooth execution and favorable outcomes to planned efforts.';

  if (hasAmirtha && !hasMarana) {
    yogamAdviceTa = 'அமிர்த யோகம் நிலவுவதால் மருத்துவம், கல்வி, ஆன்மிக தீட்சை மற்றும் நற்காரியங்களுக்கு அமுதம் போன்ற பலன் கிட்டும்.';
    yogamAdviceEn = 'Amrita Yogam brings nectar-like blessings — excellent for healing, study, spiritual practice, and auspicious beginnings.';
  } else if (hasMarana && !hasSiddha && !hasAmirtha) {
    yogamAdviceTa = 'மரண யோகம் உள்ள நாள் என்பதால் புதிய ஒப்பந்தங்கள், பெரிய முதலீடுகள் தவிர்த்து வழக்கமான பணிகளை மட்டும் தொடரவும்.';
    yogamAdviceEn = 'Marana Yogam advises caution: stick to routine duties and postpone major new contracts or risky launches.';
  } else if (hasMarana && (hasSiddha || hasAmirtha)) {
    yogamAdviceTa = `இன்று ${yogam} யோகங்கள் மாறி வருவதால், சுப நல்ல நேரம் மற்றும் கௌரி நல்ல நேரத்தைத் தேர்ந்தெடுத்துச் செயல்படவும்.`;
    yogamAdviceEn = `Mixed ${translateYogam(yogam, 'en')} today — anchor key tasks strictly within Nalla Neram or Guru/Sukra Horas.`;
  }

  const idealForTa: string[] = [];
  const idealForEn: string[] = [];
  const avoidTodayTa: string[] = [];
  const avoidTodayEn: string[] = [];

  if (day.is_muhurtham) {
    idealForTa.push('திருமண நிச்சயதார்த்தம், கிரகப்பிரவேசம் & சுப நிகழ்வுகள் (சுப முகூர்த்த நாள்)');
    idealForEn.push('Weddings, housewarming & auspicious family ceremonies (Muhurtham Day)');
  }
  if (!isKariNaal && (hasSiddha || hasAmirtha)) {
    idealForTa.push('வங்கிப் பணிகள், புதிய திட்ட ஆலோசனை & தொழில் வளர்ச்சி');
    idealForEn.push('Financial planning, client meetings & productive business tasks');
  }
  if (!isTheypirai) {
    idealForTa.push('வளர்பிறை காலம் — வளர்ச்சி, சேமிப்பு & புதிய தொடக்கங்களுக்கு ஏற்றது');
    idealForEn.push('Valarpirai (Waxing Moon) — favors savings, growth & fresh beginnings');
  } else {
    idealForTa.push('தேய்பிறை காலம் — கடன் தீர்த்தல், சுத்தம் செய்தல் & தியானத்திற்குச் சிறப்பு');
    idealForEn.push('Theypirai (Waning Moon) — ideal for clearing debts, decluttering & meditation');
  }
  if (isVasthuNaal) {
    idealForTa.push('வாஸ்து நாள் — பூமி பூஜை & வீடு கட்டத் தொடங்க உகந்த நேரம்');
    idealForEn.push('Vasthu Day — special window for Bhoomi Pooja & construction start');
  }

  avoidTodayTa.push(`இராகு காலம் (${day.inauspicious_timings?.rahu_kalam}) & எமகண்டம் (${day.inauspicious_timings?.yamagandam}) நேரங்களில் புதிய முயற்சிகள் தவிர்க்கவும்`);
  avoidTodayEn.push(`Avoid launching key tasks during Rahu Kalam (${day.inauspicious_timings?.rahu_kalam}) & Yamagandam (${day.inauspicious_timings?.yamagandam})`);

  const soolam = day.additional_details?.soolam || 'வடக்கு';
  const parigaram = day.additional_details?.parigaram || 'பால்';
  avoidTodayTa.push(`பயணத்தில் ${soolam} திசை சூலம் — அவசியமானால் ${parigaram} உட்கொண்டு புறப்படவும்`);
  avoidTodayEn.push(`Travel Soolam in ${translateSoolam(soolam, 'en')} — take ${translateParigaram(parigaram, 'en')} if travel is essential`);

  if (isKariNaal) {
    avoidTodayTa.push('இன்று கரி நாள் — திருமணம் மற்றும் சுப மங்கள காரியங்களைத் தவிர்ப்பது மரபு');
    avoidTodayEn.push('Kari Naal today — traditionally avoid weddings and major auspicious ceremonies');
  }
  if (day.panchangam?.chandrashtamam) {
    avoidTodayTa.push(`${day.panchangam.chandrashtamam} நட்சத்திரக்காரர்கள் புதிய முயற்சிகளில் நிதானம் காக்கவும்`);
    avoidTodayEn.push(`Natives of ${translatePanchangamPhrase(day.panchangam.chandrashtamam, 'en')} should exercise extra care today`);
  }

  const horas = computeDayPlanetaryHoras(
    day.weekday,
    day.additional_details?.sunrise || '06:00 AM',
    day.additional_details?.sunset || '06:00 PM'
  );
  const topHoras = horas.filter((h) => h.planetEn.includes('Jupiter') || h.planetEn.includes('Venus'));
  const bestHorasTa = topHoras.map((h) => `${h.planetTa} (${h.timeRange})`).join(' • ');
  const bestHorasEn = topHoras.map((h) => `${h.planetEn} (${h.timeRange})`).join(' • ');

  return {
    naalMeaningTa,
    naalMeaningEn,
    yogamAdviceTa,
    yogamAdviceEn,
    idealForTa,
    idealForEn,
    avoidTodayTa,
    avoidTodayEn,
    bestHorasTa,
    bestHorasEn,
  };
}

// ============================================================================
// 6. TARABALAM & CHANDRASHTAMAM ENGINE
// ============================================================================

export const NAKSHATRAS_ORDERED = NAKSHATRA_MAP.map((n, idx) => ({
  index: idx,
  ...n,
}));

export const RASIS_ORDERED = [
  { id: 'mesham', ta: 'மேஷம்', en: 'Mesham (Aries)', starsTa: ['அசுவினி', 'பரணி', 'கார்த்திகை'], starsEn: 'Ashwini, Bharani, Krittika (1)' },
  { id: 'rishabam', ta: 'ரிஷபம்', en: 'Rishabam (Taurus)', starsTa: ['கார்த்திகை', 'ரோகிணி', 'மிருகசீரிஷம்'], starsEn: 'Krittika (2-4), Rohini, Mrigashirsha (1-2)' },
  { id: 'mithunam', ta: 'மிதுனம்', en: 'Mithunam (Gemini)', starsTa: ['மிருகசீரிஷம்', 'திருவாதிரை', 'புனர்பூசம்'], starsEn: 'Mrigashirsha (3-4), Thiruvathirai, Punarpoosam (1-3)' },
  { id: 'katakam', ta: 'கடகம்', en: 'Katakam (Cancer)', starsTa: ['புனர்பூசம்', 'பூசம்', 'ஆயில்யம்'], starsEn: 'Punarpoosam (4), Poosam, Ayilyam' },
  { id: 'simmam', ta: 'சிம்மம்', en: 'Simmam (Leo)', starsTa: ['மகம்', 'பூரம்', 'உத்திரம்'], starsEn: 'Magam, Pooram, Uthiram (1)' },
  { id: 'kanni', ta: 'கன்னி', en: 'Kanni (Virgo)', starsTa: ['உத்திரம்', 'ஹஸ்தம்', 'சித்திரை'], starsEn: 'Uthiram (2-4), Hastham, Chithirai (1-2)' },
  { id: 'thulam', ta: 'துலாம்', en: 'Thulam (Libra)', starsTa: ['சித்திரை', 'சுவாதி', 'விசாகம்'], starsEn: 'Chithirai (3-4), Swathi, Visakam (1-3)' },
  { id: 'viruchigam', ta: 'விருச்சிகம்', en: 'Viruchigam (Scorpio)', starsTa: ['விசாகம்', 'அனுஷம்', 'கேட்டை'], starsEn: 'Visakam (4), Anusham, Kettai' },
  { id: 'dhanusu', ta: 'தனுசு', en: 'Dhanusu (Sagittarius)', starsTa: ['மூலம்', 'பூராடம்', 'உத்திராடம்'], starsEn: 'Moolam, Pooradam, Uthiradam (1)' },
  { id: 'makaram', ta: 'மகரம்', en: 'Makaram (Capricorn)', starsTa: ['உத்திராடம்', 'திருவோணம்', 'அவிட்டம்'], starsEn: 'Uthiradam (2-4), Thiruvonam, Avittam (1-2)' },
  { id: 'kumbam', ta: 'கும்பம்', en: 'Kumbam (Aquarius)', starsTa: ['அவிட்டம்', 'சதயம்', 'பூரட்டாதி'], starsEn: 'Avittam (3-4), Sathayam, Poorattathi (1-3)' },
  { id: 'meenam', ta: 'மீனம்', en: 'Meenam (Pisces)', starsTa: ['பூரட்டாதி', 'உத்திரட்டாதி', 'ரேவதி'], starsEn: 'Poorattathi (4), Uthirattathi, Revathi' },
];

const TARA_RESULTS = [
  { num: 1, ta: 'ஜென்ம தாரை', en: 'Janma Tara (1st)', auspicious: false, adviceTa: 'சற்று எச்சரிக்கை தேவை — ஆரோக்கியம் மற்றும் அமைதியில் கவனம் செலுத்தவும்.', adviceEn: 'Mixed/Neutral — stay mindful of health and avoid rushed decisions.' },
  { num: 2, ta: 'சம்பத் தாரை', en: 'Sampat Tara (2nd)', auspicious: true, adviceTa: 'மிகச் சிறப்பு! செல்வம், வியாபாரம், பண வரவு மற்றும் புதிய முயற்சிகளுக்கு உத்தமம்.', adviceEn: 'Highly Auspicious! Ideal for wealth, finance, business & new projects.' },
  { num: 3, ta: 'விபத் தாரை', en: 'Vipat Tara (3rd)', auspicious: false, adviceTa: 'தவிர்க்க வேண்டிய தாரை — புதிய ஒப்பந்தங்கள், பயணங்களைத் தள்ளிப் போடுவது நன்று.', adviceEn: 'Caution advised — avoid high-risk commitments or unscheduled travel.' },
  { num: 4, ta: 'க்ஷேம தாரை', en: 'Kshema Tara (4th)', auspicious: true, adviceTa: 'மிக நன்று! நலம், பாதுகாப்பு, மருத்துவம் மற்றும் குடும்ப நிகழ்வுகளுக்குச் சிறந்தது.', adviceEn: 'Auspicious! Promotes safety, well-being, healing & home harmony.' },
  { num: 5, ta: 'பிரத்யக் தாரை', en: 'Pratyak Tara (5th)', auspicious: false, adviceTa: 'தடைகள் வரக்கூடிய தாரை — வழக்கமான பணிகளை மட்டும் நிதானமாகச் செய்யவும்.', adviceEn: 'Possible friction — keep routines simple and avoid confrontations.' },
  { num: 6, ta: 'சாதக தாரை', en: 'Sadhaka Tara (6th)', auspicious: true, adviceTa: 'காரிய சித்தி தரும் தாரை! தேர்வு, நேர்காணல் மற்றும் திட்டங்களை வெற்றிகரமாக முடிக்கலாம்.', adviceEn: 'Success-giving! Great for exams, interviews, career & goal execution.' },
  { num: 7, ta: 'வத தாரை', en: 'Vadha Tara (7th)', auspicious: false, adviceTa: 'கவனம் தேவை — முக்கிய சுப காரியங்கள் மற்றும் பெரிய முதலீடுகளைத் தவிர்க்கவும்.', adviceEn: 'Inauspicious — postpone auspicious ceremonies and major investments.' },
  { num: 8, ta: 'மைத்ர தாரை', en: 'Mitra Tara (8th)', auspicious: true, adviceTa: 'நட்பு மற்றும் ஒத்துழைப்பு தரும் தாரை — கூட்டாண்மை, சந்திப்புகளுக்கு உகந்தது.', adviceEn: 'Friendly & supportive — great for partnerships, networking & diplomacy.' },
  { num: 9, ta: 'பரம மைத்ர தாரை', en: 'Parama Mitra Tara (9th)', auspicious: true, adviceTa: 'அதி உன்னதமான தாரை! அனைத்து சுப நிகழ்வுகள், திருமணம் மற்றும் ஆன்மிகத்திற்கு மிகச் சிறந்தது.', adviceEn: 'Supremely Auspicious! Best star compatibility for weddings, blessings & launches.' },
];

export function extractPrimaryNakshatraIndex(nakshatraText: string): number {
  const firstPart = (nakshatraText || '').split('பின்பு')[0] || nakshatraText || '';
  for (let i = 0; i < NAKSHATRA_MAP.length; i++) {
    if (firstPart.includes(NAKSHATRA_MAP[i].ta)) return i;
  }
  const aliasMatches: Array<[string, number]> = [
    ['அஸ்வினி', 0],
    ['கிருத்திகை', 2],
    ['மிருகசீரிடம்', 4],
    ['அஸ்தம்', 12],
    ['ஸ்வாதி', 14],
    ['பூராட்டாதி', 24],
  ];
  for (const [alias, idx] of aliasMatches) {
    if (firstPart.includes(alias)) return idx;
  }
  return 0;
}

export function calculateTarabalam(janmaStarIndex: number, dayNakshatraIndex: number) {
  const diff = (dayNakshatraIndex - janmaStarIndex + 27) % 27;
  const taraIdx = diff % 9; // 0 => 1st (Janma), 1 => 2nd (Sampat), ... 8 => 9th (Parama Mitra)
  return {
    dayStar: NAKSHATRAS_ORDERED[dayNakshatraIndex],
    tara: TARA_RESULTS[taraIdx],
  };
}

// ============================================================================
// 6. DETAILED 12-RASI DAILY INSIGHTS (CAREER, FINANCE, FAMILY/HEALTH, LUCKY)
// ============================================================================

export interface DetailedRasiInsight {
  word: string;
  tone: 'auspicious' | 'neutral' | 'caution';
  summary: string;
  career: string;
  finance: string;
  familyHealth: string;
  luckyNumber: number;
  luckyColor: string;
}

const RASI_PROFILES: Record<string, {
  baseNum: number;
  colorTa: string;
  colorEn: string;
  careerTa: Record<'auspicious' | 'neutral' | 'caution', string>;
  careerEn: Record<'auspicious' | 'neutral' | 'caution', string>;
  financeTa: Record<'auspicious' | 'neutral' | 'caution', string>;
  financeEn: Record<'auspicious' | 'neutral' | 'caution', string>;
  familyTa: Record<'auspicious' | 'neutral' | 'caution', string>;
  familyEn: Record<'auspicious' | 'neutral' | 'caution', string>;
}> = {
  mesham: {
    baseNum: 9,
    colorTa: 'சிவப்பு / பவளம்',
    colorEn: 'Coral Red',
    careerTa: {
      auspicious: 'தொழில் முயற்சிகளில் துணிச்சலான முன்னேற்றமும் மேலதிகாரிகள் பாராட்டும் கிட்டும்.',
      neutral: 'வழக்கமான அலுவலகப் பணிகளில் கவனம் செலுத்தித் திட்டங்களைச் சீரமைக்கவும்.',
      caution: 'வேலை இடத்தில் அவசர வாதங்களைத் தவிர்த்து நிதானமாகச் செயல்படவும்.',
    },
    careerEn: {
      auspicious: 'Bold leadership at work earns recognition and speeds up pending tasks.',
      neutral: 'Focus on organizing existing responsibilities rather than rushing new pitches.',
      caution: 'Avoid impulsive debates with colleagues; verify details before committing.',
    },
    financeTa: {
      auspicious: 'முடங்கிய பணம் கைக்கு வரவும் புதிய வருமான வாய்ப்புகளும் அமையும்.',
      neutral: 'வரவு செலவைச் சமநிலையில் வைத்துச் சேமிப்பில் கவனம் செலுத்துங்கள்.',
      caution: 'அவசரக் கடன் அல்லது தேவையற்ற ஆடம்பரச் செலவுகளைத் தள்ளிப் போடவும்.',
    },
    financeEn: {
      auspicious: 'Pending dues may clear alongside encouraging trade inflows.',
      neutral: 'Keep daily budgets steady and review recurring expenses calmly.',
      caution: 'Postpone speculative spending or unplanned lending today.',
    },
    familyTa: {
      auspicious: 'வீட்டில் உற்சாகமும் உடல் ஆரோக்கியத்தில் சுறுசுறுப்பும் நிறைந்திருக்கும்.',
      neutral: 'குடும்பத்தினருடன் இனிமையான உரையாடல் மன அமைதி தரும்.',
      caution: 'உணவு நேரத்தை ஒழுங்குபடுத்திச் சிறு தலைவலி, சோர்வைத் தவிர்க்கவும்.',
    },
    familyEn: {
      auspicious: 'Cheerful home atmosphere and high physical energy throughout the day.',
      neutral: 'Calm conversations at home bring reassurance and clarity.',
      caution: 'Stay hydrated and avoid skipping meals to prevent fatigue.',
    },
  },
  rishabam: {
    baseNum: 6,
    colorTa: 'வெள்ளை / சந்தனம்',
    colorEn: 'Ivory White',
    careerTa: {
      auspicious: 'கலை, வியாபாரம் மற்றும் நிர்வாகத் துறைகளில் நிலையான வெற்றி கிடைக்கும்.',
      neutral: 'பொறுமையுடன் பணிகளை முடிப்பதால் சக ஊழியர்களின் ஒத்துழைப்பு கிட்டும்.',
      caution: 'பணியிட மாற்றம் அல்லது முக்கிய ஒப்பந்தங்களில் அவசரப்பட வேண்டாம்.',
    },
    careerEn: {
      auspicious: 'Steady progress in business, creative fields, and client negotiations.',
      neutral: 'Patient follow-through wins quiet support from team members.',
      caution: 'Double-check paperwork before signing agreements or shifting schedules.',
    },
    financeTa: {
      auspicious: 'குடும்பத் தேவைக்கான நகை, பொருள் சேர்க்கை மற்றும் லாபம் உண்டாகும்.',
      neutral: 'நிலையான வருமானம் தொடரும்; நீண்டகால சேமிப்பைப் பற்றிச் சிந்திக்கலாம்.',
      caution: 'விலை உயர்ந்த பொருட்களை வாங்கும் முன் விலை ஒப்பீடு செய்வது நல்லது.',
    },
    financeEn: {
      auspicious: 'Favorable inflows supporting household upgrades and savings.',
      neutral: 'Stable cash flow; ideal day to plan long-term deposits.',
      caution: 'Compare prices carefully before committing to luxury purchases.',
    },
    familyTa: {
      auspicious: 'குடும்பத்தில் சுப நிகழ்வுப் பேச்சுவார்த்தையும் மகிழ்ச்சியும் கூடும்.',
      neutral: 'பெரியோர்களின் ஆலோசனை வீட்டுப் பிரச்சனைகளுக்குத் தீர்வு தரும்.',
      caution: 'தொண்டை மற்றும் குரல் ஆரோக்கியத்தில் கவனம் தேவை; குளிர்ச்சியான உணவு தவிர்க்கவும்.',
    },
    familyEn: {
      auspicious: 'Warm family gatherings and harmonious domestic discussions.',
      neutral: 'Guidance from elders helps resolve minor household decisions.',
      caution: 'Protect throat health and favor warm, home-cooked meals.',
    },
  },
  mithunam: {
    baseNum: 5,
    colorTa: 'பச்சை',
    colorEn: 'Emerald Green',
    careerTa: {
      auspicious: 'தகவல் தொடர்பு, எழுத்து, வியாபார ஒப்பந்தங்களில் சிறப்பான பலன் கிட்டும்.',
      neutral: 'பல பணிகளை ஒரே நேரத்தில் செய்யாமல் முன்னுரிமை அடிப்படையில் முடிக்கவும்.',
      caution: 'சொற்களில் கவனமும் மின்னஞ்சல்/தகவல் பரிமாற்றத்தில் தெளிவும் அவசியம்.',
    },
    careerEn: {
      auspicious: 'Communication, writing, and commercial meetings bring strong results.',
      neutral: 'Prioritize one task at a time instead of splitting focus.',
      caution: 'Review messages carefully to prevent misunderstandings at work.',
    },
    financeTa: {
      auspicious: 'சிறு முதலீடுகளும் வியாபாரக் கணக்குகளும் எதிர்பார்த்த லாபம் தரும்.',
      neutral: 'வரவுக்கேற்ப செலவு செய்து நிதி நிலையைச் சீராகப் பராமரிக்கவும்.',
      caution: 'ஆன்லைன் பரிவர்த்தனைகளில் கவனத்துடன் இருப்பது நலம்.',
    },
    financeEn: {
      auspicious: 'Smart commercial trades and brokerage efforts yield gains.',
      neutral: 'Balanced income and expenses keep savings intact.',
      caution: 'Verify digital payment details twice before confirming transfers.',
    },
    familyTa: {
      auspicious: 'நண்பர்கள் மற்றும் உறவினர்களின் வருகையால் வீட்டில் கலகலப்பு கூடும்.',
      neutral: 'சகோதர-சகோதரிகளுடன் அன்பான தகவல் பரிமாற்றம் நிகழும்.',
      caution: 'போதுமான தூக்கமும் கண் ஓய்வும் எடுத்துக்கொள்வது அவசியம்.',
    },
    familyEn: {
      auspicious: 'Lively visits or calls from friends and relatives lift spirits.',
      neutral: 'Supportive conversations with siblings or neighbors.',
      caution: 'Limit late-night screen time and get adequate rest.',
    },
  },
  katakam: {
    baseNum: 2,
    colorTa: 'வெண்மை / முத்து',
    colorEn: 'Pearl White',
    careerTa: {
      auspicious: 'மக்கள் தொடர்பு, உணவு, மருத்துவம் மற்றும் சேவைத் துறைகளில் உயர்வு உண்டு.',
      neutral: 'உணர்ச்சிவசப்படாமல் தொழில்முறை அணுகுமுறையுடன் செயல்படுங்கள்.',
      caution: 'பணிச் சுமையால் மனச்சோர்வு ஏற்படாமல் திட்டமிட்டு வேலை செய்யவும்.',
    },
    careerEn: {
      auspicious: 'Caregiving, hospitality, education, and public service shine today.',
      neutral: 'Keep decisions objective rather than overly emotional.',
      caution: 'Break large assignments into smaller steps to avoid overwhelm.',
    },
    financeTa: {
      auspicious: 'வீடு, நிலம் மற்றும் தாய்வழி ஆதரவால் நிதி நிலை மேம்படும்.',
      neutral: 'அத்தியாவசிய வீட்டுச் செலவுகள் கட்டுக்குள் இருக்கும்.',
      caution: 'மற்றவர்களுக்காகப் பிணைக் கையெழுத்து இடுவதைத் தவிர்க்கவும்.',
    },
    financeEn: {
      auspicious: 'Property matters and family support strengthen financial stability.',
      neutral: 'Household expenses remain manageable and predictable.',
      caution: 'Avoid standing surety or lending large sums informally.',
    },
    familyTa: {
      auspicious: 'தாயார் மற்றும் குடும்பத்தினரின் அன்பால் மன நிறைவு உண்டாகும்.',
      neutral: 'இறை வழிபாடும் தியானமும் மன அமைதியைத் தரும்.',
      caution: 'வயிறு மற்றும் சீரண ஆரோக்கியத்திற்கு எளிய சைவ உணவு சிறந்தது.',
    },
    familyEn: {
      auspicious: 'Deep emotional comfort and warmth from family members.',
      neutral: 'Quiet prayer or evening meditation restores inner calm.',
      caution: 'Choose light, easily digestible food for digestive comfort.',
    },
  },
  simmam: {
    baseNum: 1,
    colorTa: 'தங்க மஞ்சள் / ஆரஞ்சு',
    colorEn: 'Saffron Gold',
    careerTa: {
      auspicious: 'அரசுப் பணிகள், தலைமைப் பொறுப்பு மற்றும் மேடைப் பேச்சுகளில் வெற்றி கிட்டும்.',
      neutral: 'தன்னம்பிக்கையுடன் பணியாற்றித் திட்டங்களை உரிய நேரத்தில் முடியுங்கள்.',
      caution: 'அதிகாரத் தொனியைக் குறைத்து அனைவரையும் அரவணைத்துச் செல்லவும்.',
    },
    careerEn: {
      auspicious: 'Leadership roles, government work, and presentations earn praise.',
      neutral: 'Steady confidence keeps projects moving smoothly on schedule.',
      caution: 'Stay receptive to team feedback and avoid rigid stances.',
    },
    financeTa: {
      auspicious: 'பதவி உயர்வு அல்லது ஊக்கத்தொகை மூலம் பொருளாதார வளர்ச்சி உண்டு.',
      neutral: 'முதலீடுகளை நிதானமாகப் பரிசீலித்து முடிவெடுக்கவும்.',
      caution: 'கௌரவத்திற்காக அதிகம் செலவு செய்வதைத் தவிர்க்கவும்.',
    },
    financeEn: {
      auspicious: 'Bonus, recognition, or authority-driven revenue lifts finances.',
      neutral: 'Review portfolios patiently before making changes.',
      caution: 'Avoid prestige-driven overspending today.',
    },
    familyTa: {
      auspicious: 'குடும்பத்தில் உங்கள் மதிப்பும் மரியாதையும் உயரும் இனிய நாள்.',
      neutral: 'தந்தை வழியில் நற்செய்தியும் ஆசியும் கிடைக்கும்.',
      caution: 'வெயில் மற்றும் இரத்த அழுத்தத்தில் கவனம் செலுத்தி ஓய்வெடுக்கவும்.',
    },
    familyEn: {
      auspicious: 'Respect and warmth from elders and children alike.',
      neutral: 'Positive news or guidance from paternal relatives.',
      caution: 'Take short breaks from heat and monitor stress levels.',
    },
  },
  kanni: {
    baseNum: 5,
    colorTa: 'இளம் பச்சை',
    colorEn: 'Sage Green',
    careerTa: {
      auspicious: 'கணக்கு, தணிக்கை, தொழில்நுட்பம் மற்றும் பகுப்பாய்வுப் பணிகளில் துல்லியம் கூடும்.',
      neutral: 'சிறிய விவரங்களைச் சரிபார்த்துப் பணிகளை நேர்த்தியாக முடிக்கவும்.',
      caution: 'மற்றவர்களின் குறைகளைப் பெரிதுபடுத்தாமல் அமைதியாகப் பணியாற்றவும்.',
    },
    careerEn: {
      auspicious: 'Analytical, accounting, and software tasks proceed with precision.',
      neutral: 'Attention to detail keeps quality high across routine tasks.',
      caution: 'Avoid over-critiquing coworkers; focus on constructive fixes.',
    },
    financeTa: {
      auspicious: 'கணக்கு வழக்குகளில் இருந்த சிக்கல் தீர்ந்து பண வரவு சீராகும்.',
      neutral: 'திட்டமிட்ட பட்ஜெட் மூலம் சேமிப்பு உயரும்.',
      caution: 'சிறிய ரசீதுகள் மற்றும் வரி ஆவணங்களைப் பத்திரமாகச் சரிபார்க்கவும்.',
    },
    financeEn: {
      auspicious: 'Pending reconciliations settle cleanly with steady gains.',
      neutral: 'Disciplined budgeting keeps monthly savings on track.',
      caution: 'Double-check invoices and tax paperwork before filing.',
    },
    familyTa: {
      auspicious: 'வீடு சுத்தம் மற்றும் ஒழுங்கமைப்புப் பணிகளில் குடும்ப ஒத்துழைப்பு கிட்டும்.',
      neutral: 'குழந்தைகளின் கல்வி முன்னேற்றம் மகிழ்ச்சி தரும்.',
      caution: 'நரம்புச் சோர்வு தவிர்க்க நடைப்பயிற்சி மேற்கொள்ளுங்கள்.',
    },
    familyEn: {
      auspicious: 'Smooth household organization and shared family chores.',
      neutral: 'Encouraging updates regarding children’s studies.',
      caution: 'Take a brisk evening walk to clear mental fatigue.',
    },
  },
  thulam: {
    baseNum: 6,
    colorTa: 'இளஞ்சிவப்பு / வெள்ளை',
    colorEn: 'Pastel White',
    careerTa: {
      auspicious: 'கூட்டாண்மைத் தொழில், சட்டப் பணிகள் மற்றும் வடிவமைப்பில் வெற்றி உண்டு.',
      neutral: 'நடுநிலையான அணுகுமுறையால் அலுவலகப் பிரச்சனைகளைச் சுமுகமாகத் தீர்ப்பீர்கள்.',
      caution: 'முடிவெடுப்பதில் தாமதம் செய்யாமல் தெளிவான கால அட்டவணை வகுக்கவும்.',
    },
    careerEn: {
      auspicious: 'Partnerships, legal counsel, and design work flourish today.',
      neutral: 'Diplomatic balance helps resolve workplace friction smoothly.',
      caution: 'Avoid indecision; set clear priorities early in the morning.',
    },
    financeTa: {
      auspicious: 'வியாபாரக் கூட்டாளர்களால் லாபமும் புதிய வாடிக்கையாளர்களும் கிடைப்பர்.',
      neutral: 'வருமானமும் செலவும் சமநிலையில் செல்லும்.',
      caution: 'ஆடம்பர ஆடை-பொருள் செலவுகளைக் கட்டுப்படுத்துவது நலம்.',
    },
    financeEn: {
      auspicious: 'Client referrals and partnership deals boost earnings.',
      neutral: 'Balanced cash flow supports regular commitments.',
      caution: 'Keep impulse lifestyle shopping under check.',
    },
    familyTa: {
      auspicious: 'கணவன்-மனைவி இடையே அன்பும் புரிதலும் அதிகரிக்கும் நன்னாள்.',
      neutral: 'சமூக நிகழ்வுகளில் கலந்துகொண்டு மகிழ்வீர்கள்.',
      caution: 'போதுமான குடிநீர் அருந்தி சிறுநீரக-இடுப்பு ஆரோக்கியத்தைக் காக்கவும்.',
    },
    familyEn: {
      auspicious: 'Harmony and mutual understanding flourish in marriage.',
      neutral: 'Pleasant social interactions brighten the evening.',
      caution: 'Drink plenty of water and maintain good posture at work.',
    },
  },
  viruchigam: {
    baseNum: 9,
    colorTa: 'அடர் சிவப்பு',
    colorEn: 'Crimson',
    careerTa: {
      auspicious: 'ஆராய்ச்சி, மருத்துவம், பொறியியல் மற்றும் சவாலான பணிகளில் வெற்றி கிட்டும்.',
      neutral: 'ரகசியத் திட்டங்களை மற்றவர்களிடம் பகிராமல் அமைதியாகச் செயல்படுங்கள்.',
      caution: 'உணர்ச்சி வேகத்தைக் கட்டுப்படுத்தி மேலதிகாரிகளுடன் இணக்கமாக இருக்கவும்.',
    },
    careerEn: {
      auspicious: 'Research, medicine, engineering, and complex problem-solving thrive.',
      neutral: 'Keep strategic plans confidential until execution is ready.',
      caution: 'Channel intensity calmly; avoid sharp retorts at work.',
    },
    financeTa: {
      auspicious: 'காப்பீடு, பரம்பரை சொத்து அல்லது பழைய முதலீடுகள் கைகொடுக்கும்.',
      neutral: 'கடன் சுமையைக் குறைக்கும் திட்டங்களைச் செயல்படுத்தலாம்.',
      caution: 'அதிக வட்டி அல்லது அபாயகரமான திட்டங்களில் முதலீடு செய்ய வேண்டாம்.',
    },
    financeEn: {
      auspicious: 'Insurance settlements or long-held assets show positive progress.',
      neutral: 'Good day to structure debt repayment systematically.',
      caution: 'Steer clear of high-risk schemes promising quick returns.',
    },
    familyTa: {
      auspicious: 'குலதெய்வ வழிபாடும் குடும்ப ஒற்றுமையும் மன பலத்தைத் தரும்.',
      neutral: 'பழைய மனக்கசப்புகளை மறந்து குடும்பத்துடன் நேரம் செலவிடுங்கள்.',
      caution: 'கூர்மையான கருவிகள் மற்றும் வாகன இயக்கத்தில் கூடுதல் கவனம் தேவை.',
    },
    familyEn: {
      auspicious: 'Ancestral prayers and family solidarity strengthen resolve.',
      neutral: 'Let go of past grievances and enjoy quiet dinner together.',
      caution: 'Drive carefully and stay mindful around sharp tools.',
    },
  },
  dhanusu: {
    baseNum: 3,
    colorTa: 'மஞ்சள்',
    colorEn: 'Turmeric Yellow',
    careerTa: {
      auspicious: 'கல்வி, ஆலோசனை, சட்டம் மற்றும் வெளிநாட்டுத் தொடர்புகளில் முன்னேற்றம் உண்டு.',
      neutral: 'நீண்டகால இலக்குகளை நோக்கி நிதானமாக அடி எடுத்து வையுங்கள்.',
      caution: 'நிறைவேற்ற முடியாத வாக்குறுதிகளைப் பணியிடத்தில் கொடுக்க வேண்டாம்.',
    },
    careerEn: {
      auspicious: 'Teaching, advisory, publishing, and international work excel.',
      neutral: 'Align daily tasks with your long-term career roadmap.',
      caution: 'Avoid overpromising tight deadlines without buffer time.',
    },
    financeTa: {
      auspicious: 'குரு அருளால் நியாயமான வழிகளில் தனலாபம் மற்றும் தான தர்மம் நிகழும்.',
      neutral: 'கல்வி மற்றும் சுய வளர்ச்சிக்கான செலவுகள் பயனுள்ளதாக இருக்கும்.',
      caution: 'பயணச் செலவுகள் எதிர்பார்த்ததை விடச் சற்று அதிகரிக்கலாம்.',
    },
    financeEn: {
      auspicious: 'Ethical earnings and charitable goodwill bring peace and growth.',
      neutral: 'Spending on books, courses, or skill upgrades pays off.',
      caution: 'Budget extra buffer for travel or commuting costs.',
    },
    familyTa: {
      auspicious: 'ஆலய தரிசனம் மற்றும் பெரியோர் ஆசியால் குடும்பத்தில் மகிழ்ச்சி பொங்கும்.',
      neutral: 'ஆன்மிக நூல் வாசிப்பு மனத் தெளிவைத் தரும்.',
      caution: 'தொடை, மூட்டு வலி தவிர்க்க மிதமான உடற்பயிற்சி செய்யவும்.',
    },
    familyEn: {
      auspicious: 'Temple visits and elders’ blessings bring joy to the household.',
      neutral: 'Reading uplifting literature brings evening serenity.',
      caution: 'Gentle stretching helps prevent joint or leg stiffness.',
    },
  },
  makaram: {
    baseNum: 8,
    colorTa: 'கருநீலம்',
    colorEn: 'Royal Blue',
    careerTa: {
      auspicious: 'கடின உழைப்பிற்கு ஏற்ற அங்கீகாரமும் தொழில் நிலைத்தன்மையும் கிடைக்கும்.',
      neutral: 'ஒழுங்குடனும் நேரக் கட்டுப்பாட்டுடனும் பணிகளை முடிப்பது சிறப்பு.',
      caution: 'பணிச் சுமையைத் தனி ஆளாகச் சுமக்காமல் குழுவுடன் பகிர்ந்து கொள்ளுங்கள்.',
    },
    careerEn: {
      auspicious: 'Disciplined hard work earns lasting credibility and promotions.',
      neutral: 'Punctuality and structured planning keep operations steady.',
      caution: 'Delegate routine tasks instead of carrying everything alone.',
    },
    financeTa: {
      auspicious: 'நிலம், கட்டுமானம் மற்றும் சேமிப்புத் திட்டங்களில் நிலையான வளர்ச்சி உண்டு.',
      neutral: 'பழைய பாக்கிகளை வசூலிப்பதில் நிதான வெற்றி கிட்டும்.',
      caution: 'அவசரத் தேவைக்கான அவசர நிதியைச் செலவழிக்காமல் காக்கவும்.',
    },
    financeEn: {
      auspicious: 'Real estate, infrastructure, and fixed savings grow reliably.',
      neutral: 'Steady progress in recovering old receivables.',
      caution: 'Keep emergency reserves untouched today.',
    },
    familyTa: {
      auspicious: 'குடும்பப் பொறுப்புகளைச் சிறப்பாக நிறைவேற்றிப் பாராட்டு பெறுவீர்கள்.',
      neutral: 'வீட்டுப் பெரியவர்களின் உடல் நலனில் அக்கறை காட்டுங்கள்.',
      caution: 'முழங்கால் மற்றும் எலும்பு ஆரோக்கியத்திற்கு கால்சியம் சத்துள்ள உணவு தேவை.',
    },
    familyEn: {
      auspicious: 'Fulfilling family duties earns quiet appreciation.',
      neutral: 'Check in on senior family members’ comfort and medicines.',
      caution: 'Prioritize posture and calcium-rich meals for bone comfort.',
    },
  },
  kumbam: {
    baseNum: 8,
    colorTa: 'ஊதா / நீலம்',
    colorEn: 'Indigo Blue',
    careerTa: {
      auspicious: 'புதுமையான சிந்தனை, தொழில்நுட்பம் மற்றும் சமூகப் பணிகளில் பாராட்டு கிட்டும்.',
      neutral: 'குழுப் பணிகளில் புதிய கருத்துக்களைத் தயங்காமல் முன்வையுங்கள்.',
      caution: 'விதிகளை மீறாமல் நிறுவன நடைமுறைகளை மதித்துச் செயல்படுங்கள்.',
    },
    careerEn: {
      auspicious: 'Innovation, technology, and community projects gain momentum.',
      neutral: 'Share fresh ideas constructively during team standups.',
      caution: 'Follow standard organizational protocols carefully.',
    },
    financeTa: {
      auspicious: 'நண்பர்கள் மற்றும் நெட்வொர்க் மூலம் எதிர்பாராத லாப வாய்ப்பு அமையும்.',
      neutral: 'தொழில்நுட்பம் சார்ந்த செலவுகள் தேவைக்கேற்ப இருக்கும்.',
      caution: 'நண்பர்களிடம் பெரிய அளவில் கடன் கொடுக்கல் வாங்கல் தவிர்க்கவும்.',
    },
    financeEn: {
      auspicious: 'Professional networks open promising income avenues.',
      neutral: 'Measured spending on gadgets or subscriptions stays balanced.',
      caution: 'Keep friendships separate from large financial loans.',
    },
    familyTa: {
      auspicious: 'சமூக சேவையும் நண்பர்களின் சந்திப்பும் மன மகிழ்ச்சி தரும்.',
      neutral: 'குடும்பத்தினரின் தனிப்பட்ட விருப்பங்களுக்கு மதிப்பளியுங்கள்.',
      caution: 'இரத்த ஓட்டம் சீராக இருக்கப் போதுமான நடைப்பயிற்சி அவசியம்.',
    },
    familyEn: {
      auspicious: 'Social service and thoughtful friend meetups bring joy.',
      neutral: 'Respect personal space and differing hobbies at home.',
      caution: 'Keep legs active with periodic breaks from sitting.',
    },
  },
  meenam: {
    baseNum: 3,
    colorTa: 'வெளிர் மஞ்சள்',
    colorEn: 'Soft Gold',
    careerTa: {
      auspicious: 'கலை, ஆன்மிகம், கல்வி மற்றும் கற்பனைத் திறன் சார்ந்த பணிகள் சிறக்கும்.',
      neutral: 'அமைதியான சூழலில் படைப்பாற்றல் மிக்க பணிகளைச் செய்யுங்கள்.',
      caution: 'பகல் கனவு காணாமல் அன்றைய முக்கியக் காலக்கெடுவைக் கவனியுங்கள்.',
    },
    careerEn: {
      auspicious: 'Arts, teaching, counseling, and creative planning flourish.',
      neutral: 'Quiet focus unlocks thoughtful, high-quality work.',
      caution: 'Stay anchored to practical deadlines today.',
    },
    financeTa: {
      auspicious: 'புண்ணிய காரியங்களுக்கும் குடும்ப நலனுக்கும் சுபச் செலவுகள் நிகழும்.',
      neutral: 'சேமிப்பும் தர்மமும் மன நிறைவைத் தரும்.',
      caution: 'நன்கு தெரியாத புதிய நபர்களை நம்பிப் பணம் கொடுக்க வேண்டாம்.',
    },
    financeEn: {
      auspicious: 'Meaningful spending on family welfare or charity brings fulfillment.',
      neutral: 'Steady finances support calm day-to-day living.',
      caution: 'Verify credentials before paying unfamiliar vendors.',
    },
    familyTa: {
      auspicious: 'இறை பக்தியும் குடும்ப அமைதியும் இல்லத்தில் நிறைந்திருக்கும்.',
      neutral: 'இசை மற்றும் தியானம் மன அழுத்தத்தை நீக்கும்.',
      caution: 'பாத ஆரோக்கியம் மற்றும் தூக்கத்தின் தரத்தில் கவனம் செலுத்துங்கள்.',
    },
    familyEn: {
      auspicious: 'Spiritual serenity and gentle affection fill the home.',
      neutral: 'Devotional music or meditation brings restful sleep.',
      caution: 'Wear comfortable footwear and unwind before bedtime.',
    },
  },
};

export function getDetailedRasiPalan(
  rasiKey: string,
  rawWord: string,
  weekday: number,
  locale: Locale
): DetailedRasiInsight {
  const insight = getRasiPalanInsight(rawWord, locale);
  const profile = RASI_PROFILES[rasiKey] || RASI_PROFILES.mesham;
  const isTa = locale === 'ta';
  const luckyNumber = ((profile.baseNum + weekday) % 9) + 1;

  return {
    word: insight.word,
    tone: insight.tone,
    summary: insight.guidance,
    career: isTa ? profile.careerTa[insight.tone] : profile.careerEn[insight.tone],
    finance: isTa ? profile.financeTa[insight.tone] : profile.financeEn[insight.tone],
    familyHealth: isTa ? profile.familyTa[insight.tone] : profile.familyEn[insight.tone],
    luckyNumber,
    luckyColor: isTa ? profile.colorTa : profile.colorEn,
  };
}
