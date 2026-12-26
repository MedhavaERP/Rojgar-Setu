// Names: [English, Hindi, Gujarati, Bengali, Odia, Bhojpuri, Assamese, Marathi]
export const SECTORS = [
  { id: 'mill', icon: '🏭', n: ['Mill printing', 'मिल प्रिंटिंग', 'મિલ પ્રિન્ટિંગ', 'মিল প্রিন্টিং', 'ମିଲ୍ ପ୍ରିଣ୍ଟିଂ', 'मिल प्रिंटिंग', 'মিল প্ৰিণ্টিং', 'मिल प्रिंटिंग'],
    skills: ['Rotary', 'Flat bed', 'Colour kitchen', 'Screen setup'] },
  { id: 'embroidery', icon: '🧵', n: ['Embroidery', 'कढ़ाई', 'ભરતકામ', 'এমব্রয়ডারি', 'ଏମ୍ବ୍ରୋଡରୀ', 'कढ़ाई', 'এম্ব্ৰইডাৰী', 'भरतकाम'],
    skills: ['Schiffli', 'Multi-head', 'Sequence', 'Zari'] },
  { id: 'stitching', icon: '✂️', n: ['Stitching', 'सिलाई', 'સિલાઈ', 'সেলাই', 'ସିଲେଇ', 'सिलाई', 'চিলাই', 'शिलाई'],
    skills: ['Overlock', 'Pattern cutting', 'Lehenga', 'Kurti'] },
  { id: 'weaving', icon: '🪡', n: ['Weaving', 'बुनाई', 'વણાટ', 'বুনন', 'ବୁଣାକାମ', 'बुनाई', 'বোৱা কাম', 'विणकाम'],
    skills: ['Rapier', 'Airjet', 'Jacquard', 'Dobby'] },
  { id: 'digital', icon: '🖨️', n: ['Digital print', 'डिजिटल प्रिंट', 'ડિજિટલ પ્રિન્ટ', 'ডিজিটাল প্রিন্ট', 'ଡିଜିଟାଲ ପ୍ରିଣ୍ଟ', 'डिजिटल प्रिंट', 'ডিজিটেল প্ৰিণ্ট', 'डिजिटल प्रिंट'],
    skills: ['Mimaki', 'Epson', 'Sublimation', 'RIP software'] },
  { id: 'foil', icon: '✨', n: ['Foil print', 'फॉइल प्रिंट', 'ફૉઇલ પ્રિન્ટ', 'ফয়েল প্রিন্ট', 'ଫଏଲ୍ ପ୍ରିଣ୍ଟ', 'फॉइल प्रिंट', 'ফইল প্ৰিণ্ট', 'फॉइल प्रिंट'],
    skills: ['Hot stamping', 'Glitter', 'Heat transfer'] },
  { id: 'dyeing', icon: '🎨', n: ['Dyeing', 'रंगाई', 'રંગાઈ', 'রং করা', 'ରଙ୍ଗ କାମ', 'रंगाई', 'ৰং কৰা', 'रंगाई'],
    skills: ['Reactive dyes', 'Pigment', 'Lab dip', 'Jigger'] },
  { id: 'handwork', icon: '🤲', n: ['Handwork', 'हाथ का काम', 'હાથકામ', 'হাতের কাজ', 'ହାତ କାମ', 'हाथ के काम', 'হাতৰ কাম', 'हस्तकला'],
    skills: ['Zardozi', 'Aari', 'Khatli', 'Stone work'] },
  { id: 'yarn', icon: '🧶', n: ['Yarn', 'धागा', 'યાર્ન', 'সুতা', 'ସୂତା', 'धागा', 'সূতা', 'सूत'],
    skills: ['Warping', 'Winding', 'Twisting', 'Spinning'] },
  { id: 'cad', icon: '💻', n: ['CAD design', 'CAD डिज़ाइन', 'CAD ડિઝાઇન', 'CAD ডিজাইন', 'CAD ଡିଜାଇନ୍', 'CAD डिज़ाइन', 'CAD ডিজাইন', 'CAD डिझाइन'],
    skills: ['Photoshop', 'CorelDRAW', 'NedGraphics'] },
];
export const LEVELS = ['helper', 'operator', 'artisan', 'master', 'supervisor', 'matcher', 'designer'];
export const TYPES = [['permanent', '🏠'], ['daily', '📅'], ['partTime', '⏰'], ['contract', '📋']];
export const SHIFTS = ['morning', 'evening', 'night'];
export const PERKS = ['room', 'food', 'overtime', 'advance', 'pf', 'training', 'women', 'home'];
export const REASONS = ['rNoPay', 'rMoney', 'rFake', 'rAbuse'];

