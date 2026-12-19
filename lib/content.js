// All copy comes from wakandaubud.com (docs/source-audit/03-content-inventory.md), condensed but never invented.

export const contact = {
  address: 'Jl. Subak Gunung Sari, Banjar Sumampan, Kemenuh, Gianyar, Bali 80582',
  phone: '+62 361 9086 851',
  tel: '+623619086851',
  wa: '+62 812 3858 5870',
  waLink: 'https://wa.me/6281238585870',
  email: 'sales@wakandaubud.com',
  map: 'https://maps.app.goo.gl/ESrfqBaGHP9zCyAdA',
  ig: 'https://www.instagram.com/wakandaubud/',
  fb: 'https://www.facebook.com/Thewakandaubudapramanaexperience',
  yt: 'https://www.youtube.com/watch?v=mgIotox4lDc',
};

export const heroSlides = [
  { src: '/img/hero-1', alt: 'Aerial view of the pool and the octagonal bamboo roofs of thewakanda among the paddies', pos: '50% 55%' },
  { src: '/img/hero-2', alt: 'A couple resting on a day bed beside the rice field', pos: '50% 60%' },
  { src: '/img/hero-3', alt: 'The resort pool and pavilions at dusk', pos: '50% 50%' },
  { src: '/img/hero-4', alt: 'A flower bath looking out over the paddy', pos: '50% 62%' },
];

export const haven = {
  views: [
    { id: 'gate', label: 'The gateway', src: '/img/gate.webp', alt: 'Two guests at the hexagonal gateway, framed by tropical plants', pos: '50% 40%' },
    { id: 'octagons', label: 'The octagons', src: '/img/octagons.webp', alt: 'Octagonal villas with bamboo roofs and private pools seen from above', pos: '50% 55%' },
    { id: 'paddies', label: 'The paddies', src: '/img/paddies.webp', alt: 'Farmers working the green paddies beside the resort', pos: '50% 50%' },
  ],
};

const suiteIncl = [
  'TheWakanda Ginger Tea welcome drink on arrival',
  'Daily à la carte breakfast',
  'Morning hatha yoga, 7–8 am (on schedule)',
  'Morning walk at 8 am (on schedule)',
  'Afternoon tea, 3–5 pm',
  'One 30-minute photo session in the hotel',
  'Bicycles (subject to availability)',
  'Shuttle to and from Ubud centre (Dalem Puri)',
  'Seasonal fruit basket on arrival',
  'Wi-Fi in the room and public areas',
  'Tea and coffee making facilities, mini bar',
  'Electronic safe deposit box',
  'Complimentary bottled mineral water',
  'Bathroom amenities, bathrobes and slippers',
  'Hot and cold rain shower',
  'IDD telephone',
  'Terrace balcony',
];

