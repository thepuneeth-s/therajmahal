"use client";

import { useState, useEffect, useCallback } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Camera } from "lucide-react";

const GALLERY_CATEGORIES = [
  "All",
  "Rooms & Suites",
  "Dining",
  "Spa & Wellness",
  "Pool & Leisure",
  "Events",
  "Lobby & Interiors",
  "Exteriors & Views",
  "Heritage & Architecture",
];

const GALLERY_IMAGES = [
  /* ──── Rooms & Suites (8) ──── */
  { src: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800", category: "Rooms & Suites", title: "Maharaja Suite – Bedroom", size: "tall" },
  { src: "https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800", category: "Rooms & Suites", title: "Royal Heritage Room" },
  { src: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=800", category: "Rooms & Suites", title: "Palace Courtyard Suite" },
  { src: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800", category: "Rooms & Suites", title: "Zenana Garden Room" },
  { src: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800", category: "Rooms & Suites", title: "Diwan-i-Khas Grand Suite", size: "wide" },
  { src: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=800", category: "Rooms & Suites", title: "Suite Bathroom – Marble Finish" },
  { src: "https://images.unsplash.com/photo-1566665797739-1674de7a421a?w=800", category: "Rooms & Suites", title: "Sheesh Mahal Suite – Living Area" },
  { src: "https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=800", category: "Rooms & Suites", title: "Royal Family Wing – Master Bedroom" },

  /* ──── Dining (7) ──── */
  { src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800", category: "Dining", title: "Durbar – Fine Dining Hall", size: "wide" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800", category: "Dining", title: "The Courtyard Café" },
  { src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800", category: "Dining", title: "Zenana Lounge – Bar Area" },
  { src: "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=800", category: "Dining", title: "Royal Breakfast Spread" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800", category: "Dining", title: "Chef's Table Experience" },
  { src: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800", category: "Dining", title: "In-Room Dining Setup", size: "tall" },
  { src: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=800", category: "Dining", title: "Cocktail Artistry at Zenana" },

  /* ──── Spa & Wellness (6) ──── */
  { src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=800", category: "Spa & Wellness", title: "Royal Ayurvedic Massage", size: "tall" },
  { src: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800", category: "Spa & Wellness", title: "Sukoon Mahal – Treatment Room" },
  { src: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800", category: "Spa & Wellness", title: "Yoga Pavilion at Sunrise" },
  { src: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=800", category: "Spa & Wellness", title: "Steam Room & Hammam" },
  { src: "https://images.unsplash.com/photo-1519823551278-64ac92734fb1?w=800", category: "Spa & Wellness", title: "Herbal Oil Selection" },
  { src: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=800", category: "Spa & Wellness", title: "Meditation Garden" },

  /* ──── Pool & Leisure (5) ──── */
  { src: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800", category: "Pool & Leisure", title: "Infinity Pool – Aerial View", size: "wide" },
  { src: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800", category: "Pool & Leisure", title: "Poolside at Golden Hour" },
  { src: "https://images.unsplash.com/photo-1573052905904-34ad8c27f0cc?w=800", category: "Pool & Leisure", title: "Pool Cabanas & Loungers" },
  { src: "https://images.unsplash.com/photo-1575429198097-0414ec08e8cd?w=800", category: "Pool & Leisure", title: "Rose Petal Bath Experience", size: "tall" },
  { src: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800", category: "Pool & Leisure", title: "Evening Pool Illumination" },

  /* ──── Events (5) ──── */
  { src: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800", category: "Events", title: "Sheesh Mahal Grand Ballroom", size: "wide" },
  { src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=800", category: "Events", title: "Royal Wedding Decoration" },
  { src: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?w=800", category: "Events", title: "Conference Setup – Boardroom" },
  { src: "https://images.unsplash.com/photo-1478146059778-26028b07395a?w=800", category: "Events", title: "Banquet Table Arrangement", size: "tall" },
  { src: "https://images.unsplash.com/photo-1530023367847-a683933f4172?w=800", category: "Events", title: "Outdoor Ceremony at Dusk" },

  /* ──── Lobby & Interiors (6) ──── */
  { src: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800", category: "Lobby & Interiors", title: "Grand Lobby & Reception", size: "wide" },
  { src: "https://images.unsplash.com/photo-1585518419759-7fe2e0fbf8a6?w=800", category: "Lobby & Interiors", title: "Crystal Chandelier Detail" },
  { src: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800", category: "Lobby & Interiors", title: "Heritage Corridor – Night" },
  { src: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?w=800", category: "Lobby & Interiors", title: "Royal Staircase" , size: "tall" },
  { src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800", category: "Lobby & Interiors", title: "Lounge Seating Area" },
  { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800", category: "Lobby & Interiors", title: "Palace Library & Reading Room" },

  /* ──── Exteriors & Views (7) ──── */
  { src: "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800", category: "Exteriors & Views", title: "Palace Façade at Dusk", size: "wide" },
  { src: "https://images.unsplash.com/photo-1548013146-72479768bada?w=800", category: "Exteriors & Views", title: "Mughal Garden Courtyard" },
  { src: "https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800", category: "Exteriors & Views", title: "Sunset Over the Aravallis", size: "tall" },
  { src: "https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800", category: "Exteriors & Views", title: "Palace Entrance Gate" },
  { src: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?w=800", category: "Exteriors & Views", title: "Night View – Illuminated Palace" },
  { src: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?w=800", category: "Exteriors & Views", title: "Rooftop Panorama" },
  { src: "https://images.unsplash.com/photo-1615880484746-a134be9a6ecf?w=800", category: "Exteriors & Views", title: "Palace Gardens – Morning Mist" },

  /* ──── Heritage & Architecture (6) ──── */
  { src: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800", category: "Heritage & Architecture", title: "Heritage Archway Detail", size: "tall" },
  { src: "https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?w=800", category: "Heritage & Architecture", title: "Mughal Jali Screen" },
  { src: "https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800", category: "Heritage & Architecture", title: "Dome Ceiling – Painted Frescoes", size: "wide" },
  { src: "https://images.unsplash.com/photo-1585128792020-803d29415281?w=800", category: "Heritage & Architecture", title: "Marble Inlay Craftsmanship" },
  { src: "https://images.unsplash.com/photo-1598091383021-15ddea10925d?w=800", category: "Heritage & Architecture", title: "Sandstone Carved Pillars" },
  { src: "https://images.unsplash.com/photo-1597074866923-dc0589150358?w=800", category: "Heritage & Architecture", title: "Vintage Palace Clock Tower" },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightbox, setLightbox] = useState(null);

  const filtered = activeCategory === "All" ? GALLERY_IMAGES : GALLERY_IMAGES.filter((img) => img.category === activeCategory);

  const openLightbox = (index) => setLightbox(index);
  const closeLightbox = useCallback(() => setLightbox(null), []);
  const prev = useCallback(() => setLightbox((i) => (i > 0 ? i - 1 : filtered.length - 1)), [filtered.length]);
  const next = useCallback(() => setLightbox((i) => (i < filtered.length - 1 ? i + 1 : 0)), [filtered.length]);

  /* Keyboard navigation for lightbox */
  useEffect(() => {
    if (lightbox === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightbox, closeLightbox, prev, next]);

  /* Count per category for badges */
  const getCategoryCount = (cat) => {
    if (cat === "All") return GALLERY_IMAGES.length;
    return GALLERY_IMAGES.filter((img) => img.category === cat).length;
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-midnight-950 pt-36 pb-24">
        <div className="royal-container text-center">
          <p className="text-gold-400 font-heading text-sm uppercase tracking-[0.3em] mb-3">Visual Journey</p>
          <h1 className="font-display text-4xl md:text-5xl text-marble-50 mb-4">Gallery</h1>
          <p className="text-marble-400 font-body max-w-2xl mx-auto">
            Explore the timeless elegance and royal grandeur of The Rajmahal Grand Hotels through {GALLERY_IMAGES.length} curated photographs.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="royal-container py-8">
        <div className="flex flex-wrap gap-2 justify-center">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`group flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-sm font-heading transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-crimson-700 text-marble-50 shadow-lg shadow-crimson-700/20"
                  : "bg-marble-100 text-marble-600 hover:bg-marble-200 hover:text-midnight-900"
              }`}
            >
              {cat}
              <span className={`text-[10px] font-body px-1.5 py-0.5 rounded-full transition-colors ${
                activeCategory === cat
                  ? "bg-marble-50/20 text-marble-50"
                  : "bg-marble-200 text-marble-500 group-hover:bg-marble-300"
              }`}>
                {getCategoryCount(cat)}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Masonry-style Gallery Grid */}
      <section className="royal-container pb-16">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {filtered.map((img, idx) => {
            /* Determine aspect ratio based on size hint */
            const aspectClass =
              img.size === "tall" ? "aspect-[3/4]" :
              img.size === "wide" ? "aspect-[16/10]" :
              idx % 5 === 0 ? "aspect-[4/5]" :
              idx % 7 === 0 ? "aspect-[16/10]" :
              "aspect-[4/3]";

            return (
              <div
                key={`${img.title}-${idx}`}
                className="group relative break-inside-avoid rounded-xl overflow-hidden cursor-pointer"
                onClick={() => openLightbox(idx)}
              >
                <div className={`${aspectClass} w-full`}>
                  <img
                    src={img.src}
                    alt={img.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight-950/80 via-midnight-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                  <div className="translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-marble-50 font-heading text-sm mb-0.5">{img.title}</p>
                    <p className="text-marble-400 text-xs font-body">{img.category}</p>
                  </div>
                  <div className="absolute top-3 right-3 bg-midnight-950/50 backdrop-blur-sm rounded-full p-2 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                    <ZoomIn className="w-4 h-4 text-marble-50" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Photo count summary */}
        <div className="mt-10 text-center">
          <p className="text-marble-400 text-sm font-body flex items-center justify-center gap-2">
            <Camera className="w-4 h-4" />
            Showing {filtered.length} of {GALLERY_IMAGES.length} photographs
            {activeCategory !== "All" && (
              <button
                onClick={() => setActiveCategory("All")}
                className="text-crimson-600 hover:text-crimson-700 underline underline-offset-2 ml-1 transition-colors"
              >
                View all
              </button>
            )}
          </p>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 bg-midnight-950/95 backdrop-blur-sm z-50 flex items-center justify-center animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Close */}
          <button
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            className="absolute top-4 right-4 sm:top-6 sm:right-6 text-marble-50/70 hover:text-marble-50 transition-colors z-10 bg-midnight-950/40 backdrop-blur-sm rounded-full p-2"
          >
            <X className="w-6 h-6 sm:w-7 sm:h-7" />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); prev(); }}
            className="absolute left-2 sm:left-4 md:left-8 text-marble-50/70 hover:text-marble-50 transition-colors z-10 bg-midnight-950/40 backdrop-blur-sm rounded-full p-2 sm:p-3"
          >
            <ChevronLeft className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); next(); }}
            className="absolute right-2 sm:right-4 md:right-8 text-marble-50/70 hover:text-marble-50 transition-colors z-10 bg-midnight-950/40 backdrop-blur-sm rounded-full p-2 sm:p-3"
          >
            <ChevronRight className="w-6 h-6 sm:w-8 sm:h-8" />
          </button>

          {/* Image */}
          <div className="max-w-6xl max-h-[90vh] mx-4 sm:mx-8" onClick={(e) => e.stopPropagation()}>
            <img
              src={filtered[lightbox].src.replace("w=800", "w=1400")}
              alt={filtered[lightbox].title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
            />
            <div className="text-center mt-4">
              <p className="text-marble-50 font-heading text-lg">{filtered[lightbox].title}</p>
              <p className="text-marble-400 text-sm font-body mt-1">
                {filtered[lightbox].category} &middot; {lightbox + 1} of {filtered.length}
              </p>
              <p className="text-marble-500/60 text-xs font-body mt-2">Use ← → arrow keys to navigate &middot; ESC to close</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
