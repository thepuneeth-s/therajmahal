"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  Wifi,
  UtensilsCrossed,
  Dumbbell,
  SparkleIcon,
  BookOpen,
  ConciergeBell,
  ChevronDown,
  Clock,
  MapPin,
  Star,
  Sparkles,
  Check,
  Crown,
  Users,
  Phone,
  Zap,
  Heart,
  Flame,
  Leaf,
  Music,
  Dices,
  Bike,
  Printer,
  CarFront,
  ShirtIcon,
  Monitor,
  BatteryCharging,
  Tablet,
  Tv,
  Lock,
  Baby,
  Palette,
  Camera,
  ShieldCheck,
  Eye,
  Gift,
  GraduationCap,
  TreePine,
  Dog,
  Accessibility,
  Globe,
  Stethoscope,
} from "lucide-react";

const AMENITY_CATEGORIES = [
  {
    title: "Wellness & Spa",
    description: "Indulge in royal wellness traditions passed down through generations of Rajasthani royalty",
    icon: SparkleIcon,
    color: "from-crimson-600 to-crimson-800",
    accent: "crimson",
    items: [
      {
        name: "Royal Ayurvedic Spa",
        desc: "Traditional treatments by expert therapists",
        icon: Heart,
        timing: "8:00 AM – 10:00 PM",
        location: "Palace Wing, Ground Floor",
        highlight: "Signature Experience",
        features: [
          "60+ Ayurvedic treatments curated by Vaidyas",
          "Royal Abhyanga with 24K gold-infused oils",
          "Private couple treatment suites",
          "Post-treatment herbal tea ceremony",
          "Personalised dosha consultation",
        ],
        details: "Our spa draws from 5,000 years of Ayurvedic wisdom. Each treatment begins with a wellness consultation by a certified Vaidya who tailors the session to your unique prakriti (constitution). The royal oil blends are sourced from heritage farms in Kerala.",
        priceHint: "Treatments from ₹5,000",
      },
      {
        name: "Infinity Pool",
        desc: "Heated rooftop pool with palace views",
        icon: Sparkles,
        timing: "6:00 AM – 9:00 PM",
        location: "Rooftop Level",
        highlight: "Guest Favourite",
        features: [
          "25m heated infinity-edge pool",
          "Panoramic Aravalli mountain views",
          "Poolside butler service & cocktails",
          "Private cabanas with misting fans",
          "Children's splash zone (separate area)",
        ],
        details: "Perched atop the palace, our infinity pool seems to merge with the sky. The temperature-controlled water maintains a perfect 28°C year-round. Sunsets here are legendary — arrive by 5 PM for the best experience.",
        priceHint: "Complimentary for guests",
      },
      {
        name: "Steam & Sauna",
        desc: "Turkish hammam and Finnish sauna",
        icon: Flame,
        timing: "7:00 AM – 9:00 PM",
        location: "Spa Wing, Lower Level",
        highlight: "Wellness Essential",
        features: [
          "Authentic Turkish hammam with marble slabs",
          "Finnish dry sauna with aromatic cedar",
          "Cold plunge pool for contrast therapy",
          "Eucalyptus-infused steam room",
          "Relaxation lounge with herbal infusions",
        ],
        details: "Our thermal circuit is designed for the complete hydrotherapy experience. Begin with the steam room, move to the hammam for a traditional scrub, then alternate between sauna and cold plunge. Allow 90 minutes for the full circuit.",
        priceHint: "Included with spa bookings",
      },
      {
        name: "Yoga Pavilion",
        desc: "Daily sunrise sessions with certified instructors",
        icon: Leaf,
        timing: "5:30 AM – 8:00 AM & 5:00 PM – 7:00 PM",
        location: "Heritage Garden Pavilion",
        highlight: "Morning Ritual",
        features: [
          "Sunrise Hatha yoga in the palace garden",
          "Private one-on-one sessions available",
          "Meditation & pranayama workshops",
          "Sunset yoga with sound healing bowls",
          "Complimentary yoga mats & props",
        ],
        details: "Practice yoga as the ancient Rajput warriors did — at dawn in the open air. Our instructors hold 500-hour certifications and specialise in traditional Hatha and Ashtanga. The pavilion overlooks the lily pond for a truly serene setting.",
        priceHint: "Complimentary group sessions",
      },
    ],
  },
  {
    title: "Dining",
    description: "A culinary journey through India and beyond, where every meal is a royal celebration",
    icon: UtensilsCrossed,
    color: "from-gold-500 to-gold-700",
    accent: "gold",
    items: [
      {
        name: "Durbar – Fine Dining",
        desc: "Modern Indian cuisine in a regal setting",
        icon: Crown,
        timing: "7:00 PM – 11:00 PM (Dinner only)",
        location: "Main Palace, First Floor",
        highlight: "Award-Winning",
        features: [
          "Tasting menu by Chef Raghav Malhotra",
          "Rare heritage recipes from royal kitchens",
          "Curated wine pairing with each course",
          "Live ghazal performances nightly",
          "Private dining for up to 12 guests",
        ],
        details: "Durbar has been awarded 2 Michelin stars for its reinterpretation of Rajasthani royal cuisine. Chef Raghav sources dine ingredients from the palace's own organic farm and nearby heritage spice gardens. Dress code: Smart elegant. Reservations essential.",
        priceHint: "Tasting menu from ₹8,500 per person",
      },
      {
        name: "The Courtyard Café",
        desc: "All-day dining with garden views",
        icon: UtensilsCrossed,
        timing: "6:30 AM – 10:30 PM",
        location: "Central Courtyard",
        highlight: "All-Day Dining",
        features: [
          "International breakfast buffet with live stations",
          "Farm-to-table lunch specials",
          "Rajasthani street food corner",
          "Artisan breads & pastries baked fresh daily",
          "Al fresco seating under banyan trees",
        ],
        details: "Set in the sun-dappled central courtyard beneath century-old banyan trees, The Courtyard Café offers relaxed all-day dining. The breakfast buffet features over 80 dishes. Children enjoy a dedicated kids' menu and activity corner.",
        priceHint: "Breakfast buffet ₹2,500 per person",
      },
      {
        name: "Zenana Lounge",
        desc: "Cocktails, chai, and conversations",
        icon: Music,
        timing: "11:00 AM – 1:00 AM",
        location: "Heritage Wing, Mezzanine",
        highlight: "Bar & Lounge",
        features: [
          "Signature cocktails inspired by Rajasthani flavours",
          "Rare single malts & aged Indian spirits",
          "Royal high tea service (3 PM – 5 PM)",
          "Live jazz on weekends",
          "Cigar lounge with curated selection",
        ],
        details: "Named after the royal women's quarters, the Zenana Lounge is an intimate space with plush velvet seating and stained-glass windows. Try the 'Maharani's Garden' cocktail — our signature blend of gin, rose, saffron, and lime. Happy hours 5–7 PM.",
        priceHint: "Cocktails from ₹1,200",
      },
      {
        name: "In-Room Dining",
        desc: "24/7 curated room service menu",
        icon: ConciergeBell,
        timing: "24 hours",
        location: "Delivered to your suite",
        highlight: "Round the Clock",
        features: [
          "Full restaurant menu available in-room",
          "Midnight cravings menu (11 PM – 6 AM)",
          "Special dietary menus (Jain, vegan, keto)",
          "Celebration setups with cake & champagne",
          "Butler-served multi-course meals",
        ],
        details: "Our in-room dining goes beyond ordinary room service. Request a private butler-served dinner on your suite's balcony, a midnight Rajasthani thali, or a curated breakfast-in-bed experience. Average delivery within 25 minutes.",
        priceHint: "Full menu available",
      },
    ],
  },
  {
    title: "Fitness & Recreation",
    description: "Stay active and energised during your royal retreat with world-class facilities",
    icon: Dumbbell,
    color: "from-peacock-600 to-peacock-800",
    accent: "peacock",
    items: [
      {
        name: "State-of-the-Art Gym",
        desc: "Technogym equipment, personal trainers",
        icon: Dumbbell,
        timing: "Open 24 hours",
        location: "Heritage Wing, Ground Floor",
        highlight: "24/7 Access",
        features: [
          "Latest Technogym Artis equipment range",
          "Certified personal trainers on call",
          "Free weights & functional training zone",
          "Towel service, water & fruit station",
          "Individual workout programs available",
        ],
        details: "Our 3,000 sq ft fitness centre features floor-to-ceiling windows overlooking the palace gardens. Equipment includes cardio machines with personal screens, a comprehensive free-weights section, and a TRX/functional area. Complimentary fitness assessment on arrival.",
        priceHint: "Complimentary for guests",
      },
      {
        name: "Tennis Courts",
        desc: "Floodlit courts with coaching available",
        icon: Zap,
        timing: "6:00 AM – 10:00 PM",
        location: "South Garden",
        highlight: "Outdoor Sport",
        features: [
          "2 championship-standard clay courts",
          "Professional coaching for all levels",
          "Floodlit for evening play",
          "Equipment & whites provided",
          "Ball machine for solo practice",
        ],
        details: "Our clay courts are maintained to international standards. Coaching sessions are available with our resident pro, a former national-level player. Book courts at the concierge — towels, water, and a post-match refreshment are included.",
        priceHint: "Court hire from ₹1,500/hour",
      },
      {
        name: "Cycling Tours",
        desc: "Guided heritage cycling through the old city",
        icon: Bike,
        timing: "6:00 AM – 9:00 AM (Early morning)",
        location: "Departs from Main Gate",
        highlight: "Heritage Experience",
        features: [
          "Guided 2-hour heritage trail rides",
          "Premium Trek & Giant bicycles",
          "Stops at hidden temples & havelis",
          "Local street food tasting included",
          "Photography guide accompanies the group",
        ],
        details: "Discover the old city's winding lanes, colourful bazaars, and hidden architectural gems on two wheels. Our expert guides share stories that no guidebook contains. Early morning rides beat the heat and catch the city waking up. Groups limited to 8.",
        priceHint: "₹3,000 per person",
      },
      {
        name: "Indoor Games",
        desc: "Chess, carrom, table tennis, and more",
        icon: Dices,
        timing: "9:00 AM – 11:00 PM",
        location: "Recreation Pavilion",
        highlight: "Family Fun",
        features: [
          "Professional table tennis tables",
          "Championship chess sets (wooden & marble)",
          "Carrom, foosball & board games library",
          "PlayStation 5 & Nintendo Switch lounge",
          "Weekend tournaments with prizes",
        ],
        details: "Our recreation pavilion is perfect for families and groups. The games library has over 50 board games including Scrabble, Monopoly, and Catan. Friday evenings feature a family tournament with prizes. A dedicated attendant is always available.",
        priceHint: "Complimentary for guests",
      },
    ],
  },
  {
    title: "Business & Events",
    description: "World-class facilities for conferences, weddings, and grand celebrations",
    icon: BookOpen,
    color: "from-midnight-600 to-midnight-800",
    accent: "midnight",
    items: [
      {
        name: "Diwan-i-Am Hall",
        desc: "Grand ballroom for up to 500 guests",
        icon: Crown,
        timing: "Available for bookings",
        location: "East Wing",
        highlight: "Grand Venue",
        features: [
          "500-guest capacity pillarless ballroom",
          "Crystal chandeliers & Italian marble floors",
          "Built-in LED wall & surround sound",
          "Multiple configuration options",
          "Bridal suite attached to the ballroom",
        ],
        details: "Named after the Mughal emperor's public audience hall, our ballroom is a masterpiece of design. The 8,000 sq ft pillarless space can host everything from grand weddings to international conferences. Full AV setup, green room, and loading dock included.",
        priceHint: "From ₹5,00,000 per event",
      },
      {
        name: "Board Rooms",
        desc: "Equipped meeting rooms with AV systems",
        icon: Users,
        timing: "8:00 AM – 8:00 PM",
        location: "Business Centre, 2nd Floor",
        highlight: "Corporate",
        features: [
          "3 boardrooms seating 10, 20, and 40",
          "4K video conferencing with Poly systems",
          "Digital whiteboard & screen sharing",
          "Dedicated IT support on standby",
          "Tea, coffee & snack service included",
        ],
        details: "Our boardrooms are designed for productive meetings with ergonomic seating, natural light, and soundproofing. Each room includes high-speed wired internet, wireless presentation capabilities, and a dedicated AV technician on call.",
        priceHint: "From ₹15,000 per half-day",
      },
      {
        name: "Business Center",
        desc: "24/7 with printing, scanning, and more",
        icon: Printer,
        timing: "24 hours",
        location: "Lobby Level",
        highlight: "Always Open",
        features: [
          "High-speed colour printing & scanning",
          "Notary & courier services",
          "Private work pods with monitors",
          "International call facility",
          "Secretarial support on request",
        ],
        details: "Whether you need to print a boarding pass at midnight or prepare a presentation deck, our business centre has you covered. Six private work pods offer monitor hookups and standing desk options. Translation services available in 8 languages.",
        priceHint: "Complimentary basic services",
      },
      {
        name: "Event Planning",
        desc: "Dedicated event coordinator & concierge",
        icon: Star,
        timing: "By appointment",
        location: "Events Office, Lobby Level",
        highlight: "White-Glove Service",
        features: [
          "Dedicated event manager assigned to you",
          "Theme design & royal décor curation",
          "Vendor coordination (florists, DJs, etc.)",
          "Custom menu creation with our chefs",
          "Rehearsal & on-day coordination",
        ],
        details: "Our events team has orchestrated over 2,000 celebrations — from intimate anniversary dinners to 500-guest weddings. Your dedicated coordinator handles every detail so you can simply enjoy the moment. Planning begins up to 12 months in advance.",
        priceHint: "Complimentary with venue booking",
      },
    ],
  },
  {
    title: "Guest Services",
    description: "Every comfort anticipated and arranged — before you even ask",
    icon: ConciergeBell,
    color: "from-saffron-500 to-saffron-700",
    accent: "saffron",
    items: [
      {
        name: "24/7 Concierge",
        desc: "Expert local knowledge and arrangements",
        icon: Phone,
        timing: "24 hours",
        location: "Grand Lobby",
        highlight: "Personal Touch",
        features: [
          "Restaurant reservations across the city",
          "Curated local experience itineraries",
          "Ticket booking for attractions & shows",
          "Special occasion surprise arrangements",
          "Multi-lingual staff (8 languages)",
        ],
        details: "Our concierge team are certified Les Clefs d'Or members — the gold standard in hospitality. From securing last-minute dinner reservations to arranging a private palace tour with a local historian, nothing is impossible. Dial 0 from your room anytime.",
        priceHint: "Complimentary service",
      },
      {
        name: "Airport Transfers",
        desc: "Luxury vehicles with meet & greet",
        icon: CarFront,
        timing: "24 hours (Pre-book recommended)",
        location: "Pick-up at airport / hotel",
        highlight: "Premium Transfer",
        features: [
          "Mercedes S-Class & BMW 7 Series fleet",
          "Personal greeter at arrivals with name board",
          "Complimentary water, refreshments & WiFi",
          "Child seats available on request",
          "Flight tracking for delayed arrivals",
        ],
        details: "Your Rajmahal experience begins at the airport. Our chauffeur greets you at arrivals, assists with luggage, and drives you in a luxury sedan. The 20-minute ride includes chilled towels and a welcome drink. Return transfers are arranged by the concierge.",
        priceHint: "From ₹3,500 one way",
      },
      {
        name: "Valet Parking",
        desc: "Complimentary for all guests",
        icon: CarFront,
        timing: "24 hours",
        location: "Grand Porte-Cochère",
        highlight: "Complimentary",
        features: [
          "Covered underground parking",
          "CCTV monitored 24/7",
          "Electric vehicle charging points",
          "Car wash & detailing available",
          "Maximum 3-minute retrieval guarantee",
        ],
        details: "Pull up to the grand entrance and hand your keys to our uniformed valet. Your vehicle is parked in our secure, covered underground facility. We guarantee retrieval within 3 minutes of your call. EV charging stations (Tesla & CCS) are complimentary.",
        priceHint: "Complimentary for guests",
      },
      {
        name: "Laundry & Press",
        desc: "Same-day service, express available",
        icon: ShirtIcon,
        timing: "7:00 AM – 9:00 PM",
        location: "Collection from room",
        highlight: "Express Available",
        features: [
          "Same-day laundry (collected before 9 AM)",
          "2-hour express pressing service",
          "Dry cleaning for delicate fabrics",
          "Shoe shine & repair service",
          "Garment mending & alteration",
        ],
        details: "Leave your laundry bag outside your door before 9 AM for same-day return by 6 PM. For urgent needs, our express service delivers pressed garments within 2 hours. We use eco-friendly detergents and hand-finish all items. Shoe shining is complimentary.",
        priceHint: "Shirt press from ₹350",
      },
    ],
  },
  {
    title: "Technology & Connectivity",
    description: "Seamless modern connectivity woven into heritage architecture",
    icon: Wifi,
    color: "from-blue-500 to-blue-700",
    accent: "blue",
    items: [
      {
        name: "High-Speed WiFi",
        desc: "Complimentary 500Mbps throughout",
        icon: Wifi,
        timing: "24 hours",
        location: "Entire property",
        highlight: "Complimentary",
        features: [
          "500 Mbps fibre-optic connectivity",
          "Seamless roaming across all areas",
          "Dedicated bandwidth per room",
          "Guest network & secure VPN option",
          "IT support desk for connectivity issues",
        ],
        details: "Whether you're on a video call from your suite, streaming by the pool, or working from the garden — our enterprise-grade WiFi delivers consistent high-speed access. Each room has a dedicated bandwidth allocation so speeds never dip during peak hours.",
        priceHint: "Complimentary for guests",
      },
      {
        name: "Smart Room Controls",
        desc: "Lighting, curtains, climate via tablet",
        icon: Tablet,
        timing: "24 hours (In-room)",
        location: "Each suite",
        highlight: "Smart Living",
        features: [
          "iPad-based room control panel",
          "Automated curtains & blackout blinds",
          "Climate control with memory presets",
          "Lighting scenes (Reading, Relax, Night)",
          "Do Not Disturb / Housekeeping toggle",
        ],
        details: "Your suite's bedside iPad lets you control everything — lights, curtains, AC temperature, and even your TV. Set personalised scenes: 'Good Morning' opens curtains and raises lights gradually, while 'Night Mode' dims everything and activates blackout blinds.",
        priceHint: "In-room feature",
      },
      {
        name: "Streaming Ready",
        desc: "Chromecast on all in-room TVs",
        icon: Tv,
        timing: "24 hours (In-room)",
        location: "Each suite",
        highlight: "Entertainment",
        features: [
          "65\" 4K OLED TVs in all suites",
          "Built-in Chromecast & AirPlay",
          "Netflix, Prime Video, Disney+ pre-installed",
          "Bluetooth soundbar with room audio",
          "Curated international channel lineup",
        ],
        details: "Cast your favourite shows directly from your phone to the big screen, or browse pre-installed streaming apps using the TV remote. The Bose soundbar fills the room with cinema-quality audio. Premium international channels are included at no extra cost.",
        priceHint: "Complimentary in-room",
      },
      {
        name: "EV Charging",
        desc: "Tesla and universal charging stations",
        icon: BatteryCharging,
        timing: "24 hours",
        location: "Underground Parking, B1",
        highlight: "Eco-Friendly",
        features: [
          "4 Tesla Supercharger stalls",
          "6 universal CCS/CHAdeMO points",
          "Type 2 AC charging available",
          "Real-time availability on room tablet",
          "Charging status notifications to phone",
        ],
        details: "We're committed to sustainable luxury. Our charging infrastructure supports all major EV brands. Tesla Superchargers deliver up to 250kW for a rapid top-up, while our CCS points offer 150kW. Check availability and start charging from your room's iPad.",
        priceHint: "Complimentary for guests",
      },
    ],
  },
  {
    title: "Family & Children",
    description: "Thoughtfully designed experiences for families — because little royals deserve the best too",
    icon: Baby,
    color: "from-pink-500 to-rose-600",
    accent: "crimson",
    items: [
      {
        name: "Royal Kids' Club",
        desc: "Supervised activities for ages 4–12",
        icon: GraduationCap,
        timing: "9:00 AM – 7:00 PM",
        location: "Garden Pavilion, East Wing",
        highlight: "Ages 4–12",
        features: [
          "Rajasthani puppet-making workshops",
          "Mini chef cooking classes (Indian sweets)",
          "Nature treasure hunts in palace gardens",
          "Hindi & Rajasthani story-telling sessions",
          "Arts & crafts with local artisans",
        ],
        details: "Our OFSTED-trained staff ensure your children are engaged, safe, and having the time of their lives. Activities rotate daily and are themed around Indian culture, nature, and creativity. Drop-off supervision available so parents can enjoy the spa guilt-free.",
        priceHint: "Complimentary for guests",
      },
      {
        name: "Family Suites",
        desc: "Interconnecting rooms with child-proofing",
        icon: Users,
        timing: "24 hours",
        location: "Family Wing, 2nd Floor",
        highlight: "Kid-Friendly",
        features: [
          "Interconnecting suite configurations",
          "Baby cots, high chairs & bottle warmers",
          "Child-proofing kit installed on request",
          "Kids' welcome amenity pack (toys & treats)",
          "Dedicated family concierge",
        ],
        details: "Our family suites are designed with both parents and children in mind. Spacious interconnecting rooms allow privacy while keeping little ones close. Every suite comes with a kids' amenity kit — colouring books, puzzles, and Rajasthani toy elephants.",
        priceHint: "From ₹18,000/night",
      },
      {
        name: "Splash Zone & Pool",
        desc: "Separate kids' pool with water features",
        icon: Sparkles,
        timing: "8:00 AM – 7:00 PM",
        location: "Garden Pool Area",
        highlight: "Safe & Fun",
        features: [
          "Temperature-controlled shallow pool",
          "Water slides & splash fountains",
          "Certified lifeguard always on duty",
          "Poolside snack menu for kids",
          "Floating toys & pool noodles provided",
        ],
        details: "The kids' splash zone is separate from the main infinity pool, with constant lifeguard supervision. Water depth ranges from 30cm to 90cm, suitable for toddlers through pre-teens. Swim nappies and armbands are available at the pool desk.",
        priceHint: "Complimentary for guests",
      },
      {
        name: "Babysitting Service",
        desc: "Certified in-room babysitters on request",
        icon: Heart,
        timing: "Available 24 hours (4-hour advance booking)",
        location: "In-room service",
        highlight: "Trusted Care",
        features: [
          "DBS-checked, certified babysitters",
          "Infant, toddler & child specialists",
          "In-room or at Kids' Club supervision",
          "Evening sitting so parents can dine out",
          "First aid trained staff",
        ],
        details: "Enjoy a romantic dinner at Durbar or a late evening at Zenana Lounge knowing your children are in safe, professional hands. All babysitters hold childcare certifications and first-aid qualifications. Book at least 4 hours in advance through the concierge.",
        priceHint: "From ₹2,000/hour",
      },
    ],
  },
  {
    title: "Heritage & Culture",
    description: "Immerse yourself in the living traditions, art, and history of Rajasthan's royal heritage",
    icon: Palette,
    color: "from-amber-500 to-amber-700",
    accent: "gold",
    items: [
      {
        name: "Palace Heritage Walk",
        desc: "Guided tour of the palace's 200-year history",
        icon: Camera,
        timing: "10:00 AM & 4:00 PM (Daily)",
        location: "Starts from Grand Lobby",
        highlight: "Must-Do",
        features: [
          "90-minute guided walk with palace historian",
          "Access to private royal portrait gallery",
          "Original Maharaja artefacts & manuscripts",
          "Stories of palace intrigue & romance",
          "Photography allowed in select areas",
        ],
        details: "Our heritage walk takes you through rooms not open to the general public — the Maharani's private chambers, the royal armoury, and the hidden Sheesh Mahal passage. Our historian brings two centuries of palace life vividly to life. Groups limited to 15.",
        priceHint: "₹1,500 per person",
      },
      {
        name: "Rajasthani Art Workshop",
        desc: "Learn miniature painting & block printing",
        icon: Palette,
        timing: "11:00 AM – 1:00 PM (Tue, Thu, Sat)",
        location: "Art Studio, Heritage Wing",
        highlight: "Hands-On",
        features: [
          "Miniature painting by master artisans",
          "Block printing on fabric (take it home)",
          "Blue pottery workshop (Jaipur tradition)",
          "Mehndi (henna) art session",
          "All materials & refreshments included",
        ],
        details: "Work alongside master artisans whose families have practised these crafts for generations. The miniature painting class teaches the Rajput school technique using natural pigments and squirrel-hair brushes. You'll take home your own signed creation.",
        priceHint: "₹3,500 per person",
      },
      {
        name: "Evening Cultural Show",
        desc: "Live Rajasthani folk dance & music",
        icon: Music,
        timing: "7:30 PM – 9:00 PM (Fri, Sat, Sun)",
        location: "Courtyard Stage",
        highlight: "Live Performance",
        features: [
          "Ghoomar & Kalbelia folk dance performances",
          "Live Rajasthani folk musicians",
          "Fire dancers & puppet show segments",
          "Photography & selfie opportunities",
          "Welcome drink & traditional snacks",
        ],
        details: "The courtyard transforms into a magical stage as the sun sets. Local artists perform the UNESCO-recognised Kalbelia dance, mesmerising fire dances, and puppet shows that have entertained Rajasthani royalty for centuries. Reserved seating for in-house guests.",
        priceHint: "Complimentary for guests",
      },
      {
        name: "Royal Cooking Class",
        desc: "Learn authentic Rajasthani recipes",
        icon: UtensilsCrossed,
        timing: "3:00 PM – 5:30 PM (Mon, Wed, Fri)",
        location: "Palace Kitchen Studio",
        highlight: "Culinary Heritage",
        features: [
          "Cook 4 authentic Rajasthani dishes",
          "Led by Durbar's head chef",
          "Spice market visit & ingredient sourcing",
          "Recipe booklet to take home",
          "Enjoy your cooked meal as dinner",
        ],
        details: "Begin with a walk through the palace's herb garden, then head to our demo kitchen where Durbar's executive chef teaches signature dishes — Dal Baati Churma, Laal Maas, Gatte ki Sabzi, and Mawa Kachori. You eat what you cook. Hands-on, aprons provided.",
        priceHint: "₹4,000 per person",
      },
    ],
  },
  {
    title: "Privacy & Security",
    description: "Discreet luxury and world-class security — your peace of mind is our sacred duty",
    icon: Lock,
    color: "from-violet-600 to-purple-800",
    accent: "midnight",
    items: [
      {
        name: "Private Check-In",
        desc: "Bypass lobby with direct suite arrival",
        icon: ShieldCheck,
        timing: "24 hours (Pre-arrange with concierge)",
        location: "Private Entrance, West Wing",
        highlight: "VIP Service",
        features: [
          "Private entrance away from main lobby",
          "In-suite registration & documentation",
          "Dedicated private elevator access",
          "No photography / no social media policy zone",
          "Personal host assigned for your stay",
        ],
        details: "For high-profile guests and those who value absolute privacy, our discrete check-in experience eliminates all public-facing touchpoints. Your personal host meets you at a private entrance, escorts you via a dedicated elevator, and completes all formalities in-suite.",
        priceHint: "Complimentary for suite guests",
      },
      {
        name: "24/7 Security",
        desc: "Discreet, world-class property security",
        icon: Eye,
        timing: "24 hours",
        location: "Entire Property",
        highlight: "Always Protected",
        features: [
          "Trained security personnel on all floors",
          "CCTV coverage of all public areas",
          "Keycard-only floor access for guests",
          "In-room electronic safe (laptop-size)",
          "Night patrol & perimeter monitoring",
        ],
        details: "Our security team includes former military and hospitality security specialists trained to be visible yet discreet. Each floor requires keycard access, in-room safes are bolted and fireproof, and our CCTV system covers all common areas while respecting guest privacy in private spaces.",
        priceHint: "Included in your stay",
      },
      {
        name: "Medical Assistance",
        desc: "On-call doctor & first-aid team",
        icon: Stethoscope,
        timing: "24 hours",
        location: "Medical Room, Ground Floor",
        highlight: "Health & Safety",
        features: [
          "On-call physician available 24/7",
          "In-house first-aid station",
          "Nearest hospital partnership (5 min away)",
          "Allergy & dietary specialist consultations",
          "Pharmacy delivery to room within 30 mins",
        ],
        details: "Your health and safety are paramount. Our on-call physician can attend to your suite within 15 minutes for non-emergency medical needs. For emergencies, we have a direct line to SMS Hospital (5 minutes away) with priority admission arrangements. AED devices are installed on every floor.",
        priceHint: "Doctor consultation from ₹2,000",
      },
      {
        name: "Accessibility Services",
        desc: "Wheelchair access & assisted services",
        icon: Accessibility,
        timing: "24 hours",
        location: "Entire Property",
        highlight: "Inclusive",
        features: [
          "Wheelchair-accessible rooms & bathrooms",
          "Ramp access to all public areas",
          "Braille signage in elevators & corridors",
          "Hearing loop systems in event spaces",
          "Trained staff for mobility assistance",
        ],
        details: "The Rajmahal Grand is committed to inclusive hospitality. Our accessible rooms feature roll-in showers, lowered controls, and wide doorways. Service animals are welcome. Please inform us of any specific needs at the time of booking so we can prepare perfectly.",
        priceHint: "Complimentary accommodations",
      },
    ],
  },
];