export const PLACES = {
  Gujarat: ['Surat', 'Ahmedabad', 'Vadodara', 'Rajkot', 'Bhavnagar', 'Jamnagar', 'Gandhinagar', 'Anand', 'Morbi'],
  Maharashtra: ['Mumbai', 'Bhiwandi', 'Pune', 'Nagpur', 'Nashik', 'Kolhapur', 'Solapur', 'Aurangabad', 'Ichalkaranji'],
  'Uttar Pradesh': ['Lucknow', 'Kanpur', 'Varanasi', 'Agra', 'Noida', 'Meerut', 'Ghaziabad', 'Prayagraj'],
  Bihar: ['Patna', 'Gaya', 'Muzaffarpur', 'Bhagalpur', 'Darbhanga', 'Arrah', 'Purnia', 'Begusarai'],
  'West Bengal': ['Kolkata', 'Howrah', 'Asansol', 'Siliguri', 'Durgapur', 'Malda', 'Bardhaman', 'Haldia'],
  Rajasthan: ['Jaipur', 'Jodhpur', 'Udaipur', 'Kota', 'Ajmer', 'Bikaner', 'Alwar', 'Bhilwara'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Tiruppur', 'Madurai', 'Salem', 'Erode', 'Vellore'],
  Karnataka: ['Bengaluru', 'Mysuru', 'Hubballi', 'Mangaluru', 'Belagavi', 'Davangere'],
  Telangana: ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'],
  'Andhra Pradesh': ['Visakhapatnam', 'Vijayawada', 'Guntur', 'Nellore', 'Kurnool', 'Tirupati'],
  'Madhya Pradesh': ['Bhopal', 'Indore', 'Gwalior', 'Jabalpur', 'Ujjain'],
  Punjab: ['Ludhiana', 'Amritsar', 'Jalandhar', 'Patiala', 'Bathinda', 'Mohali'],
  Haryana: ['Panipat', 'Gurugram', 'Faridabad', 'Ambala', 'Rohtak', 'Hisar'],
  Delhi: ['New Delhi'],
  Kerala: ['Kochi', 'Thiruvananthapuram', 'Kozhikode', 'Thrissur', 'Kannur'],
  Odisha: ['Bhubaneswar', 'Cuttack', 'Rourkela', 'Sambalpur', 'Puri', 'Balasore'],
  Jharkhand: ['Ranchi', 'Jamshedpur', 'Dhanbad', 'Bokaro', 'Deoghar'],
  Assam: ['Guwahati', 'Silchar', 'Dibrugarh', 'Jorhat', 'Nagaon', 'Tinsukia'],
};
export const CITIES = Object.values(PLACES).flat();
export const AREAS = { Surat: ['Udhna', 'Katargam', 'Ring Road', 'Sachin GIDC', 'Pandesara', 'Limbayat', 'Sagrampura', 'Varachha'] };

// Local-script names for the places that matter most; anything else shows as typed.
const PLACE_NAMES = {
  Surat: ['सूरत', 'સુરત', 'সুরাট', 'ସୁରଟ'], Ahmedabad: ['अहमदाबाद', 'અમદાવાદ', 'আহমেদাবাদ', 'ଅହମଦାବାଦ'],
  Bhiwandi: ['भिवंडी', 'ભિવંડી', 'ভিওয়ান্ডি', 'ଭିୱାଣ୍ଡି'], Mumbai: ['मुंबई', 'મુંબઈ', 'মুম্বাই', 'ମୁମ୍ବାଇ'],
  Tiruppur: ['तिरुप्पुर', 'તિરુપુર', 'তিরুপুর', 'ତିରୁପୁର'], Kolkata: ['कोलकाता', 'કોલકાતા', 'কলকাতা', 'କୋଲକାତା'],
  Patna: ['पटना', 'પટના', 'পাটনা', 'ପାଟନା'], Bhubaneswar: ['भुवनेश्वर', 'ભુવનેશ્વર', 'ভুবনেশ্বর', 'ଭୁବନେଶ୍ୱର'],
  Varanasi: ['वाराणसी', 'વારાણસી', 'বারাণসী', 'ବାରାଣସୀ'], 'New Delhi': ['नई दिल्ली', 'નવી દિલ્હી', 'নয়া দিল্লি', 'ନୂଆଦିଲ୍ଲୀ'],
  Katargam: ['कतारगाम', 'કતારગામ', 'কাতারগাম', 'କତାରଗାମ'], 'Ring Road': ['रिंग रोड', 'રિંગ રોડ', 'রিং রোড', 'ରିଙ୍ଗ ରୋଡ୍'],
  Udhna: ['उधना', 'ઉધના', 'উধনা', 'ଉଧନା'], 'Sachin GIDC': ['सचिन GIDC', 'સચિન GIDC', 'সচিন GIDC', 'ସଚିନ୍ GIDC'],
  Pandesara: ['पांडेसरा', 'પાંડેસરા', 'পান্ডেসরা', 'ପାଣ୍ଡେସରା'], Sagrampura: ['सगरामपुरा', 'સગરામપુરા', 'সাগরামপুরা', 'ସଗରାମପୁରା'],
  Varachha: ['वराछा', 'વરાછા', 'ভারাছা', 'ବରାଛା'], Limbayat: ['लिंबायत', 'લિંબાયત', 'লিম্বায়ত', 'ଲିମ୍ବାୟତ'],
};
export const placeAll = (p) => [p, ...(PLACE_NAMES[p] || [])];
const PLACE_LANG = { en: 0, hi: 1, bh: 1, mr: 1, gu: 2, bn: 3, as: 3, or: 4 };
export const place = (lang, p) => {
  if (!p) return '';
  const name = placeAll(p)[PLACE_LANG[lang]] || p;
  return lang === 'as' ? name.replaceAll('র', 'ৰ') : name; // Assamese writes ra differently from Bengali
};

const H = 3600e3, D = 24 * H;

// Sample data. No phone numbers on purpose: a made-up number may belong to a real person.
export function seed(now = Date.now()) {
  const person = (o) => ({ langs: [], skills: [], phone: '', city: 'Surat', area: '', sample: true, available: true, verified: true, suspended: false, private: false, baseRating: null, joined: now - 200 * D, ...o });
  const worker = (id, name, sector, exp, wage, per, area, langs, skills, o) => person({ id, name, role: 'karigar', sector, exp, wage, per, area, langs, skills, ...o });
  const mill = (id, name, sector, area, o) => person({ id, name, role: 'company', sector, area, ...o });
  const vendor = (id, name, sector, area, o) => person({ id, name, role: 'vendor', sector, area, ...o });
  const job = (id, by, sector, level, wage, per, type, n, exp, area, shifts, perks, skills, age, o) => ({
    id, by, sector, level, wage, per, type, n, exp, area, city: 'Surat', shifts, perks, skills, urgent: false, note: '', closed: false, at: now - age, ...o });
  return {
    v: 2, seq: 1000, lang: 'hi', me: null,
    users: [
      worker('w1', 'Md. Imran Sheikh', 'embroidery', 6, 700, 'day', 'Katargam', ['Bengali', 'Hindi'], ['Schiffli', 'Sequence', 'Zari'], { baseRating: [4.8, 28] }),
      worker('w2', 'Sunita Devi', 'stitching', 4, 15, 'piece', 'Limbayat', ['Bhojpuri', 'Hindi'], ['Kurti', 'Overlock'], { private: true, baseRating: [4.5, 19] }),
      worker('w3', 'Raju Barman', 'mill', 8, 20000, 'month', 'Udhna', ['Assamese', 'Hindi'], ['Rotary', 'Flat bed'], { available: false, baseRating: [4.9, 42] }),
      worker('w4', 'Arjun Yadav', 'weaving', 3, 600, 'day', 'Ring Road', ['Bhojpuri', 'Hindi'], ['Rapier', 'Jacquard', 'Dobby'], { verified: false, verifyAsked: true, baseRating: [4.3, 14] }),
      worker('w5', 'Priya Patel', 'cad', 4, 22000, 'month', 'Varachha', ['Gujarati', 'Hindi'], ['Photoshop', 'NedGraphics'], { baseRating: [4.7, 7] }),
      worker('w6', 'Bikash Das', 'dyeing', 6, 650, 'day', 'Sachin GIDC', ['Bengali', 'Odia'], ['Lab dip', 'Reactive dyes'], { baseRating: [4.4, 8] }),
      worker('w7', 'Manas Sahu', 'yarn', 2, 480, 'day', 'Udhna', ['Odia', 'Hindi'], ['Warping', 'Winding'], { verified: false }),
      mill('e1', 'Raza Embroidery Works', 'embroidery', 'Katargam', { baseRating: [4.5, 86] }),
      mill('e2', 'Shree Balaji Textiles', 'mill', 'Udhna', { baseRating: [4.8, 142] }),
      mill('e3', 'Heena Fashion Unit', 'stitching', 'Ring Road', { baseRating: [4.9, 210] }),
      mill('e4', 'New Age Digital Studio', 'digital', 'Pandesara', { baseRating: [4.7, 54] }),
      mill('e5', 'Patel Dyeing & Printing Mills', 'dyeing', 'Sachin GIDC', { baseRating: [4.6, 64] }),
      mill('e6', 'Meera Garments', 'stitching', 'Limbayat', { verified: false, verifyAsked: true, baseRating: [4.1, 32] }),
      mill('e7', 'Sample Zari Unit', 'handwork', 'Limbayat', { verified: false, baseRating: [1.8, 5] }),
      mill('e8', 'Creative Design House', 'cad', 'Varachha', { verified: false }),
      vendor('v1', 'Raza Embroidery Supplies', 'embroidery', 'Katargam'),
      vendor('v2', 'Patel Dye House & Chemicals', 'dyeing', 'Sachin GIDC'),
      vendor('v3', 'Om Yarns', 'yarn', 'Udhna', { verified: false }),
      vendor('v4', 'Digital Ink & Paper Studio', 'digital', 'Ring Road'),
      vendor('v5', 'Foil Masters Surat', 'foil', 'Limbayat', { verified: false }),
      person({ id: 'admin', name: 'Admin', role: 'admin' }),
    ],
    jobs: [
      job('j1', 'e2', 'mill', 'supervisor', 22000, 'month', 'permanent', 2, 3, 'Udhna', ['morning'], ['pf', 'overtime'], ['Rotary', 'Colour kitchen'], 2 * H, { urgent: true }),
      job('j2', 'e1', 'embroidery', 'operator', 650, 'day', 'daily', 5, 1, 'Katargam', ['morning'], ['room', 'food', 'advance'], ['Schiffli', 'Multi-head', 'Sequence'], 0.5 * H, { urgent: true }),
      job('j3', 'e3', 'stitching', 'master', 18000, 'month', 'partTime', 2, 5, 'Ring Road', ['morning'], ['women', 'advance'], ['Pattern cutting', 'Lehenga', 'Overlock'], 1 * D),
      job('j4', 'e6', 'stitching', 'artisan', 14, 'piece', 'contract', 10, 0, 'Limbayat', [], ['home', 'women', 'training'], ['Kurti'], 3 * H, { urgent: true }),
      job('j5', 'e5', 'dyeing', 'matcher', 18500, 'month', 'permanent', 1, 4, 'Sachin GIDC', ['morning', 'evening'], ['pf', 'room'], ['Pigment', 'Reactive dyes', 'Lab dip'], 5 * H),
      job('j6', 'e4', 'digital', 'operator', 16000, 'month', 'permanent', 3, 2, 'Pandesara', ['morning', 'night'], ['pf', 'overtime'], ['Mimaki', 'Epson', 'Sublimation'], 1 * H, { urgent: true }),
      job('j7', 'e2', 'mill', 'helper', 500, 'day', 'daily', 5, 0, 'Udhna', ['morning'], ['room', 'food', 'training'], ['Screen setup'], 6 * H),
      job('j8', 'e8', 'cad', 'designer', 25000, 'month', 'permanent', 2, 2, 'Varachha', ['morning'], ['women'], ['Photoshop', 'NedGraphics'], 2 * D),
      job('j9', 'e2', 'weaving', 'operator', 620, 'day', 'daily', 4, 1, '', ['morning', 'night'], ['room', 'food', 'overtime'], ['Rapier', 'Airjet'], 9 * H, { city: 'Bhiwandi' }),
      job('j10', 'e2', 'yarn', 'helper', 480, 'day', 'daily', 6, 0, '', ['morning'], ['room', 'food', 'training', 'women'], ['Winding'], 20 * H, { city: 'Tiruppur' }),
    ],
    apps: [
      { id: 'a1', job: 'j7', worker: 'w4', status: 'applied', at: now - 3 * H },
      { id: 'a2', job: 'j7', worker: 'w7', status: 'applied', at: now - 5 * H },
      { id: 'a3', job: 'j7', worker: 'w3', status: 'hired', at: now - 40 * D },
      { id: 'a4', job: 'j6', worker: 'w1', status: 'invited', at: now - 1 * H },
      { id: 'a5', job: 'j3', worker: 'w1', status: 'hired', at: now - 90 * D },
    ],
    reviews: [
      { id: 'r1', app: 'a5', from: 'e3', to: 'w1', stars: 5, text: 'समय पर आते हैं, काम साफ है।', at: now - 60 * D },
      { id: 'r2', app: 'a3', from: 'w3', to: 'e2', stars: 5, text: 'দৰমহা সময়মতে পাওঁ।', at: now - 20 * D },
    ],
    contacts: [{ id: 'c1', from: 'e3', to: 'w1', status: 'pending', at: now - 2 * H }],
    reports: [{ id: 'p1', from: 'w4', about: 'e7', reason: 'rNoPay', status: 'open', at: now - 1 * D }],
    types: [],
    typeRequests: [
      { id: 'q1', from: 'w1', text: 'Hand block printing', status: 'pending', at: now - 1 * D },
      { id: 'q2', from: 'w2', text: 'Aari work', status: 'pending', at: now - 2 * D },
    ],
    saved: {},
  };
}
