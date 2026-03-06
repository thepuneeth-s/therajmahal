-- ==================
-- 002: Update Room Images & Add Additional Rooms
-- ==================

-- Update existing room images with Unsplash URLs
UPDATE public.rooms SET
  images = ARRAY[
    'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d955bc97e?w=1200&q=80',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80'
  ],
  thumbnail = 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80'
WHERE slug = 'maharaja-suite';

UPDATE public.rooms SET
  images = ARRAY[
    'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200&q=80',
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=1200&q=80',
    'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80'
  ],
  thumbnail = 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=400&q=80'
WHERE slug = 'royal-heritage';

UPDATE public.rooms SET
  images = ARRAY[
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80',
    'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80',
    'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1200&q=80',
    'https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=1200&q=80'
  ],
  thumbnail = 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80'
WHERE slug = 'palace-courtyard';

UPDATE public.rooms SET
  images = ARRAY[
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80',
    'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=1200&q=80',
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80',
    'https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=1200&q=80'
  ],
  thumbnail = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80'
WHERE slug = 'zenana-garden';

UPDATE public.rooms SET
  images = ARRAY[
    'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80',
    'https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=1200&q=80',
    'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80',
    'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1200&q=80'
  ],
  thumbnail = 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=400&q=80'
WHERE slug = 'diwan-i-khas';

