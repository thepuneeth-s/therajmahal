-- ============================================
-- The Rajmahal Grand Hotels — Seed Data
-- ============================================

-- ==================
-- ROOMS
-- ==================
INSERT INTO public.rooms (id, name, slug, type, description, short_description, base_price, weekend_price, capacity, size_sqft, bed_type, floor, view, status, amenities, features, images, thumbnail, is_featured, sort_order)
VALUES
  (
    'a1b2c3d4-e5f6-7890-abcd-111111111111',
    'Maharaja Suite',
    'maharaja-suite',
    'suite',
    'Experience the grandeur of Indian royalty in our flagship Maharaja Suite. Spanning over 1,200 sq ft, this opulent retreat features hand-carved teakwood furniture, silk draperies, a private balcony overlooking the palace gardens, and a marble-clad bathroom with a jacuzzi.',
    'Our flagship royal suite with panoramic palace garden views and private balcony.',
    24900.00,
    29900.00,
    4,
    1200,
    'King',
    5,
    'Palace Gardens',
    'available',
    ARRAY['WiFi', 'Mini Bar', 'Room Service', 'Jacuzzi', 'Butler Service', 'Lounge Access'],
    ARRAY['Private balcony', 'Hand-carved teakwood furniture', 'Silk draperies', 'Crystal chandelier', 'Walk-in wardrobe', 'Separate living area'],
    ARRAY['/images/rooms/maharaja-1.jpg', '/images/rooms/maharaja-2.jpg', '/images/rooms/maharaja-3.jpg', '/images/rooms/maharaja-4.jpg'],
    '/images/rooms/maharaja-thumb.jpg',
    true,
    1
  ),
  (
    'a1b2c3d4-e5f6-7890-abcd-222222222222',
    'Royal Heritage Room',
    'royal-heritage',
    'deluxe',
    'Step into a world of refined elegance with our Royal Heritage Room. Adorned with traditional Rajasthani artwork and fitted with modern amenities, this 650 sq ft room offers the perfect blend of heritage charm and contemporary comfort.',
    'Heritage-inspired luxury with traditional Rajasthani artwork and modern comfort.',
    11900.00,
    14900.00,
    2,
    650,
    'King',
    3,
    'Courtyard',
    'available',
    ARRAY['WiFi', 'Mini Bar', 'Room Service', 'Tea Maker', 'Safe'],
    ARRAY['Rajasthani artwork', 'Marble flooring', 'Rain shower', 'Work desk', 'Sitting area'],
    ARRAY['/images/rooms/heritage-1.jpg', '/images/rooms/heritage-2.jpg', '/images/rooms/heritage-3.jpg'],
    '/images/rooms/heritage-thumb.jpg',
    true,
    2
  ),
  (
    'a1b2c3d4-e5f6-7890-abcd-333333333333',
    'Palace Courtyard Room',
    'palace-courtyard',
    'premium',
    'Overlooking the magnificent inner courtyard with its ornate fountain, the Palace Courtyard Room offers 850 sq ft of luxurious living space. Features include a canopy bed, antique furnishings, and a spacious marble bathroom.',
    'Overlooking the inner courtyard fountain with canopy bed and antique furnishings.',
    18900.00,
    22900.00,
    3,
    850,
    'King',
    2,
    'Inner Courtyard',
    'available',
    ARRAY['WiFi', 'Mini Bar', 'Room Service', 'Bathtub', 'Lounge Access', 'Tea Maker'],
    ARRAY['Courtyard view', 'Canopy bed', 'Antique furnishings', 'Marble bathroom', 'Dressing room', 'Sitting area'],
    ARRAY['/images/rooms/courtyard-1.jpg', '/images/rooms/courtyard-2.jpg', '/images/rooms/courtyard-3.jpg'],
    '/images/rooms/courtyard-thumb.jpg',
    true,
    3
  ),
  (
    'a1b2c3d4-e5f6-7890-abcd-444444444444',
    'Zenana Garden Room',
    'zenana-garden',
    'standard',
    'Inspired by the serene women''s quarters of Indian palaces, the Zenana Garden Room offers a tranquil retreat. At 500 sq ft, it features delicate jali work, pastel silk furnishings, and views of the rose garden.',
    'A serene retreat with jali work details and rose garden views.',
    8900.00,
    10900.00,
    2,
    500,
    'Queen',
    2,
    'Rose Garden',
    'available',
    ARRAY['WiFi', 'Room Service', 'Tea Maker', 'Safe'],
    ARRAY['Jali screen details', 'Pastel silk furnishings', 'Garden view', 'Rain shower', 'Writing desk'],
    ARRAY['/images/rooms/zenana-1.jpg', '/images/rooms/zenana-2.jpg', '/images/rooms/zenana-3.jpg'],
    '/images/rooms/zenana-thumb.jpg',
    false,
    4
  ),
  (
    'a1b2c3d4-e5f6-7890-abcd-555555555555',
    'Diwan-i-Khas Grand Suite',
    'diwan-i-khas',
    'presidential',
    'Named after the legendary Hall of Private Audience, this is our most exclusive accommodation at 1,800 sq ft. Featuring a private dining room, personal butler service, a rooftop terrace, and furnishings inspired by Mughal emperors.',
    'Our most exclusive suite with private dining, rooftop terrace, and Mughal-inspired grandeur.',
    34900.00,
    42900.00,
    6,
    1800,
    'Emperor King',
    6,
    'City Panorama',
    'available',
    ARRAY['WiFi', 'Mini Bar', 'Room Service', 'Jacuzzi', 'Butler Service', 'Lounge Access', 'Private Dining', 'Rooftop Access'],
    ARRAY['Rooftop terrace', 'Private dining room', 'Personal butler', 'Mughal-inspired decor', 'Home theatre system', 'Steam room', 'Walk-in wardrobe', 'Separate study'],
    ARRAY['/images/rooms/diwan-1.jpg', '/images/rooms/diwan-2.jpg', '/images/rooms/diwan-3.jpg', '/images/rooms/diwan-4.jpg'],
    '/images/rooms/diwan-thumb.jpg',
    true,
    5
  );

