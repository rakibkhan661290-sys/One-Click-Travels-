import { ServiceItem, TourPackage, TestimonialItem, GalleryItem, BlogItem, TeamMember } from '../types';

export const SERVICES_DATA: ServiceItem[] = [
  {
    id: 'visa',
    title: 'Visa Processing',
    description: 'Hassle-free tourist, business, and transit visa processing for USA, UK, Canada, Schengen, Middle East, and Asian countries.',
    iconName: 'FileText',
    details: [
      'Document checklist customization',
      'Step-by-step application assistance',
      'Embassy appointment scheduling',
      'Professional visa interview preparation',
      'High approval rate tracking'
    ]
  },
  {
    id: 'flights',
    title: 'Air Ticket Booking',
    description: 'Instant domestic and international flight bookings at highly competitive rates, customized flight itineraries, and premium class deals.',
    iconName: 'PlaneTakeoff',
    details: [
      'GDS direct API pricing',
      'Group travel discounted bookings',
      'Flexible date fare comparisons',
      'Seat preference & meal selection assistance',
      '24/7 web-checkin and reissue support'
    ]
  },
  {
    id: 'hotels',
    title: 'Hotel Reservation',
    description: 'World-class accommodation options ranging from elite luxury 5-star resorts to budget-friendly boutique villas worldwide.',
    iconName: 'Hotel',
    details: [
      'Worldwide partner network contracts',
      'Exclusive complimentary breakfasts & upgrades',
      'Free cancellation plans on select properties',
      'Direct contact-person service channels',
      'Verified customer ratings check'
    ]
  },
  {
    id: 'umrah',
    title: 'Umrah Packages',
    description: 'Customized luxury and premium economy Umrah physical packages designed with spiritual peace, close-proximity hotels, and direct logistics.',
    iconName: 'Compass',
    details: [
      'Direct flights from major hubs',
      'Hotels within 100-300 meters from Haram Sharif',
      'Historical sites Ziyarah guidance',
      'Multilingual local logistical support',
      'Authentic religious seminars prior'
    ]
  },
  {
    id: 'tours',
    title: 'Holiday Tour Packages',
    description: 'Exquisitely structured thematic custom tours for families, couples, adventurers, and relaxing holidaymakers across five continents.',
    iconName: 'Map',
    details: [
      'Highly professional local tour guides',
      'Private air-conditioned sightseeing vehicles',
      'Curated experiential tickets & local cuisine',
      'Structured yet highly flexible pacing',
      'Comprehensive traveler safety insurance'
    ]
  },
  {
    id: 'insurance',
    title: 'Travel Insurance',
    description: 'Stay completely secured with comprehensive custom destination plans covering medical emergencies, ticket loss, and delays.',
    iconName: 'ShieldCheck',
    details: [
      'Global high-coverage partners',
      'Cashless hospital networks worldwide',
      'Lost passport & lost luggage claims assistance',
      'Flight delays & trip cancellations covers',
      'COVID-19 treatment full inclusions'
    ]
  },
  {
    id: 'corporate',
    title: 'Corporate Travel Solutions',
    description: 'End-to-end travel administration for businesses, optimizing corporate budgets with seamless coordination, team billing, and retreats.',
    iconName: 'Briefcase',
    details: [
      'Dedicated corporate Relationship Managers',
      'Streamlined monthly consolidated billing',
      'Seamless event & large MICE conference tours',
      'Corporate travel policy audit tools',
      'Premium VIP private executive lounges'
    ]
  }
];