-- Add additional rooms
INSERT INTO public.rooms (name, slug, type, description, short_description, base_price, weekend_price, capacity, size_sqft, bed_type, floor, view, status, amenities, features, images, thumbnail, is_featured, sort_order)
VALUES
  (
    'Grand Deluxe Room',
    'grand-deluxe',
    'deluxe',
    'A premium room that blends royal décor with modern comforts. Featuring stunning views, marble flooring, and rain shower, it offers an elevated stay experience at The Rajmahal Grand.',
    'Premium room with royal décor and stunning views.',
    30000.00,
    38000.00,
    2,
    600,
    'Queen',
    3,
    'City View',
    'available',
    ARRAY['Queen Bed', 'City View', 'Marble Floor', 'Rain Shower', 'Mini Bar', 'Room Service', 'Writing Desk', 'Safe Box'],
    ARRAY['Modern royal blend', 'Premium linens', 'Brass fixtures'],
    ARRAY['https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80', 'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=1200&q=80', 'https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=1200&q=80'],
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80',
    false,
    6
  ),
  (
    'Courtyard Room',
    'courtyard-room',
    'standard',
    'A peaceful garden-facing room with traditional Rajasthani charm. Features hand-woven textiles, courtyard access, and a serene ambiance perfect for a restful retreat.',
    'Peaceful garden-facing room with traditional charm.',
    18000.00,
    22000.00,
    2,
    450,
    'Double',
    2,
    'Garden View',
    'available',
    ARRAY['Double Bed', 'Garden View', 'Rain Shower', 'Room Service', 'Writing Desk', 'Safe Box', 'Tea Maker', 'Wi-Fi'],
    ARRAY['Courtyard access', 'Traditional textiles', 'Peaceful ambience'],
    ARRAY['https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80', 'https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=1200&q=80', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80', 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80'],
    'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=400&q=80',
    false,
    7
  ),
  (
    'Throne Terrace Suite',
    'throne-terrace',
    'suite',
    'An exclusive suite with a private rooftop terrace offering breathtaking sunset views. Features a jacuzzi, private butler, and panoramic 360° views of the city skyline.',
    'Exclusive suite with private rooftop terrace and sunset views.',
    65000.00,
    80000.00,
    4,
    1000,
    'King',
    5,
    'Panoramic Sunset',
    'available',
    ARRAY['King Bed', 'Private Terrace', 'Sunset View', 'Jacuzzi', 'Private Butler', 'Mini Bar', 'Dining Area', 'Lounge'],
    ARRAY['360° views', 'Outdoor dining', 'Stargazing deck', 'Royal telescope'],
    ARRAY['https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=1200&q=80', 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80', 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1200&q=80', 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=1200&q=80'],
    'https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=400&q=80',
    true,
    8
  ),
  (
    'Sheesh Mahal Suite',
    'sheesh-mahal-suite',
    'presidential',
    'The legendary mirror-palace suite featuring intricate glass mosaic work and crystal chandeliers. At 1,500 sq ft, it includes a marble jacuzzi, private bar, and dining room.',
    'Mirror palace suite with intricate glass mosaic work.',
    95000.00,
    120000.00,
    6,
    1500,
    'King + Sofa Bed',
    6,
    'Palace Courtyard',
    'available',
    ARRAY['King Bed + Sofa Bed', 'Private Butler', 'Crystal Chandeliers', 'Mirror Mosaic Walls', 'Marble Jacuzzi', 'Private Bar', 'Dining Room', '24hr Room Service'],
    ARRAY['Hand-set mirror work', 'Crystal ceiling', 'Royal sitting area', 'Palace courtyard view'],
    ARRAY['https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1200&q=80', 'https://images.unsplash.com/photo-1631049421450-348ccd7f8949?w=1200&q=80', 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80', 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1200&q=80'],
    'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=400&q=80',
    true,
    9
  ),
  (
    'Zenana Retreat',
    'zenana-retreat',
    'premium',
    'An intimate retreat inspired by the women''s quarters of royal palaces. Features silk drapes, a spa bath, aromatherapy kit, and jaali screen windows filtering golden light.',
    'Intimate retreat with silk drapes and spa bath.',
    28000.00,
    35000.00,
    2,
    550,
    'Queen',
    3,
    'Garden View',
    'available',
    ARRAY['Queen Bed', 'Silk Drapes', 'Spa Bath', 'Garden View', 'Aromatherapy Kit', 'Room Service', 'Tea Station', 'Wi-Fi'],
    ARRAY['Jaali screen windows', 'Silk upholstery', 'Private spa corner'],
    ARRAY['https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=1200&q=80', 'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=1200&q=80', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80', 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80'],
    'https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=400&q=80',
    false,
    10
  ),
  (
    'Peacock Pavilion Suite',
    'peacock-pavilion',
    'suite',
    'A peacock-themed luxury suite with private garden pavilion and pool access. Features peacock mosaic art, outdoor daybed, and a water feature creating serene ambiance.',
    'Peacock-themed luxury suite with garden pavilion.',
    70000.00,
    88000.00,
    5,
    1100,
    'King + Daybed',
    4,
    'Garden & Pool',
    'available',
    ARRAY['King Bed + Daybed', 'Private Pavilion', 'Pool Access', 'Garden View', 'Mini Bar', 'Rain Shower', 'Butler Service', 'Lounge Area'],
    ARRAY['Peacock mosaic art', 'Private garden', 'Outdoor daybed', 'Water feature'],
    ARRAY['https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=1200&q=80', 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80', 'https://images.unsplash.com/photo-1602002418816-5c0aeef426aa?w=1200&q=80', 'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=1200&q=80'],
    'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=400&q=80',
    true,
    11
  ),
  (
    'Hawa Mahal Room',
    'hawa-mahal-room',
    'premium',
    'Inspired by the iconic Palace of Winds, this room features ornate jharokha windows allowing natural cross-ventilation and stunning city panorama views.',
    'Breeze palace-inspired room with ornate jharokha windows.',
    35000.00,
    44000.00,
    3,
    650,
    'King',
    4,
    'City Panorama',
    'available',
    ARRAY['King Bed', 'Jharokha Windows', 'City View', 'Rain Shower', 'Mini Bar', 'Room Service', 'Writing Desk', 'Wi-Fi'],
    ARRAY['Honeycomb windows', 'Cross-ventilation', 'Sandstone carvings', 'City panorama'],
    ARRAY['https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=1200&q=80', 'https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=1200&q=80', 'https://images.unsplash.com/photo-1590490360182-c33d955c4644?w=1200&q=80', 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=1200&q=80'],
    'https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=400&q=80',
    false,
    12
  );