-- ==================
-- OFFERS
-- ==================
INSERT INTO public.offers (name, slug, description, short_description, discount_type, discount_value, min_nights, valid_from, valid_until, room_types, inclusions, terms, is_active, sort_order)
VALUES
  (
    'Royal Honeymoon Package',
    'royal-honeymoon',
    'Celebrate your love in true royal fashion. This exclusive honeymoon package includes luxurious suite accommodation, couple spa treatments, candlelit dinner, and romantic turndown service.',
    'A romantic royal getaway for newlyweds.',
    'percentage',
    20,
    2,
    '2024-01-01',
    '2025-12-31',
    ARRAY['suite', 'presidential'],
    ARRAY['Couple spa treatment', 'Candlelit dinner for two', 'Rose petal turndown', 'Champagne & chocolates', 'Late checkout', 'Airport transfer'],
    'Subject to availability. Minimum 2-night stay required. Cannot be combined with other offers.',
    true,
    1
  ),
  (
    'Weekend Royal Retreat',
    'weekend-retreat',
    'Escape the week with a rejuvenating weekend at The Rajmahal Grand. Enjoy special weekend rates, complimentary breakfast buffet, and access to our wellness facilities.',
    'Rejuvenating weekend getaway with special rates.',
    'percentage',
    15,
    2,
    '2024-01-01',
    '2025-12-31',
    ARRAY['deluxe', 'premium', 'suite'],
    ARRAY['Buffet breakfast', 'Spa access', 'Pool access', 'Welcome drink', 'Late checkout until 2 PM'],
    'Valid for Friday-Sunday stays only. Subject to availability.',
    true,
    2
  ),
  (
    'Grand Celebration Package',
    'grand-celebration',
    'Make your special occasions truly grand. Whether it''s an anniversary, birthday, or milestone celebration, we create unforgettable memories.',
    'Celebrate special occasions in grand royal style.',
    'fixed',
    5000,
    1,
    '2024-01-01',
    '2025-12-31',
    ARRAY['suite', 'premium', 'presidential'],
    ARRAY['Decorated room', 'Custom cake', 'Dinner for two', 'Photographer session', 'Flower arrangement', 'Special gift'],
    'Advance booking of 7 days required. Customization available at additional cost.',
    true,
    3
  ),
  (
    'Family Heritage Experience',
    'family-heritage',
    'Create lasting family memories while exploring India''s rich heritage. Includes interconnecting rooms, kids'' activities, and cultural experiences for the whole family.',
    'Heritage experiences for the whole family.',
    'percentage',
    10,
    3,
    '2024-01-01',
    '2025-12-31',
    ARRAY['deluxe', 'premium'],
    ARRAY['Interconnecting rooms', 'Kids welcome kit', 'Heritage walk tour', 'Family dinner', 'Activity passes', 'Babysitter on request'],
    'Minimum 3-night stay. Children under 5 stay free.',
    true,
    4
  ),
  (
    'Wellness & Ayurveda Retreat',
    'wellness-retreat',
    'Restore your mind, body, and spirit with our curated Ayurvedic wellness program. Includes daily yoga, meditation, spa treatments, and healthy cuisine.',
    'Restore mind, body, and spirit with Ayurveda.',
    'percentage',
    25,
    5,
    '2024-01-01',
    '2025-12-31',
    ARRAY['suite', 'premium'],
    ARRAY['Daily yoga sessions', 'Ayurvedic consultation', '3 spa treatments', 'Healthy cuisine menu', 'Meditation sessions', 'Wellness kit'],
    'Minimum 5-night stay. Health consultation included. Advance booking recommended.',
    true,
    5
  ),
  (
    'Extended Stay Royal Residence',
    'extended-stay',
    'Make The Rajmahal Grand your home away from home. Extended stay guests enjoy significantly reduced rates, complimentary laundry, and exclusive privileges.',
    'Home away from home with exclusive long-stay privileges.',
    'percentage',
    30,
    7,
    '2024-01-01',
    '2025-12-31',
    ARRAY['standard', 'deluxe', 'premium', 'suite'],
    ARRAY['30% off room rate', 'Daily breakfast', 'Weekly laundry service', 'Airport transfers', 'Lounge access', 'Dedicated concierge'],
    'Minimum 7-night stay required. Rate varies by room type and season.',
    true,
    6
  );

-- ==================
-- SAMPLE REVIEWS
-- ==================
-- Note: These require actual user IDs. If inserting without real users,
-- skip this section or create test profiles first.

-- No seed reviews until real users exist (handled via the application).