export const TOUR_PACKAGES: TourPackage[] = [
  {
    id: 'pkg-maldives',
    title: 'Sun-Kissed Maldives Luxury Retreat',
    destination: 'Maldives (Maafushi & Private Resort)',
    duration: '5 Days, 4 Nights',
    price: 899,
    originalPrice: 1150,
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?auto=format&fit=crop&w=800&q=80',
    category: 'international',
    description: 'Indulge in absolute luxury at an over-water premium villa. Experience turquoise waters, private beach dinners, scuba diving, and spectacular crimson sunsets.',
    highlights: ['Stay in an ultra-luxurious private water-bungalow', 'Daily buffet breakfast & sunset catamaran cruise', 'Complimentary professional underwater snorkel photoshoot', 'Round-trip speedboat transfers from Male Airport'],
    included: ['4 Nights resort accommodation', 'All meals (All-Inclusive Plan)', 'Airport Speedboat transfers', 'Snorkeling equipment rentals'],
    excluded: ['International air tickets', 'Any personal shopping expenses', 'Optional scuba diving or spa treatments', 'Travel insurance']
  },
  {
    id: 'pkg-swat',
    title: 'Enchanting Swat Valley Nature Journey',
    destination: 'Swat Valley, Kalam & Malam Jabba',
    duration: '6 Days, 5 Nights',
    price: 349,
    originalPrice: 420,
    rating: 4.8,
    reviewsCount: 89,
    image: 'https://images.unsplash.com/photo-1627581977933-7279cd40e53a?auto=format&fit=crop&w=800&q=80',
    category: 'domestic',
    description: 'Explore the majestic Switzerland of the East! Witness lush green valleys, crystal-clear glacial streams, Malam Jabba ski resort, and Kalam pine forest.',
    highlights: ['Visit Saifullah Lake, Ushu Forest, and Kalam Town', 'Fascinating chairlift ride at Malam Jabba ski hills', 'Cozy evenings with bonfire, live local music, and BBQ', 'Luxury private travel in 4x4 off-road vehicles'],
    included: ['5 Nights premium hotel stays', 'Daily organic breakfast & dinner', 'Dedicated private terrain driver', 'All local entry permits'],
    excluded: ['Laundry or phone charges', 'Lunch & snack expenditures', 'Chairlift or skiing rental tickets', 'Emergency medical coverage']
  },
  {
    id: 'pkg-dubai',
    title: 'Dubai Futuristic Oasis & Desert Safari',
    destination: 'Dubai & Abu Dhabi, UAE',
    duration: '6 Days, 5 Nights',
    price: 999,
    originalPrice: 1290,
    rating: 4.7,
    reviewsCount: 165,
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    category: 'international',
    description: 'Immerse yourself in architectural wonders! Behold the mighty Burj Khalifa, explore the spectacular Palm Jumeirah, and speed in high-grade 4x4s over golden desert dunes.',
    highlights: ['124th Level Burj Khalifa Observation Deck fast-track tour', 'Desert Safari with Premium Dune Bashing, belly dancing, & BBQ', 'Day-long excursion to Sheikh Zayed Grand Mosque in Abu Dhabi', 'High-end yacht cruise along Marina with dinner'],
    included: ['5-Star hotel accommodation', 'Daily breakfast and selective gourmet dinners', 'All luxury private transfers', 'Tourist visa fees'],
    excluded: ['International flights', 'Lunch costs', 'Personal shopping and tips', 'Optional helicopter tours']
  },
  {
    id: 'pkg-sajek',
    title: 'Sajek Valley Cloud Heaven Experience',
    destination: 'Sajek, Rangamati & Khagrachari',
    duration: '3 Days, 2 Nights',
    price: 189,
    originalPrice: 240,
    rating: 4.9,
    reviewsCount: 204,
    image: 'https://images.unsplash.com/photo-1626082896492-766af4fc6596?auto=format&fit=crop&w=800&q=80',
    category: 'domestic',
    description: 'Wake up above the clouds! sajeks stunning wooden resorts overlook mountain ridges floating in clouds. Experience tribal culture, pristine waterfall hiking, and stellar night skies.',
    highlights: ['Watch golden sunrise from Konglak Para cliff-peak', 'Stay at a beautifully crafted bamboo-wood cottage', 'Discover Alutila Mysterious Cave in Khagrachari', 'Traditional Bamboo Chicken and local tribal cuisine'],
    included: ['2 Nights resort stay', 'All meals with traditional menus', 'Custom local transport (Chander Gari)', 'Expert local pathfinder guide'],
    excluded: ['Any snacks bought on road', 'Souvenirs or local tribal handicrafts', 'Personal camera charges', 'Tips and gratuities']
  },
  {
    id: 'pkg-umrah-gold',
    title: 'Spiritual Premium Gold Umrah Package',
    destination: 'Makkah & Madinah Al-Munawwarah',
    duration: '10 Days, 9 Nights',
    price: 1450,
    originalPrice: 1750,
    rating: 5.0,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1542856391-010fb87dcfed?auto=format&fit=crop&w=800&q=80',
    category: 'umrah',
    description: 'Fulfill your spiritual obligation with ultimate convenience. Stay closer to Haram. Perfect logistics, reliable guidance, and comprehensive visa support are included.',
    highlights: ['Makkah Stay: 5 Nights in elegant hotel closer to Haram (150m)', 'Madinah Stay: 4 Nights in hotel steps away from Masjid Nabawi', 'Complete spiritual guidance with certified Islamic scholars', 'First-class private airport to hotel bullet-train/bus transfers'],
    included: ['Umrah Visa fees & medical insurance', 'Air-conditioned hotel stays', 'Daily buffet meals', 'Ziyarah tours in both holy cities'],
    excluded: ['Personal laundry & SIM data', 'Excess baggage fees', 'Wheelchair personal helpers', 'Airfare from unrelated country']
  },
  {
    id: 'pkg-switzerland',
    title: 'Majestic Alps Swiss Wonders Odyssey',
    destination: 'Zurich, Lucerne & Interlaken',
    duration: '7 Days, 6 Nights',
    price: 1899,
    originalPrice: 2350,
    rating: 4.9,
    reviewsCount: 95,
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    category: 'international',
    description: 'The definitive journey to global pristine beauty. Ride alpine cable cars to Mount Titlis, sail on high Lucerne lakes, and traverse gorgeous pine peaks in comfort.',
    highlights: ['Panoramic Swiss GoldenPass express train tickets', 'Snow fields excursion to high Jungfraujoch top of Europe', 'Scenic boat cruise with spectacular Swiss chocolate buffet', 'Guided classic watch-making walk in Geneva'],
    included: ['6 Nights in 4-Star boutique Swiss Chalets', 'Swiss Travel Pass for trains & buses', 'Daily continental breakfast', 'Visa documentation support'],
    excluded: ['Flights to Zurich', 'Lunches & dinners', 'Mountain ski guides', 'Tips']
  },
  {
    id: 'pkg-coxs-bazar',
    title: 'Elite Cox’s Bazar Beach Breeze Tour',
    destination: "Cox's Bazar & Saint Martin Island",
    duration: '4 Days, 3 Nights',
    price: 220,
    originalPrice: 290,
    rating: 4.6,
    reviewsCount: 178,
    image: 'https://images.unsplash.com/photo-1589139049444-245ed7f5cf53?auto=format&fit=crop&w=800&q=80',
    category: 'domestic',
    description: "Relax on the longest dynamic sandy beach in the world. Cross deep waters to the spectacular coral paradise of Saint Martin Island on a premium ship.",
    highlights: ['Oceanfront premium suite stays with private balconies', 'Sunset drive on the Marine Drive highway along seaside', 'Exciting day-cruise to Saint Martin Island on luxury ship', 'Complimentary fresh seafood culinary beach party'],
    included: ['3 Nights stay at premium Beach Resort', 'Daily buffet meal plans', 'Round trip Dhaka-Cox\'s flight ticket', 'All standard local land transfers'],
    excluded: ['Any adventure watersport rentals', 'Island local cycling fees', 'Souvernir purchases', 'Spa treatments']
  },
  {
    id: 'pkg-bali',
    title: 'Tropical Bali Ubud & Seminyak Oasis',
    destination: 'Bali, Indonesia',
    duration: '6 Days, 5 Nights',
    price: 699,
    originalPrice: 850,
    rating: 4.8,
    reviewsCount: 220,
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    category: 'holiday',
    description: 'Immerse into Balis lush emerald rice fields, gorgeous golden beaches, active volcanic vistas, spiritual historic temples, and exquisite private villa pools.',
    highlights: ['Private villa with customized infinity plunge pool', 'Visit sacred Uluwatu Cliff Temple with famous Kecak Dance', 'Thrill Swing in Ubud Jungle & Mt. Batur Sunrise Jeep tour', 'Balinese full body flower spa customized therapy sessions'],
    included: ['Luxury private pool villa stay (5 nights)', 'Daily organic meals and juices', 'Airport VIP greeting & transfers', 'All entry fees & activity costs'],
    excluded: ['International air tickets', 'Alcoholic beverages', 'Personal tipping customs', 'Laundry services']
  }
];

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 't-1',
    name: 'Zahangir Alam Chowdhury',
    role: 'Corporate CEO',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    text: 'Working with MR Tours & Travels has redefined our annual corporate team retreats. Their attention to detail during the 80-person Dubai tour was flawless. Visa processing was completed within record-breaking days. Absolute luxury and professionalism at every step!',
    rating: 5,
    location: 'Dhaka, Bangladesh'
  },
  {
    id: 't-2',
    name: 'Dr. Sarah Michelle',
    role: 'Academic Researcher',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    text: 'Our premium Umrah package with MR Tours & Travels was a spiritual dream. Everything they promised was delivered perfectly: our hotel was literally within a 2-minute walking distance of Masjid Al Haram in Makkah, and local transport was incredibly smooth. May Allah bless them!',
    rating: 5,
    location: 'London, UK'
  },
  {
    id: 't-3',
    name: 'Asif Rahman',
    role: 'Tech Consultant & Nomad',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    text: 'Highly recommend their flight booking and tour curation services! I had to reschedule my multi-stop international tickets twice due to client meetings, and their support representative sorted it out on WhatsApp within 15 minutes. Splendid service!',
    rating: 5,
    location: 'Chittagong, BD'
  },
  {
    id: 't-4',
    name: 'Elena Rostova',
    role: 'Lifestyle Blogger',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    text: 'My custom holiday in the Maldives curated by MR Tours & Travels was phenomenal. From arrival to the overwater resort, snorkeling safaris, and beachside candlelight dinner — they took care of everything. Outstanding, luxury styling!',
    rating: 4,
    location: 'Berlin, Germany'
  }
];