/* ─── Expandable Amenity Card ─── */
function AmenityCard({ item, accent, isExpanded, onToggle }) {
  const contentRef = useRef(null);
  const [contentHeight, setContentHeight] = useState(0);
  const Icon = item.icon;

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [isExpanded]);

  const accentStyles = {
    crimson: {
      badge: "bg-crimson-50 text-crimson-700 border-crimson-200",
      icon: "text-crimson-600 bg-crimson-50",
      ring: "ring-crimson-200",
      featureCheck: "text-crimson-600",
      hoverBorder: "hover:border-crimson-300",
      expandedBorder: "border-crimson-400 shadow-crimson-100",
    },
    gold: {
      badge: "bg-gold-50 text-gold-700 border-gold-200",
      icon: "text-gold-600 bg-gold-50",
      ring: "ring-gold-200",
      featureCheck: "text-gold-600",
      hoverBorder: "hover:border-gold-300",
      expandedBorder: "border-gold-400 shadow-gold-100",
    },
    peacock: {
      badge: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: "text-emerald-600 bg-emerald-50",
      ring: "ring-emerald-200",
      featureCheck: "text-emerald-600",
      hoverBorder: "hover:border-emerald-300",
      expandedBorder: "border-emerald-400 shadow-emerald-100",
    },
    midnight: {
      badge: "bg-slate-100 text-slate-700 border-slate-200",
      icon: "text-slate-600 bg-slate-100",
      ring: "ring-slate-200",
      featureCheck: "text-slate-600",
      hoverBorder: "hover:border-slate-300",
      expandedBorder: "border-slate-400 shadow-slate-100",
    },
    saffron: {
      badge: "bg-orange-50 text-orange-700 border-orange-200",
      icon: "text-orange-600 bg-orange-50",
      ring: "ring-orange-200",
      featureCheck: "text-orange-600",
      hoverBorder: "hover:border-orange-300",
      expandedBorder: "border-orange-400 shadow-orange-100",
    },
    blue: {
      badge: "bg-blue-50 text-blue-700 border-blue-200",
      icon: "text-blue-600 bg-blue-50",
      ring: "ring-blue-200",
      featureCheck: "text-blue-600",
      hoverBorder: "hover:border-blue-300",
      expandedBorder: "border-blue-400 shadow-blue-100",
    },
  };

  const styles = accentStyles[accent] || accentStyles.gold;

  return (
    <div
      onClick={onToggle}
      className={`
        bg-white border rounded-2xl transition-all duration-300 cursor-pointer select-none
        ${isExpanded
          ? `${styles.expandedBorder} shadow-xl border-2 scale-[1.01]`
          : `border-marble-200 shadow-sm hover:shadow-lg ${styles.hoverBorder} hover:scale-[1.01]`
        }
      `}
    >
      {/* Card Header — always visible */}
      <div className="p-5 pb-3">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${styles.icon}`}>
            <Icon className="w-5 h-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <h3 className="font-heading text-midnight-900 text-base leading-tight">{item.name}</h3>
              {item.highlight && (
                <span className={`text-[10px] font-heading uppercase tracking-wider px-2 py-0.5 rounded-full border ${styles.badge}`}>
                  {item.highlight}
                </span>
              )}
            </div>
            <p className="text-marble-500 text-sm font-body leading-relaxed">{item.desc}</p>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-marble-400 flex-shrink-0 mt-1 transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </div>
      </div>

      {/* Expandable Details */}
      <div
        className="overflow-hidden transition-all duration-400 ease-in-out"
        style={{ maxHeight: isExpanded ? `${contentHeight}px` : "0px" }}
      >
        <div ref={contentRef} className="px-5 pb-5">
          <div className="border-t border-marble-100 pt-4 space-y-4">

            {/* Quick Info Row */}
            <div className="flex flex-wrap gap-3 text-xs font-body text-marble-600">
              <span className="flex items-center gap-1.5 bg-marble-50 rounded-full px-3 py-1.5">
                <Clock className="w-3.5 h-3.5 text-marble-400" />
                {item.timing}
              </span>
              <span className="flex items-center gap-1.5 bg-marble-50 rounded-full px-3 py-1.5">
                <MapPin className="w-3.5 h-3.5 text-marble-400" />
                {item.location}
              </span>
              {item.priceHint && (
                <span className="flex items-center gap-1.5 bg-marble-50 rounded-full px-3 py-1.5">
                  <Star className="w-3.5 h-3.5 text-gold-500" />
                  {item.priceHint}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-marble-600 text-sm font-body leading-relaxed">
              {item.details}
            </p>

            {/* Features List */}
            <div>
              <p className="text-xs uppercase tracking-wider text-marble-400 font-heading mb-2">Features & Highlights</p>
              <ul className="grid grid-cols-1 gap-1.5">
                {item.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-marble-700 font-body">
                    <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${styles.featureCheck}`} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom hint when collapsed */}
      {!isExpanded && (
        <div className="px-5 pb-3">
          <p className="text-[11px] text-marble-400 font-body flex items-center gap-1">
            <Sparkles className="w-3 h-3" /> Tap for features, timing & details
          </p>
        </div>
      )}
    </div>
  );
}

