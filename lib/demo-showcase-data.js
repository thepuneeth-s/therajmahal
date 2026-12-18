export const DEMO_GUEST_PROFILE = {
  name: "Rhea Demo Guest",
  email: "rhea.guest@example.com",
  phone: "+91 ••••• •0101",
  city: "Jaipur",
  country: "India",
  memberSince: "Feb 2024",
  tier: "Gold",
  points: 4820,
};

export const DEMO_STATS = {
  monthlyRevenue: 8940000,
  totalBookings: 248,
  monthBookings: 42,
  occupancy: 68,
  occupiedRooms: 172,
  totalRooms: 253,
  guests: 184,
  averageRating: 4.8,
};

export const DEMO_REVENUE = [
  { date: "14 Dec", revenue: 414000, bookings: 3 },
  { date: "15 Dec", revenue: 578000, bookings: 4 },
  { date: "16 Dec", revenue: 632000, bookings: 5 },
  { date: "17 Dec", revenue: 487000, bookings: 3 },
  { date: "18 Dec", revenue: 725000, bookings: 5 },
];

export const DEMO_BOOKINGS = [
  { ref: "DEMO-RMG-2601", guest: "Rhea Demo Guest", room: "Zenana Retreat", checkIn: "22 Dec 2026", checkOut: "25 Dec 2026", guests: 2, amount: 108560, status: "Confirmed", payment: "Paid" },
  { ref: "DEMO-RMG-2602", guest: "Aarav Demo Guest", room: "Maharaja Suite", checkIn: "20 Dec 2026", checkOut: "23 Dec 2026", guests: 2, amount: 265500, status: "Checked in", payment: "Paid" },
  { ref: "DEMO-RMG-2603", guest: "Mira Demo Guest", room: "Royal Heritage Room", checkIn: "24 Dec 2026", checkOut: "26 Dec 2026", guests: 3, amount: 106200, status: "Pending", payment: "Pending" },
  { ref: "DEMO-RMG-2604", guest: "Isha Demo Guest", room: "Grand Deluxe Room", checkIn: "18 Dec 2026", checkOut: "21 Dec 2026", guests: 2, amount: 106200, status: "Checked in", payment: "Paid" },
  { ref: "DEMO-RMG-2605", guest: "Vihaan Demo Guest", room: "Courtyard Room", checkIn: "17 Dec 2026", checkOut: "19 Dec 2026", guests: 1, amount: 42480, status: "Checked out", payment: "Paid" },
  { ref: "DEMO-RMG-2606", guest: "Diya Demo Guest", room: "Peacock Pavilion", checkIn: "27 Dec 2026", checkOut: "30 Dec 2026", guests: 4, amount: 247800, status: "Confirmed", payment: "Paid" },
  { ref: "DEMO-RMG-2607", guest: "Arjun Demo Guest", room: "Throne Terrace Suite", checkIn: "19 Dec 2026", checkOut: "22 Dec 2026", guests: 2, amount: 230100, status: "Payment failed", payment: "Failed" },
  { ref: "DEMO-RMG-2608", guest: "Saanvi Demo Guest", room: "Royal Family Wing", checkIn: "29 Dec 2026", checkOut: "02 Jan 2027", guests: 5, amount: 943200, status: "Confirmed", payment: "Paid" },
  { ref: "DEMO-RMG-2609", guest: "Kabir Demo Guest", room: "Sheesh Mahal Suite", checkIn: "12 Dec 2026", checkOut: "15 Dec 2026", guests: 2, amount: 336300, status: "Checked out", payment: "Paid" },
  { ref: "DEMO-RMG-2610", guest: "Anaya Demo Guest", room: "Hawa Mahal Room", checkIn: "21 Dec 2026", checkOut: "24 Dec 2026", guests: 2, amount: 123900, status: "Confirmed", payment: "Paid" },
  { ref: "DEMO-RMG-2611", guest: "Reyansh Demo Guest", room: "Diwan-e-Khas Presidential", checkIn: "16 Dec 2026", checkOut: "18 Dec 2026", guests: 3, amount: 1180000, status: "Checked out", payment: "Refunded" },
  { ref: "DEMO-RMG-2612", guest: "Myra Demo Guest", room: "Zenana Retreat", checkIn: "23 Dec 2026", checkOut: "25 Dec 2026", guests: 2, amount: 77880, status: "Confirmed", payment: "Paid" },
];