// Sides of the octagon: index 0–7, counted clockwise from the bottom (the "you are here" notch).
export const rooms = [
  {
    id: 'junior', name: 'Junior Suite', size: null,
    text: 'Made for couples: hanging bamboo lights, a stone bathtub and a terrace balcony, with a luxurious yet homely feel, a stocked mini bar and a hot and cold rain shower.',
    key: ['Ginger tea welcome drink', 'Daily à la carte breakfast', 'Afternoon tea, 3–5 pm', 'Shuttle to Ubud centre'],
    incl: suiteIncl,
    sides: [
      { at: 0, label: 'Bed', src: 'js-bed', alt: 'Junior Suite bed under a bamboo ceiling, the terrace door open to the garden' },
      { at: 3, label: 'Living', src: 'js-living', alt: 'Junior Suite seating corner and wardrobe' },
      { at: 5, label: 'Stone bathtub', src: 'js-bath', alt: 'Stone bathtub with flowers beside a window of palms' },
    ],
  },
  {
    id: 'premiere', name: 'Premiere Suite', size: null,
    text: 'A sizeable living and dining area with décor that mixes modern and traditional, suited to every kind of traveller, with a stocked mini bar, stone bath and rain shower.',
    key: ['Living and dining area', 'Daily à la carte breakfast', 'Morning hatha yoga', 'Afternoon tea, 3–5 pm'],
    incl: suiteIncl,
    sides: [
      { at: 0, label: 'Bed', src: 'ps-bed', alt: 'Premiere Suite bed beneath hexagon wall art' },
      { at: 2, label: 'Living and terrace', src: 'ps-living', alt: 'Premiere Suite bed, sofa and the doors to the terrace' },
      { at: 5, label: 'Stone bathtub', src: 'ps-bath', alt: 'Stone bathtub prepared with flowers' },
    ],
  },
  {
    id: 'royal', name: 'Royal Wakanda', size: '90 m²',
    text: 'A 90 m² suite with bamboo walls and a large living room, hanging bamboo chandeliers and a stone bathtub: the ideal space for couples to make special memories.',
    key: ['Honeymoon set-up and a small cake', 'One dinner at Sumampan', 'One floating breakfast', 'Morning trek to the waterfall'],
    incl: [
      'Honeymoon set-up with flower decoration and a small cake',
      'One dinner at Sumampan Restaurant',
      'One bottle of wine in the room',
      'One morning cycle or trek to the waterfall with a guide',
      'One floating breakfast',
      'Daily breakfast',
      'Minibar set up once (no refill)',
      'Welcome fruit basket',
      'TheWakanda Ginger Tea welcome drink on arrival',
      'Morning hatha yoga, 7–8 am (on schedule)',
      'Full amenities',
    ],
    sides: [
      { at: 0, label: 'Canopy bed', src: 'rw-bed', alt: 'Royal Wakanda canopy bed under a curved bamboo ceiling' },
      { at: 2, label: 'Living room', src: 'rw-living', alt: 'Royal Wakanda living room opening to the terrace and paddies' },
      { at: 5, label: 'Terrace and paddy view', src: 'rw-terrace', alt: 'Hanging rattan chair on the terrace above the rice field' },
    ],
  },
  {
    id: 'paddies', name: 'One Bedroom Paddies Pool Villa', size: '100 m²', pool: true,
    text: 'Your private paradise: a 100 m² villa with its own pool over the paddies, unparalleled comfort and breathtaking views, an intimate romance made for a honeymoon in Bali.',
    key: ['Private pool', 'One floating breakfast', 'Bottle of wine on arrival', 'Romantic room decoration'],
    incl: [
      'One bottle of wine on arrival',
      'One floating breakfast',
      'Romantic room decoration',
      '30-minute photo session',
      'Morning activities',
      'Daily afternoon tea',
      'Shuttle service',
      '21% government tax and service included',
    ],
    sides: [
      { at: 0, label: 'Bed', src: 'pv-bed', alt: 'Villa bed facing glass doors and the paddies' },
      { at: 2, label: 'Paddy view', src: 'pv-view', alt: 'Villa bedroom with a desk at the window over the rice field' },
      { at: 4, label: 'Private pool', src: 'pv-pool', alt: 'Private pool and sun loungers in front of the villa' },
      { at: 6, label: 'Stone bathtub', src: 'pv-bath', alt: 'Open bathroom with a stone bathtub and an orchid' },
    ],
  },
  {
    id: 'authentic', name: 'Authentic One Bedroom Pool Villa', size: '100 m²', pool: true,
    text: 'A 100 m² villa presenting authentic Balinese intimate romance, with a private pool on the edge of the rice field: suitable for your honeymoon journey in Bali.',
    key: ['Private pool on the paddies', 'Honeymoon decoration', 'A slice of cake'],
    incl: ['Honeymoon decoration and a slice of cake', 'Private pool', 'Ask us for the full list of benefits on your dates'],
    sides: [
      { at: 0, label: 'Private pool', src: 'av-pool', alt: 'Private pool and loungers beside the villa window, paddies behind' },
      { at: 3, label: 'Terrace', src: 'av-terrace', alt: 'Pool terrace with a table and chairs in front of the villa' },
      { at: 5, label: 'Bathroom', src: 'av-bath', alt: 'Bathroom with a carved door, stone tub and round mirror' },
    ],
  },
];

