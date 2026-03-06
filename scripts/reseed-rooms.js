// Script to seed ALL 12 original rooms from constants.js into Supabase
const { createClient } = require("@supabase/supabase-js");

const supabase = createClient(
  "https://latjdtyppdmtvffspzey.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxhdGpkdHlwcGRtdHZmZnNwemV5Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MjcyMjY4NiwiZXhwIjoyMDg4Mjk4Njg2fQ.VcV3r2IPSMj-vs0BPFuBFmF3oDKTANEUY5zXx18futg"
);

// All 12 original rooms with correct prices, emojis, and data
const rooms = [
  {
    name: "Maharaja Suite",
    slug: "maharaja-suite",
    type: "suite",
    description: "Experience the grandeur of Indian royalty in our flagship Maharaja Suite. Spanning over 1,200 sq ft, this opulent retreat features hand-carved teakwood furniture, silk draperies, a private balcony overlooking the palace gardens, and a marble-clad bathroom with a jacuzzi.",
    short_description: "Top floor, largest suite with private butler service",
    base_price: 75000,
    weekend_price: 95000,
    capacity: 4,
    size_sqft: 1200,
    bed_type: "King",
    floor: 5,
    view: "Palace Gardens",
    status: "available",
    amenities: ["Private Butler", "King Bed", "Marble Bathroom", "Palace View", "Private Lounge", "Mini Bar", "Silk Robes", "24hr Room Service"],
    features: ["Private terrace", "Antique furnishings", "Hand-painted murals", "Gold fixtures"],
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d955bc97e?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80",
    is_featured: true,
    sort_order: 1,
  },
  {
    name: "Royal Heritage Room",
    slug: "royal-heritage",
    type: "deluxe",
    description: "Step into a world of refined elegance with our Royal Heritage Room. Adorned with traditional Rajasthani artwork and fitted with modern amenities, this 800 sq ft room offers the perfect blend of heritage charm and contemporary comfort.",
    short_description: "Palace-themed luxury with king bed and heritage décor",
    base_price: 45000,
    weekend_price: 55000,
    capacity: 3,
    size_sqft: 800,
    bed_type: "King",
    floor: 3,
    view: "Courtyard",
    status: "available",
    amenities: ["King Bed", "Heritage Décor", "Rain Shower", "Garden View", "Mini Bar", "Silk Linens", "Room Service", "Writing Desk"],
    features: ["Rajasthani artwork", "Jharokha windows", "Hand-carved furniture"],
    images: [
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
      "https://images.unsplash.com/photo-1564078516393-cf04bd966897?w=1200&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80",
    is_featured: true,
    sort_order: 2,
  },
  {
    name: "Grand Deluxe Room",
    slug: "grand-deluxe",
    type: "deluxe",
    description: "A premium room that blends royal décor with modern comforts. Featuring stunning views, marble flooring, and rain shower, it offers an elevated stay experience at The Rajmahal Grand.",
    short_description: "Premium room with royal décor and stunning views",
    base_price: 30000,
    weekend_price: 38000,
    capacity: 2,
    size_sqft: 600,
    bed_type: "Queen",
    floor: 3,
    view: "City View",
    status: "available",
    amenities: ["Queen Bed", "City View", "Marble Floor", "Rain Shower", "Mini Bar", "Room Service", "Writing Desk", "Safe Box"],
    features: ["Modern royal blend", "Premium linens", "Brass fixtures"],
    images: [
      "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80",
      "https://images.unsplash.com/photo-1591088398332-8a7791972843?w=1200&q=80",
      "https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?w=1200&q=80",
      "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=400&q=80",
    is_featured: false,
    sort_order: 3,
  },
  {
    name: "Courtyard Room",
    slug: "courtyard-room",
    type: "standard",
    description: "A peaceful garden-facing room with traditional Rajasthani charm. Features hand-woven textiles, courtyard access, and a serene ambiance perfect for a restful retreat.",
    short_description: "Peaceful garden-facing room with traditional charm",
    base_price: 18000,
    weekend_price: 22000,
    capacity: 2,
    size_sqft: 450,
    bed_type: "Double",
    floor: 2,
    view: "Garden View",
    status: "available",
    amenities: ["Double Bed", "Garden View", "Rain Shower", "Room Service", "Writing Desk", "Safe Box", "Tea Maker", "Wi-Fi"],
    features: ["Courtyard access", "Traditional textiles", "Peaceful ambience"],
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
      "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1200&q=80",
      "https://images.unsplash.com/photo-1551516594-56cb78394645?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=400&q=80",
    is_featured: false,
    sort_order: 4,
  },
  {
    name: "Throne Terrace Suite",
    slug: "throne-terrace",
    type: "suite",
    description: "An exclusive suite with a private rooftop terrace offering breathtaking sunset views. Features a jacuzzi, private butler, and panoramic 360° views of the city skyline.",
    short_description: "Exclusive suite with private rooftop terrace and sunset views",
    base_price: 65000,
    weekend_price: 80000,
    capacity: 4,
    size_sqft: 1000,
    bed_type: "King",
    floor: 5,
    view: "Panoramic Sunset",
    status: "available",
    amenities: ["King Bed", "Private Terrace", "Sunset View", "Jacuzzi", "Private Butler", "Mini Bar", "Dining Area", "Lounge"],
    features: ["360° views", "Outdoor dining", "Stargazing deck", "Royal telescope"],
    images: [
      "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=1200&q=80",
      "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
      "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=400&q=80",
    is_featured: true,
    sort_order: 5,
  },
  {
    name: "Sheesh Mahal Suite",
    slug: "sheesh-mahal-suite",
    type: "presidential",
    description: "The legendary mirror-palace suite featuring intricate glass mosaic work and crystal chandeliers. At 1,500 sq ft, it includes a marble jacuzzi, private bar, and dining room.",
    short_description: "Mirror palace suite with intricate glass mosaic work and crystal chandeliers",
    base_price: 95000,
    weekend_price: 120000,
    capacity: 6,
    size_sqft: 1500,
    bed_type: "King + Sofa Bed",
    floor: 6,
    view: "Palace Courtyard",
    status: "available",
    amenities: ["King Bed + Sofa Bed", "Private Butler", "Crystal Chandeliers", "Mirror Mosaic Walls", "Marble Jacuzzi", "Private Bar", "Dining Room", "24hr Room Service"],
    features: ["Hand-set mirror work", "Crystal ceiling", "Royal sitting area", "Palace courtyard view"],
    images: [
      "https://images.unsplash.com/photo-1587985064135-0366536e54e0?w=1200&q=80",
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80",
      "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=1200&q=80",
      "https://images.unsplash.com/photo-1590490360182-c33d955bc97e?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1587985064135-0366536e54e0?w=400&q=80",
    is_featured: true,
    sort_order: 6,
  },
  {
    name: "Zenana Retreat",
    slug: "zenana-retreat",
    type: "premium",
    description: "An intimate retreat inspired by the women's quarters of royal palaces. Features silk drapes, a spa bath, aromatherapy kit, and jaali screen windows filtering golden light.",
    short_description: "An intimate women's quarters-inspired retreat with silk drapes and spa bath",
    base_price: 28000,
    weekend_price: 35000,
    capacity: 2,
    size_sqft: 550,
    bed_type: "Queen",
    floor: 3,
    view: "Garden View",
    status: "available",
    amenities: ["Queen Bed", "Silk Drapes", "Spa Bath", "Garden View", "Aromatherapy Kit", "Room Service", "Tea Station", "Wi-Fi"],
    features: ["Jaali screen windows", "Silk upholstery", "Private spa corner"],
    images: [
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1200&q=80",
      "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?w=1200&q=80",
      "https://images.unsplash.com/photo-1570710891163-6d3b5c47248b?w=1200&q=80",
      "https://images.unsplash.com/photo-1551776235-dde6d482980a?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&q=80",
    is_featured: false,
    sort_order: 7,
  },
  {
    name: "Durbar Hall Suite",
    slug: "durbar-hall-suite",
    type: "suite",
    description: "Grand audience hall-inspired suite for large families and VIP groups. At 2,200 sq ft, it features connected rooms, royal arches, hand-painted ceilings, and a private dining area for 8 guests.",
    short_description: "Grand audience hall-inspired suite for large families and VIP groups",
    base_price: 150000,
    weekend_price: 185000,
    capacity: 10,
    size_sqft: 2200,
    bed_type: "2 King Beds + Sofa Beds",
    floor: 4,
    view: "Palace View",
    status: "available",
    amenities: ["2 King Beds + Sofa Beds", "Private Butler Team", "Grand Living Hall", "Kitchenette", "Private Dining Table", "Jacuzzi + Spa Shower", "2 Marble Bathrooms", "Private Balcony"],
    features: ["Connected rooms", "Royal arches", "Hand-painted ceiling", "Durbar-style seating"],
    images: [
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80",
      "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
      "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1200&q=80",
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=400&q=80",
    is_featured: true,
    sort_order: 8,
  },
  {
    name: "Peacock Pavilion Suite",
    slug: "peacock-pavilion",
    type: "suite",
    description: "A peacock-themed luxury suite with private garden pavilion and pool access. Features peacock mosaic art, outdoor daybed, and a water feature creating serene ambiance.",
    short_description: "Peacock-themed luxury suite with garden pavilion and pool access",
    base_price: 70000,
    weekend_price: 88000,
    capacity: 5,
    size_sqft: 1100,
    bed_type: "King + Daybed",
    floor: 4,
    view: "Garden & Pool",
    status: "available",
    amenities: ["King Bed + Daybed", "Private Pavilion", "Pool Access", "Garden View", "Mini Bar", "Rain Shower", "Butler Service", "Lounge Area"],
    features: ["Peacock mosaic art", "Private garden", "Outdoor daybed", "Water feature"],
    images: [
      "https://images.unsplash.com/photo-1568495248636-6432b97bd949?w=1200&q=80",
      "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200&q=80",
      "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=1200&q=80",
      "https://images.unsplash.com/photo-1615460549969-36fa19521a4f?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1568495248636-6432b97bd949?w=400&q=80",
    is_featured: true,
    sort_order: 9,
  },
  {
    name: "Hawa Mahal Room",
    slug: "hawa-mahal-room",
    type: "premium",
    description: "Inspired by the iconic Palace of Winds, this room features ornate jharokha windows allowing natural cross-ventilation and stunning city panorama views.",
    short_description: "Breeze palace-inspired room with ornate jharokha windows and cross-ventilation",
    base_price: 35000,
    weekend_price: 44000,
    capacity: 3,
    size_sqft: 650,
    bed_type: "King",
    floor: 4,
    view: "City Panorama",
    status: "available",
    amenities: ["King Bed", "Jharokha Windows", "City View", "Rain Shower", "Mini Bar", "Room Service", "Writing Desk", "Wi-Fi"],
    features: ["Honeycomb windows", "Cross-ventilation", "Sandstone carvings", "City panorama"],
    images: [
      "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1200&q=80",
      "https://images.unsplash.com/photo-1595576508898-0ad5c879a061?w=1200&q=80",
      "https://images.unsplash.com/photo-1560185009-dddeb820c7b7?w=1200&q=80",
      "https://images.unsplash.com/photo-1584132915807-fd1f5fbc078f?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=400&q=80",
    is_featured: false,
    sort_order: 10,
  },
  {
    name: "Royal Family Wing",
    slug: "royal-family-wing",
    type: "suite",
    description: "Interconnected multi-room wing designed for large families with kids' area. At 3,000 sq ft, it includes 3 bedrooms, a kids play area, full kitchen, and private garden.",
    short_description: "Interconnected multi-room wing designed for large families with kids' area",
    base_price: 200000,
    weekend_price: 250000,
    capacity: 12,
    size_sqft: 3000,
    bed_type: "3 Bedrooms (King + Queen + Bunks)",
    floor: 3,
    view: "Garden View",
    status: "available",
    amenities: ["3 Bedrooms (King + Queen + Bunks)", "Kids Play Area", "Private Butler Team", "Full Kitchen", "Family Dining Hall", "3 Bathrooms", "Private Garden", "24hr Room Service"],
    features: ["Child-safe design", "Game room", "Connected suites", "Private entrance"],
    images: [
      "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=1200&q=80",
      "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&q=80",
    is_featured: true,
    sort_order: 11,
  },
  {
    name: "Diwan-e-Khas Presidential",
    slug: "diwan-e-khas",
    type: "presidential",
    description: "The ultimate presidential suite — an entire palace floor with private elevator. At 5,000 sq ft, it includes 5 bedrooms, private pool, dedicated staff of 4, home theatre, and rooftop terrace with helipad access.",
    short_description: "The ultimate presidential suite — an entire palace floor with private elevator",
    base_price: 500000,
    weekend_price: 650000,
    capacity: 20,
    size_sqft: 5000,
    bed_type: "5 Bedrooms",
    floor: 6,
    view: "360° Panoramic",
    status: "available",
    amenities: ["5 Bedrooms", "Private Elevator", "Grand Living Hall", "Full Kitchen & Bar", "Private Pool", "Dedicated Staff (4)", "Home Theatre", "Rooftop Terrace"],
    features: ["Entire floor", "Private pool & spa", "360° panoramic views", "Helipad access", "State dining room"],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=80",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1200&q=80",
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
      "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?w=1200&q=80"
    ],
    thumbnail: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=400&q=80",
    is_featured: true,
    sort_order: 12,
  },
];

async function seed() {
  console.log("🏰 Reseeding all 12 original rooms...\n");

  // Step 1: Delete all existing rooms (no bookings reference them)
  console.log("  Clearing existing rooms...");
  const { error: delError } = await supabase.from("rooms").delete().neq("id", "00000000-0000-0000-0000-000000000000");
  if (delError) {
    console.error("  ⚠️ Delete warning:", delError.message);
  }

  // Step 2: Insert all 12 rooms
  console.log("  Inserting 12 rooms...");
  const { error: insertError } = await supabase.from("rooms").insert(rooms);
  if (insertError) {
    console.error("  ❌ Insert error:", insertError.message);
    process.exit(1);
  }

  // Step 3: Verify
  const { data: check } = await supabase.from("rooms").select("name, slug, base_price, capacity, status").order("sort_order");
  console.log(`\n✅ Successfully seeded ${check.length} rooms:\n`);
  
  const icons = {
    "maharaja-suite": "👑", "royal-heritage": "🌹", "grand-deluxe": "🏰",
    "courtyard-room": "🌙", "throne-terrace": "🌅", "sheesh-mahal-suite": "💎",
    "zenana-retreat": "🪷", "durbar-hall-suite": "⚜️", "peacock-pavilion": "🦚",
    "hawa-mahal-room": "🪟", "royal-family-wing": "👨‍👩‍👧‍👦", "diwan-e-khas": "🏛️"
  };
  
  check.forEach((r, i) => {
    const icon = icons[r.slug] || "🏨";
    console.log(`  ${i + 1}. ${icon} ${r.name} — ₹${Number(r.base_price).toLocaleString("en-IN")} — ${r.capacity} guests — ${r.status}`);
  });
  
  process.exit(0);
}

seed();