export const DEMO_GUESTS = [
  { name: "Rhea Demo Guest", email: "rhea.guest@example.com", city: "Jaipur", country: "India", stays: 4, points: 4820, tier: "Gold" },
  { name: "Aarav Demo Guest", email: "aarav.guest@example.com", city: "Mumbai", country: "India", stays: 2, points: 2160, tier: "Silver" },
  { name: "Anaya Demo Guest", email: "anaya.guest@example.com", city: "New Delhi", country: "India", stays: 1, points: 840, tier: "Bronze" },
  { name: "Vivaan Demo Guest", email: "vivaan.guest@example.com", city: "Bengaluru", country: "India", stays: 3, points: 3240, tier: "Silver" },
  { name: "Diya Demo Guest", email: "diya.guest@example.com", city: "London", country: "United Kingdom", stays: 2, points: 5280, tier: "Gold" },
  { name: "Isha Demo Guest", email: "isha.guest@example.com", city: "New York", country: "United States", stays: 1, points: 960, tier: "Bronze" },
  { name: "Kabir Demo Guest", email: "kabir.guest@example.com", city: "Dubai", country: "United Arab Emirates", stays: 5, points: 12900, tier: "Platinum" },
  { name: "Mira Demo Guest", email: "mira.guest@example.com", city: "Singapore", country: "Singapore", stays: 2, points: 1860, tier: "Bronze" },
  { name: "Reyansh Demo Guest", email: "reyansh.guest@example.com", city: "Toronto", country: "Canada", stays: 3, points: 6640, tier: "Gold" },
  { name: "Saanvi Demo Guest", email: "saanvi.guest@example.com", city: "Hyderabad", country: "India", stays: 1, points: 1120, tier: "Bronze" },
  { name: "Vihaan Demo Guest", email: "vihaan.guest@example.com", city: "Chennai", country: "India", stays: 4, points: 7860, tier: "Gold" },
  { name: "Myra Demo Guest", email: "myra.guest@example.com", city: "Sydney", country: "Australia", stays: 2, points: 2900, tier: "Silver" },
];

export const DEMO_ROOMS = [
  { name: "Maharaja Suite", code: "MS-0501", type: "Suite", rate: 75000, status: "Occupied", nextCheckIn: "20 Dec" },
  { name: "Zenana Retreat", code: "ZR-0204", type: "Retreat", rate: 28000, status: "Reserved", nextCheckIn: "22 Dec" },
  { name: "Royal Heritage Room", code: "RH-0312", type: "Heritage", rate: 45000, status: "Available", nextCheckIn: "—" },
  { name: "Grand Deluxe Room", code: "GD-0217", type: "Deluxe", rate: 30000, status: "Occupied", nextCheckIn: "18 Dec" },
  { name: "Throne Terrace Suite", code: "TT-0502", type: "Suite", rate: 65000, status: "Maintenance", nextCheckIn: "—" },
  { name: "Peacock Pavilion", code: "PP-0408", type: "Suite", rate: 70000, status: "Available", nextCheckIn: "—" },
  { name: "Sheesh Mahal Suite", code: "SM-0601", type: "Suite", rate: 95000, status: "Reserved", nextCheckIn: "19 Dec" },
  { name: "Royal Family Wing", code: "FW-0301", type: "Family", rate: 200000, status: "Available", nextCheckIn: "—" },
];

export const DEMO_REVIEWS = [
  { guest: "Aarav Demo Guest", room: "Maharaja Suite", rating: 5, status: "Approved", date: "18 Dec", comment: "Impeccable service and a beautiful room. The team made the stay feel special." },
  { guest: "Diya Demo Guest", room: "Zenana Retreat", rating: 5, status: "Approved", date: "17 Dec", comment: "A peaceful retreat, with thoughtful details from check-in through breakfast." },
  { guest: "Kabir Demo Guest", room: "Sheesh Mahal Suite", rating: 4, status: "Pending", date: "16 Dec", comment: "Wonderful heritage design and attentive staff. Looking forward to returning." },
  { guest: "Mira Demo Guest", room: "Royal Heritage Room", rating: 5, status: "Approved", date: "15 Dec", comment: "An excellent family visit with warm hospitality and a lovely courtyard." },
  { guest: "Isha Demo Guest", room: "Grand Deluxe Room", rating: 4, status: "Pending", date: "14 Dec", comment: "Comfortable room and an easy arrival. The dining team was excellent." },
];

export const DEMO_OFFERS = [
  { name: "Royal Weekend Escape", category: "Romance", discount: "15% off", validity: "Until 31 Jan 2027", status: "Active" },
  { name: "Palace Wellness Retreat", category: "Wellness", discount: "Spa included", validity: "Until 15 Feb 2027", status: "Active" },
  { name: "Family Palace Stay", category: "Family", discount: "₹5,000 off", validity: "Until 28 Feb 2027", status: "Active" },
  { name: "Festive Courtyard Dinner", category: "Dining", discount: "10% off", validity: "Expired 10 Dec 2026", status: "Expired" },
];

export const DEMO_GUEST_REWARDS = [
  { name: "Breakfast for two", points: 500, available: true },
  { name: "60-minute spa treatment", points: 1000, available: true },
  { name: "Room upgrade voucher", points: 1500, available: true },
  { name: "Airport transfer", points: 2000, available: true },
];