export const venues = [
  {
    id: 'resto', tab: 'Sumampan Restaurant', src: '/img/resto.webp', alt: 'Sumampan Restaurant under its bamboo roof, set for dinner over the paddies',
    text: 'Local delicacies beside western cuisine, cooked from fresh ingredients by passionate chefs under a roof of wood, bamboo and stone, framed by the rice fields.',
    facts: [['Open', '7 am – 11 pm'], ['Call', '+62 812 3858 5870']], page: 0,
  },
  {
    id: 'bar', tab: 'Bamboo Pool Bar', src: '/img/bar.webp', alt: 'A drink being served at the pool bar beside the infinity pool',
    text: 'Day-time relaxation or evening vibes, with some of the best views of the resort: light bites, signature cocktails and a swim-up bar in the pool.',
    facts: [['Where', 'Beside the pool'], ['Cocktails', 'From 140k']], page: 2,
  },
  {
    id: 'spa', tab: 'Madu Spa', src: '/img/spa.webp', alt: 'Madu Spa treatment room with two beds, flowers and garden windows',
    text: 'Professional therapists, Balinese healing traditions and a signature honey body mask: private and couple’s massages, scrubs, flower baths and facials to refresh body and mind.',
    facts: [['Open', '9 am – 9 pm'], ['Packages', 'Book one day ahead']], page: 4,
  },
  {
    id: 'evening', tab: 'Evenings', src: '/img/evening.webp', alt: 'A guest dining at a table by the restaurant rail as the light fades',
    text: 'Weekly dinners at Sumampan: the Nusantara buffet with rindik gamelan on Tuesday, Balinese dance on Thursday, steaks and acoustic music on Sunday, and every full moon.',
    facts: [['Time', '7 – 9 pm'], ['From', '175k++']], page: 6,
  },
];

// Menu book: eight pages, two per spread. Prices in thousand rupiah, ++ (excluding 21% tax and service).
export const menuPages = [
  { title: 'Chef’s specialty', note: 'Sumampan Restaurant', items: [
    ['Nasi Goreng SU.KU.', 'Balinese fried rice with suna cekuh, chicken satay, egg', '145k'],
    ['Na.Ku.Li.', 'Crispy eel, Balinese vegetables and soup, sambal matah', '195k'],
    ['Sate Serapah Kuning', 'Grilled chicken satay, yellow spice sauce, jukut urab', '140k'],
    ['Babi Rajang', 'Pork in hand-chopped bumbu rajang, nasi sela, sate lilit', '205k'],
    ['Asian Rijsttaffel', 'A tour of Asian flavours for two', '600k for two'],
  ] },
  { title: 'Wakanda mornings', note: 'Breakfast and tea', items: [
    ['Wakanda Breakfast', 'Loloh kunyit, pisang lawe, then bubuh Sumampan or lontong sayur', 'Guests'],
    ['Nusantara Breakfast', 'Nasi goreng, mie goreng, bubur ayam or nasi campur', 'Guests'],
    ['Healthy Breakfast', 'Tuna poke, pesto chicken bowl, smoothie bowl', 'Guests'],
    ['Royal Wakanda Tea', 'Jajan pasar, chocolate cake, sandwich, coffee or tea', '125k for two'],
  ] },
  { title: 'Signature creations', note: 'Bamboo Pool Bar', items: [
    ['Wakanda Spritz', 'Gin, lemongrass, elderflower, kaffir lime, tonic', '160k'],
    ['Blush of Ubud', 'Balinese arak, gin, elderflower, rose, lime', '140k'],
    ['Lychee Blossom', 'Vodka, lychee, elderflower, lime', '160k'],
    ['Passion Paradise', 'Vodka, fresh passion fruit, vanilla, lime', '160k'],
    ['Tiki Tango', 'Light rum, coffee liqueur, pineapple, coconut cream', '160k'],
  ] },
  { title: 'Tropical refreshers', note: 'Without alcohol', items: [
    ['Tropic Coco', 'Pineapple, coconut, passion fruit, vanilla, lime', '70k'],
    ['Virgin Mojito', 'Mint, lime, soda', '60k'],
    ['Lychee Colada', 'Coconut cream, lychee, pineapple', '65k'],
    ['Green Slim', 'Cucumber, green apple, ginger, lime', '70k'],
    ['Fresh Young Coconut', 'The whole coconut', '65k'],
  ] },
  { title: 'Massages', note: 'Madu Spa', items: [
    ['Traditional Balinese', 'Long strokes, pressure points, palm pressure', '635k · 60 min'],
    ['Madu Signature', 'Pressure-point massage and warm honey body mask', '820k · 90 min'],
    ['Warm Stone', 'Heated stones on the back and shoulders', '880k · 90 min'],
    ['Soothing Herbal', 'Warm herbal compresses', '910k · 90 min'],
    ['Foot Reflexology', 'Pressure points of the feet and legs', '450k · 30 min'],
  ] },
  { title: 'Packages and baths', note: 'Madu Spa', items: [
    ['Heaven Inside', '180 min: massage, coconut scrub, yogurt mask, flower bath, wine', '1,450k'],
    ['Wakanda Romance', '180 min: massage, chocolate scrub, honey mask, facial, bubble bath', '1,300k'],
    ['Flower Bath', '45 min, with wine and chocolate cake', '695k'],
    ['Citrus Bath', '45 min, with fresh juice and salad', '660k'],
    ['Spice Herbal Bath', '45 min, with ginger tea and cookies', '595k'],
  ] },
  { title: 'Weekly dinners', note: '7 – 9 pm at Sumampan', items: [
    ['Tuesday · Nusantara Archipelago', 'All-you-can-eat Indonesian buffet, live rindik gamelan', '395k++'],
    ['Thursday · Balinese Culture Dinner', 'Four courses, live Balinese dance', '375k++'],
    ['Every full moon · Balinese Culture', 'Three courses, live Balinese dance', '400k++'],
    ['Sunday · Sizzle & Soul', 'Steaks from the grill and acoustic music', '175k – 295k++'],
  ] },
  { title: 'Private dining', note: 'On request', items: [
    ['Romantic Candle Light Dinner', 'At the Yoga Pavilion, with flowers and candlelight', 'Ask us'],
    ['Private Balinese Cooking', 'From 12 pm with our chefs, then lunch at Sumampan', 'Ask us'],
    ['Floating breakfast', 'Served on the water of your pool', 'Ask us'],
  ] },
];