export const GALLERY_DATA: GalleryItem[] = [
  {
    id: 'gal-1',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
    title: 'Sunbeams on White Sands',
    location: 'Maldives Lagoon',
    category: 'beaches'
  },
  {
    id: 'gal-2',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    title: 'Glacial Peak Majesty',
    location: 'Swiss Alps',
    category: 'mountains'
  },
  {
    id: 'gal-3',
    image: 'https://images.unsplash.com/photo-1520013817300-1f4c1db205e8?auto=format&fit=crop&w=800&q=80',
    title: 'Minarets of Peace',
    location: 'Madinah Al-Nabawi',
    category: 'heritage'
  },
  {
    id: 'gal-4',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
    title: 'Skyscrapers in the Mist',
    location: 'Marina Heights, Dubai',
    category: 'cities'
  },
  {
    id: 'gal-5',
    image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80',
    title: 'Sunrise above Clouds',
    location: 'Konglak Hill, Sajek',
    category: 'mountains'
  },
  {
    id: 'gal-6',
    image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
    title: 'Whispering Forest Calm',
    location: 'Kalam Pine Woods',
    category: 'beaches'
  },
  {
    id: 'gal-7',
    image: 'https://images.unsplash.com/photo-1473448912268-2022ce9509d8?auto=format&fit=crop&w=800&q=80',
    title: 'Scenic Sunset Coast',
    location: 'Cox\'s Bazar Marine Drive',
    category: 'beaches'
  },
  {
    id: 'gal-8',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
    title: 'Island Temple Cliffside',
    location: 'Tanah Lot, Bali',
    category: 'heritage'
  }
];

