import { pick } from './i18n.js';

// Names: [English, Hindi, Gujarati, Bengali, Odia]
export const SECTORS = [
  { id: 'embroidery', c: '#6366F1', n: ['Embroidery', 'कढ़ाई', 'ભરતકામ', 'এমব্রয়ডারি', 'ଏମ୍ବ୍ରୋଡରୀ'] },
  { id: 'stitching', c: '#2F7DE1', n: ['Stitching', 'सिलाई', 'સિલાઈ', 'সেলাই', 'ସିଲେଇ'] },
  { id: 'mill', c: '#8B5CF6', n: ['Mill printing', 'मिल प्रिंटिंग', 'મિલ પ્રિન્ટિંગ', 'মিল প্রিন্টিং', 'ମିଲ୍ ପ୍ରିଣ୍ଟିଂ'] },
  { id: 'digital', c: '#E0408F', n: ['Digital print', 'डिजिटल प्रिंट', 'ડિજિટલ પ્રિન્ટ', 'ডিজিটাল প্রিন্ট', 'ଡିଜିଟାଲ ପ୍ରିଣ୍ଟ'] },
  { id: 'weaving', c: '#1FA45B', n: ['Weaving', 'बुनाई', 'વણાટ', 'বুনন', 'ବୁଣାକାମ'] },
  { id: 'dyeing', c: '#0B97B0', n: ['Dyeing', 'रंगाई', 'રંગાઈ', 'রং করা', 'ରଙ୍ଗ କାମ'] },
  { id: 'foil', c: '#D98A06', n: ['Foil print', 'फॉइल प्रिंट', 'ફૉઇલ પ્રિન્ટ', 'ফয়েল প্রিন্ট', 'ଫଏଲ୍ ପ୍ରିଣ୍ଟ'] },
  { id: 'handwork', c: '#DE4242', n: ['Handwork', 'हाथ का काम', 'હાથકામ', 'হাতের কাজ', 'ହାତ କାମ'] },
  { id: 'yarn', c: '#C25A2B', n: ['Yarn', 'धागा', 'યાર્ન', 'সুতা', 'ସୂତା'] },
  { id: 'cad', c: '#119A8B', n: ['CAD design', 'CAD डिज़ाइन', 'CAD ડિઝાઇન', 'CAD ডিজাইন', 'CAD ଡିଜାଇନ୍'] },
];
export const LEVELS = ['helper', 'operator', 'artisan', 'master', 'supervisor'];
export const TYPES = ['permanent', 'daily', 'contract'];
export const SHIFTS = ['morning', 'evening', 'night'];
export const PERKS = ['room', 'food', 'overtime', 'advance', 'pf', 'training', 'women'];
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
export const AREAS = { Surat: ['Katargam', 'Ring Road', 'Udhna', 'Sachin GIDC', 'Pandesara', 'Sagrampura', 'Varachha', 'Limbayat'] };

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
export const place = (lang, p) => (p ? pick(placeAll(p), lang) : '');

const H = 3600e3, D = 24 * H;