const free = 'Free for guests';
const charge = 'Extra charge';
export const activities = {
  gym: { name: 'Gym with a rice-field view', tag: free, src: '/img/gym.webp', alt: 'The open-air gym looking over the paddies', note: 'Open every day from 7 am to 8 pm, with machines and free weights facing the rice field. Complimentary for every in-house guest.' },
  yoga: { name: 'Morning hatha yoga', tag: free, src: '/img/yoga.webp', alt: 'A guest in a yoga pose on the bamboo shala above the paddies', note: 'Tuesday, Thursday and Saturday from 7 to 8 am in the open-air yoga shala, raised above the resort. Classes suit every level.' },
  walk: { name: 'Morning walk', tag: free, src: '/img/walk.webp', alt: 'A guest walking along the paddies in a white dress', note: 'Monday, Wednesday and Friday at 8 am from the lobby: our team leads you around the rice fields, into small temples and to meet the farmers.' },
  cycling: { name: 'Waterfall cycling', tag: charge, src: '/img/cycling.webp', alt: 'The Poh Gading waterfall in the jungle', note: 'Every morning at 8 am a guide rides with you through villages to the Poh Gading waterfall. Ticket, water and a fresh young coconut on return are included.' },
  cooking: { name: 'Private Balinese cooking', tag: 'On request', src: '/img/cooking.webp', alt: 'Guests cooking with the chef in the yoga pavilion', note: 'From 12 pm, about two hours with our chefs in the yoga pavilion, then lunch at Sumampan. You take the recipe home.' },
  tea: { name: 'Afternoon tea', tag: free, src: '/img/tea.webp', alt: 'A chilled drink on a wooden table', note: 'Every afternoon from 3 to 5 pm for in-house guests: something sweet and a cup of tea or coffee between the pool and the paddies.' },
  culture: { name: 'Balinese genuine activities', tag: free, src: '/img/culture.webp', alt: 'Guests making Balinese offerings with a host in the shala', note: 'Every Sunday at 3 pm in the yoga shala: make Balinese offerings, try Balinese dance and wear the traditional dress.' },
  purify: { name: 'Purification ritual', tag: charge, src: '/img/purify.webp', alt: 'A Balinese priest blessing a guest by the water', note: 'Guided by a Balinese priest, the ritual clears negative energy and aligns body, mind and spirit. Ask reception to arrange it.' },
  nusantara: { name: 'Nusantara Archipelago dinner', tag: '395k++', src: '/img/dish-3.webp', alt: 'An Indonesian dish on a wooden table', note: 'An all-you-can-eat journey through Indonesian dishes, with live rindik gamelan. Every Tuesday, 7 to 9 pm.' },
  culturedinner: { name: 'Balinese Culture Dinner', tag: '375k++', src: '/img/evening.webp', alt: 'Dinner at Sumampan as evening falls', note: 'Four Balinese courses with a live Balinese dance performance. Every Thursday, 7 to 9 pm.' },
  sizzle: { name: 'Sizzle & Soul Sunday', tag: '175k – 295k++', src: '/img/dish-1.webp', alt: 'A grilled plate at Sumampan', note: 'Let the steak sizzle and the acoustic soothe: Australian sirloin, tenderloin, salmon, tuna or chicken. Every Sunday, 7 to 9 pm.' },
  candle: { name: 'Romantic candle light dinner', tag: 'On request', src: '/img/candle.webp', alt: 'A heart of candles around a table on the lawn at night', note: 'An intimate evening at the yoga pavilion with flowers and flickering candles. Ask reception for your date.' },
};