export const BLOG_DATA: BlogItem[] = [
  {
    id: 'blog-1',
    title: 'A Definitive Guide to Schengen Visa Approvals: Crucial Documents Exposed',
    excerpt: 'Avoid frustrating rejections! Learn the precise financial structuring, travel itineraries, and interview tips requested by European Consulates.',
    content: 'Applying for a Schengen Visa can feel like navigating an intricate maze. However, visual clarity is simple when you understand exactly what consular officers seek: proof of strong ties to your home country and impeccable financial transparency. In this guide, we break down top components: 1) Cover Letter Structuring: Write a crisp narrative detailing every single day of transition inside Europe. 2) Realistic Travel Vouchers: Do not book fully non-refundable tickets; use verifiable agency reservation slips. 3) Bank statement preparation: Ensure regular income patterns align with your tax files and clear explanations exist for large lump deposits.',
    category: 'Visa Tips',
    date: 'June 02, 2026',
    author: 'MR Visa Expert Panel',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
    readTime: '6 mins'
  },
  {
    id: 'blog-2',
    title: 'The Smart Travelers Checklist for Air travel Ticket Deals and Timing hacks',
    excerpt: 'Airline ticket dynamic algorithms are complex. Save hundreds of dollars on your next holiday flights using our proven timing and planning methods.',
    content: 'When is the absolute best time to click "buy" on airline tickets? While popular myth claims Tuesdays at midnight is best, the reality is far more algorithmic. Our travel agents booking volumes show that placing ticket bookings exactly 45 to 60 days in advance of peak seasons yields the lowest average pricing. Booking directly through custom GDS agencies like MR Tours & Travels also uncovers proprietary codes and corporate allocations that general aggregators conceal. Additionally, setting your searching terminal to incognito or looking at nearby hub airports often drops prices by 15-20%.',
    category: 'Flight Guide',
    date: 'May 28, 2026',
    author: 'Rahat Kabir (Lead Tiketer)',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80',
    readTime: '4 mins'
  },
  {
    id: 'blog-3',
    title: 'Sajek Valley Scenic Travel Guide: Floating over Majestic cloud Layers',
    excerpt: 'Pack your travel bags for Sajek Valley! Everything you need to know about weather, security permits, best mountain cottages, and local tribal culture.',
    content: 'Tucked away high in the remote folds of the Chittagong Hill Tracts, Sajek Valley is Bangladesh’s ultimate cloud wonderland. To experience Sajek in its pristine glory, visit between July and October when rain-swelled low pressure forces thick sheets of dynamic white clouds right up to your resort windows. Remember that traveling to Sajek requires crossing military security check-posts from Khagrachari, so having a verified travel agency permit and registered driver is paramount for safe journeys. Don\'t miss out on local dishes like Bamboo chicken and warm organic tea.',
    category: 'Domestic',
    date: 'May 15, 2026',
    author: 'Mirza Tanvir (Tour Director)',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=800&q=80',
    readTime: '8 mins'
  }
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tm-1',
    name: 'Mustafizur Rahman',
    role: 'Founder & Managing Director',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80',
    bio: 'With over 15+ years of core travel industry domain expertise, Mustafizur leads MR Tours & Travels with a vision to make global traveling premium, safe, and easily accessible to all.'
  },
  {
    id: 'tm-2',
    name: 'Tania Ahmed',
    role: 'Director of International Tours',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
    bio: 'Tania designs custom international itineraries and secures high-grade hospitality contracts. Her passion for exploring global resorts ensures our clients experience unmatched luxury.'
  },
  {
    id: 'tm-3',
    name: 'Imran Hashim',
    role: 'Senior Visa & Immigration Strategist',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80',
    bio: 'Imran oversees embassy relationship compliance. His profound understanding of current global documentation processes delivers an outstanding 98.7% student and tourist visa approval rate.'
  }
];