export default function AmenitiesPage() {
  const [expandedItems, setExpandedItems] = useState({});

  const toggleItem = (categoryIdx, itemIdx) => {
    const key = `${categoryIdx}-${itemIdx}`;
    setExpandedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">The Royal Experience</p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">Amenities & Services</h1>
          <p className="text-marble-400 font-body max-w-2xl mx-auto">
            From ancient wellness rituals to modern luxuries, every detail is crafted to make your stay extraordinary. Tap on any service to explore features, timings, and more.
          </p>
        </div>
      </section>

      {/* Amenity Categories */}
      <section className="royal-container py-16 space-y-20">
        {AMENITY_CATEGORIES.map((category, catIdx) => {
          const Icon = category.icon;
          const isReversed = catIdx % 2 === 1;

          return (
            <div key={category.title} className={`flex flex-col ${isReversed ? "lg:flex-row-reverse" : "lg:flex-row"} gap-8 items-start`}>
              {/* Icon & Title Card — sticky on desktop */}
              <div className="lg:w-1/3 lg:sticky lg:top-28">
                <div className={`bg-gradient-to-br ${category.color} rounded-2xl p-8 text-marble-50 text-center`}>
                  <Icon className="w-12 h-12 mx-auto mb-4 text-marble-50/90" />
                  <h2 className="font-display text-2xl mb-2">{category.title}</h2>
                  <p className="font-body text-marble-50/80 text-sm leading-relaxed">{category.description}</p>
                  <div className="mt-4 pt-4 border-t border-white/20">
                    <p className="text-xs text-marble-50/60 font-body">{category.items.length} services available</p>
                  </div>
                </div>
              </div>

              {/* Items Grid */}
              <div className="lg:w-2/3 grid grid-cols-1 gap-4">
                {category.items.map((item, itemIdx) => (
                  <AmenityCard
                    key={item.name}
                    item={item}
                    accent={category.accent}
                    isExpanded={!!expandedItems[`${catIdx}-${itemIdx}`]}
                    onToggle={() => toggleItem(catIdx, itemIdx)}
                  />
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* Stats Bar */}
      <section className="bg-midnight-950 py-12">
        <div className="royal-container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "36", label: "Services & Amenities" },
              { value: "24/7", label: "Concierge Available" },
              { value: "9", label: "Experience Categories" },
              { value: "500+", label: "Events Hosted" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-3xl text-gold-400 mb-1">{stat.value}</p>
                <p className="text-marble-400 text-sm font-body">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-gradient-to-br from-crimson-800 via-crimson-900 to-midnight-950 py-16 sm:py-20 lg:py-24">
        {/* Decorative animated background elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-gold-400/5 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-crimson-400/10 rounded-full blur-3xl animate-pulse [animation-delay:1s]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl animate-pulse [animation-delay:2s]" />
        </div>

        {/* Decorative top border shimmer */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-400/40 to-transparent" />

        <div className="royal-container text-center relative z-10">
          <p className="text-gold-400/80 font-heading text-xs sm:text-sm uppercase tracking-[0.3em] mb-3 sm:mb-4">Your Royal Stay Awaits</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-marble-50 mb-3 sm:mb-4">Experience Royal Living</h2>
          <p className="text-marble-300/90 font-body max-w-md sm:max-w-lg mx-auto mb-8 sm:mb-10 text-sm sm:text-base leading-relaxed">
            Book your stay and experience every luxury that The Rajmahal Grand has to offer.
          </p>

          {/* Animated Book Now Button */}
          <Link
            href="/rooms"
            className="
              group relative inline-flex items-center justify-center gap-2
              px-8 sm:px-10 lg:px-12 py-3.5 sm:py-4
              font-heading text-sm sm:text-base tracking-wide uppercase
              text-midnight-900 rounded-full
              bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 bg-[length:200%_100%]
              hover:bg-[position:100%_0] transition-all duration-500 ease-out
              hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] hover:scale-105
              active:scale-95
              focus:outline-none focus:ring-2 focus:ring-gold-400/50 focus:ring-offset-2 focus:ring-offset-crimson-900
            "
          >
            {/* Shine sweep effect */}
            <span className="absolute inset-0 rounded-full overflow-hidden">
              <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/30 to-transparent" />
            </span>

            <span className="relative z-10 flex items-center gap-2">
              Book Now
              <svg
                className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </Link>

          {/* Trust indicators */}
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-marble-400/60 text-xs font-body">
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-gold-400/60" />
              Best Price Guarantee
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-gold-400/60" />
              Free Cancellation
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-gold-400/60" />
              Instant Confirmation
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