// Weekday 0 = Sunday (JS getDay)
export const week = [
  ['Sun', [['07:00', 'gym'], ['08:00', 'cycling'], ['15:00', 'culture'], ['15:00', 'tea'], ['19:00', 'sizzle']]],
  ['Mon', [['07:00', 'gym'], ['08:00', 'walk'], ['08:00', 'cycling'], ['12:00', 'cooking'], ['15:00', 'tea'], ['Any', 'purify']]],
  ['Tue', [['07:00', 'yoga'], ['08:00', 'cycling'], ['12:00', 'cooking'], ['15:00', 'tea'], ['19:00', 'nusantara']]],
  ['Wed', [['07:00', 'gym'], ['08:00', 'walk'], ['08:00', 'cycling'], ['12:00', 'cooking'], ['15:00', 'tea'], ['Night', 'candle']]],
  ['Thu', [['07:00', 'yoga'], ['08:00', 'cycling'], ['12:00', 'cooking'], ['15:00', 'tea'], ['19:00', 'culturedinner']]],
  ['Fri', [['07:00', 'gym'], ['08:00', 'walk'], ['08:00', 'cycling'], ['12:00', 'cooking'], ['15:00', 'tea'], ['Any', 'purify']]],
  ['Sat', [['07:00', 'yoga'], ['08:00', 'cycling'], ['12:00', 'cooking'], ['15:00', 'tea'], ['Night', 'candle']]],
];

export const shuttle = { to: ['10:00', '14:00', '18:00', '20:00'], back: ['10:30', '14:30', '18:30'], stop: 'Dalem Puri, Ubud' };