// Sample data. No phone numbers on purpose: a made-up number may belong to a real person.
export function seed(now = Date.now()) {
  const worker = (id, name, sector, exp, wage, per, area, langs, skills, o = {}) => ({
    id, name, role: 'karigar', sector, exp, wage, per, area, city: 'Surat', langs, skills, phone: '', sample: true,
    available: true, verified: true, suspended: false, private: false, baseRating: [4.5, 6], joined: now - 200 * D, ...o,
  });
  const boss = (id, name, sector, area, o = {}) => ({
    id, name, role: 'company', sector, area, city: 'Surat', langs: [], skills: [], phone: '', sample: true,
    verified: true, suspended: false, private: false, baseRating: [4.5, 10], joined: now - 300 * D, ...o,
  });
  const job = (id, by, sector, level, wage, per, type, n, exp, area, shifts, perks, age, o = {}) => ({
    id, by, sector, level, wage, per, type, n, exp, area, city: 'Surat', shifts, perks, urgent: false, note: '', closed: false, at: now - age, ...o,
  });
  return {
    v: 1, seq: 1000, lang: null, theme: 'dark', me: null,
    users: [
      worker('w1', 'Imran Sheikh', 'embroidery', 8, 700, 'day', 'Katargam', ['Hindi', 'Bhojpuri'], ['Multi-head machine', 'Zardozi', 'Sequence'], { baseRating: [4.8, 14] }),
      worker('w2', 'Sunita Devi', 'stitching', 5, 550, 'day', 'Ring Road', ['Hindi', 'Bengali'], ['Overlock', 'Kurti', 'Cutting'], { role: 'staff', private: true, baseRating: [4.5, 9] }),
      worker('w3', 'Raju Barman', 'mill', 12, 800, 'day', 'Pandesara', ['Bengali', 'Hindi'], ['Rotary printing', 'Screen setup'], { available: false, baseRating: [4.9, 21] }),
      worker('w4', 'Arjun Yadav', 'weaving', 3, 450, 'day', 'Sachin GIDC', ['Bhojpuri', 'Hindi'], ['Rapier loom', 'Jacquard'], { verified: false, baseRating: [4.2, 4] }),
      worker('w5', 'Priya Patel', 'cad', 4, 22000, 'month', 'Varachha', ['Gujarati', 'Hindi'], ['Photoshop', 'CorelDRAW', 'NedGraphics'], { baseRating: [4.7, 7] }),
      worker('w6', 'Bikash Das', 'dyeing', 6, 650, 'day', 'Sachin GIDC', ['Bengali', 'Odia'], ['Colour matching', 'Lab dip'], { baseRating: [4.4, 8] }),
      worker('w7', 'Manas Sahu', 'yarn', 2, 480, 'day', 'Udhna', ['Odia', 'Hindi'], ['Warping', 'Winding'], { verified: false, baseRating: null }),
      boss('e1', 'Raza Embroidery', 'embroidery', 'Katargam', { role: 'vendor', baseRating: [4.5, 18] }),
      boss('e2', 'Balaji Textiles', 'mill', 'Pandesara', { baseRating: [4.8, 32] }),
      boss('e3', 'Heena Fashion', 'stitching', 'Ring Road', { baseRating: [4.8, 12] }),
      boss('e4', 'New Age Studio', 'digital', 'Udhna', { baseRating: [4.3, 9] }),
      boss('e5', 'Patel Dyeing', 'dyeing', 'Sachin GIDC', { baseRating: [4.6, 15] }),
      boss('e6', 'Star Foils', 'foil', 'Sagrampura', { baseRating: [4.7, 6] }),
      boss('e7', 'Royal Zari House', 'handwork', 'Limbayat', { verified: false, baseRating: [1.8, 5] }),
      boss('e8', 'Creative Designs', 'cad', 'Varachha', { verified: false, baseRating: null }),
      { id: 'admin', name: 'Admin', role: 'admin', sample: true, phone: '', city: 'Surat', langs: [], skills: [], verified: true, joined: now - 400 * D },
    ],
    jobs: [
      job('j1', 'e1', 'embroidery', 'operator', 700, 'day', 'daily', 3, 1, 'Katargam', ['morning', 'evening'], ['overtime', 'advance'], 2 * H, { urgent: true }),
      job('j2', 'e3', 'stitching', 'master', 18000, 'month', 'permanent', 2, 3, 'Ring Road', ['morning'], ['pf', 'women'], 1 * D),
      job('j3', 'e4', 'digital', 'operator', 15000, 'month', 'permanent', 1, 2, 'Udhna', ['morning', 'night'], ['overtime', 'pf'], 5 * H, { urgent: true }),
      job('j4', 'e5', 'dyeing', 'master', 18500, 'month', 'permanent', 2, 3, 'Sachin GIDC', ['morning', 'evening'], ['room', 'pf'], 3 * D),
      job('j5', 'e2', 'mill', 'helper', 500, 'day', 'daily', 5, 0, 'Pandesara', ['morning'], ['room', 'food', 'training'], 6 * H),
      job('j6', 'e6', 'foil', 'master', 22000, 'month', 'permanent', 1, 5, 'Sagrampura', ['morning'], ['pf', 'advance'], 4 * H, { urgent: true }),
      job('j7', 'e8', 'cad', 'artisan', 25000, 'month', 'permanent', 2, 2, 'Varachha', ['morning'], ['women'], 2 * D),
      job('j8', 'e7', 'handwork', 'artisan', 12, 'piece', 'contract', 10, 2, 'Limbayat', [], ['women', 'advance'], 12 * H),
      job('j9', 'e2', 'weaving', 'operator', 620, 'day', 'daily', 4, 1, 'Bhiwandi West', ['morning', 'night'], ['room', 'food', 'overtime'], 9 * H, { city: 'Bhiwandi' }),
      job('j10', 'e2', 'yarn', 'helper', 480, 'day', 'daily', 6, 0, '', ['morning'], ['room', 'food', 'training', 'women'], 20 * H, { city: 'Tiruppur' }),
    ],
    apps: [
      { id: 'a1', job: 'j5', worker: 'w4', status: 'applied', at: now - 3 * H },
      { id: 'a2', job: 'j5', worker: 'w7', status: 'applied', at: now - 5 * H },
      { id: 'a3', job: 'j5', worker: 'w3', status: 'hired', at: now - 40 * D },
      { id: 'a4', job: 'j6', worker: 'w1', status: 'invited', at: now - 1 * H },
      { id: 'a5', job: 'j2', worker: 'w1', status: 'hired', at: now - 90 * D },
    ],
    reviews: [
      { id: 'r1', app: 'a5', from: 'e3', to: 'w1', stars: 5, text: 'समय पर आते हैं, काम साफ है।', at: now - 60 * D },
      { id: 'r2', app: 'a3', from: 'w3', to: 'e2', stars: 5, text: 'পয়সা সময়মতো পাই।', at: now - 20 * D },
    ],
    contacts: [{ id: 'c1', from: 'e3', to: 'w1', status: 'pending', at: now - 2 * H }],
    reports: [{ id: 'p1', from: 'w4', about: 'e7', reason: 'rNoPay', status: 'open', at: now - 1 * D }],
    types: [],
    typeRequests: [
      { id: 'q1', from: 'w1', text: 'Hand block printing', status: 'pending', at: now - 1 * D },
      { id: 'q2', from: 'w2', text: 'Aari work', status: 'pending', at: now - 2 * D },
    ],
    saved: { w1: ['j3'] },
  };
}