export const offers = [
  { id: 'summer', name: 'A Perfect Summer Escapes Awaits', rule: 'Direct booking', src: '/img/o-summer.webp', alt: 'A couple in a flower bath beside the paddies', benefits: ['Ginger tea welcome drink', 'Daily à la carte breakfast', 'One-time 15% off at Madu Spa', 'One-time 15% off at Sumampan (non-alcoholic drinks)', 'Morning hatha yoga and rice-field walk', 'Daily afternoon tea, 3–5 pm', 'One 30-minute photo session', 'Bicycles (subject to availability)', 'Shuttle to Ubud centre (Dalem Puri)'] },
  { id: 'romance', name: 'Romance in Nature Package', rule: 'Minimum 2 nights', src: '/img/o-romance.webp', alt: 'A couple toasting at a candlelit dinner under a heart of lights', benefits: ['One floating breakfast', 'Romantic flowers in the room and bathtub', 'Fresh young coconut in the room', 'Romantic candle light dinner', '60-minute Balinese massage for the couple', '30-minute photo session in the hotel'] },
  { id: 'nature', name: 'Nature Adventure Package', rule: 'Minimum 2 nights', src: '/img/o-nature.webp', alt: 'A guest standing below a jungle waterfall', benefits: ['Morning trek to the waterfall with a guide', 'Fresh young coconut after the trek', 'Two-course lunch at Sumampan', '30-minute foot reflexology'] },
  { id: 'stay3', name: 'Stay 3 nights, get a massage', rule: 'Minimum 3 nights', src: '/img/o-3nights.webp', alt: 'Aerial view of a villa pool in the garden', benefits: ['Daily choice of breakfast', 'One 15-minute back or foot massage', 'Morning hatha yoga (on schedule)', 'Rice-field morning walk (on schedule)', 'Afternoon tea, 3–5 pm', 'Seasonal fruit basket on arrival'] },
  { id: 'vintage', name: 'Wakanda Vintage Voyage', rule: 'Minimum 2 nights', src: '/img/o-vintage.webp', alt: 'A red vintage car on a road between paddies, seen from above', benefits: ['Half-day vintage VW tour, about 4 hours', 'Professional driver', 'Scenic spots around Ubud', 'Vintage picnic lunch at a Balinese house', 'Return transfer from the resort', 'Cold towel and water on the way'] },
  { id: 'royal', name: 'Royal Wakanda', rule: 'Royal Wakanda room', src: '/img/o-royal.webp', alt: 'The Royal Wakanda terrace with a hanging chair above the paddies', benefits: ['Honeymoon set-up and small cake', 'One dinner at Sumampan', 'One bottle of wine', 'One floating breakfast', 'Morning trek to the waterfall', 'Minibar set up once'] },
  { id: 'batur', name: 'Mount Batur Sunrise Hiking', rule: 'Pick-up at 2 am', src: '/img/o-batur.webp', alt: 'Hikers on the summit of Mount Batur above the clouds at sunrise', benefits: ['Sunrise trek with a guide', 'Return transport from the resort', 'Two simple breakfasts, one on the summit', '90-minute aromatherapy massage for two', 'Fresh young coconut back at Sumampan', '21% tax and service included'] },
];

export const wedding = {
  text: 'Celebrate the day of your dreams in the timeless beauty of the rice paddies, Western or Balinese style, at one of three venues: the Yoga Shala, the Garden Pool or the garden with a paddy view. Our team handles every detail.',
  groups: [
    ['Ceremony', ['Western or Balinese style', 'Choice of three venues', 'Tropical flowers, altar, arch, bouquet and aisle', 'Sound system and microphones', 'Ceremonial certificate (not legal)']],
    ['Reception', ['Buffet or set-menu dinner', 'Welcome cocktail', 'Wedding cake (Western style)', 'Personal wedding assistant']],
    ['Stay and photos', ['Two nights in a Royal Wakanda', 'Honeymoon bed and petal bath', 'Photographer for up to 4 hours', '50 edited photos, all files shared']],
  ],
  photos: [
    { src: '/img/wed-deck.webp', alt: 'A wedding deck dressed in white flowers in the middle of the paddies' },
    { src: '/img/wed-chapel.webp', alt: 'The bamboo chapel set for a ceremony with a floral arch' },
    { src: '/img/wed-aisle.webp', alt: 'The wedding deck seen across the green rice field' },
  ],
};

export const awards = [
  { src: '/img/aw-ta2026.png', alt: 'Tripadvisor Travelers’ Choice 2026' },
  { src: '/img/aw-ta2025.webp', alt: 'Tripadvisor Travellers’ Choice Awards 2025' },
  { src: '/img/aw-ta2023.png', alt: 'Tripadvisor Travellers’ Choice 2023' },
  { src: '/img/aw-wlha.png', alt: 'World Luxury Hotel Awards 2023 winner' },
  { src: '/img/aw-lla.png', alt: 'Luxury Lifestyle Awards 2025 winner, best luxury romantic resort' },
];
