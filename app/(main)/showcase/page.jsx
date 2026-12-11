"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Crown,
  Flower2,
  Heart,
  MapPin,
  Sparkles,
  Users,
  Utensils,
} from "lucide-react";
import { ROOM_TYPES } from "@/lib/constants";

const experiences = [
  {
    id: "stay",
    number: "01",
    eyebrow: "A palace to call your own",
    title: "Sleep inside a story.",
    description:
      "Hand-painted ceilings, quiet courtyards and thoughtful modern comforts. Find a room that feels like it was waiting for you.",
    image: "/assets/royal.avif",
    imageAlt: "The Rajmahal Grand's richly detailed palace interiors",
    link: "/rooms",
    linkLabel: "Explore rooms",
    icon: Crown,
  },
  {
    id: "dining",
    number: "02",
    eyebrow: "A table set for a maharaja",
    title: "Come hungry for wonder.",
    description:
      "Gather at Darbaar for regional recipes, open-flame aromas and the kind of long dinner that becomes the evening's best memory.",
    image: "/assets/hall2.avif",
    imageAlt: "A grand heritage dining room prepared for an evening meal",
    link: "/spaces/darbaar",
    linkLabel: "Discover Darbaar",
    icon: Utensils,
  },
  {
    id: "celebrate",
    number: "03",
    eyebrow: "Your moment, made magnificent",
    title: "Make room for a little magic.",
    description:
      "From intimate toasts to grand celebrations, our palace spaces and attentive team make every gathering feel entirely yours.",
    image: "/assets/hall3.avif",
    imageAlt: "A beautifully lit palace hall ready for a celebration",
    link: "/events",
    linkLabel: "Plan an occasion",
    icon: Sparkles,
  },
];

const galleryImages = [
  { src: "/assets/roayl2.avif", alt: "A view into the palace's royal interiors", label: "The palace" },
  { src: "/assets/grand2.avif", alt: "A welcoming guest room at The Rajmahal Grand", label: "The rooms" },
  { src: "/assets/hall.avif", alt: "The palace's grand event hall", label: "The gatherings" },
  { src: "/assets/holiday.avif", alt: "A festive moment at the hotel", label: "The moments" },
];

const moments = [
  {
    title: "A little more romance",
    description: "Private dinners, thoughtful touches and time just for two.",
    image: "/assets/royal3.avif",
    href: "/couples",
    icon: Heart,
  },
  {
    title: "Everyone is invited",
    description: "Room to reconnect, explore and make family traditions.",
    image: "/assets/grand3.avif",
    href: "/family",
    icon: Users,
  },
  {
    title: "A reason to return",
    description: "Seasonal escapes and considered offers for your next stay.",
    image: "/assets/holiday.avif",
    href: "/offers",
    icon: Flower2,
  },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);

function dateAfter(date, days) {
  const result = new Date(`${date}T12:00:00`);
  result.setDate(result.getDate() + days);
  return result.toISOString().slice(0, 10);
}

export default function ShowcasePage() {
  const router = useRouter();
  const today = new Date().toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(dateAfter(today, 1));
  const [guests, setGuests] = useState("2");
  const [experienceId, setExperienceId] = useState("stay");
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [bookingError, setBookingError] = useState("");

  const experience = experiences.find((item) => item.id === experienceId);
  const selectedGalleryImage = galleryImages[galleryIndex];

  function searchRooms(event) {
    event.preventDefault();
    if (!checkIn || !checkOut || checkOut <= checkIn) {
      setBookingError("Choose a check-out date after your arrival.");
      return;
    }

    setBookingError("");
    const params = new URLSearchParams({
      checkIn,
      checkOut,
      adults: guests,
      children: "0",
    });
    router.push(`/rooms?${params.toString()}`);
  }

  function moveGallery(direction) {
    setGalleryIndex((current) => (current + direction + galleryImages.length) % galleryImages.length);
  }

  return (
    <div className="overflow-hidden bg-[#f7f4ed] text-[#191a16]">
      <section className="relative flex min-h-[780px] items-end bg-[#171914] pb-10 pt-36 text-white sm:min-h-[840px] sm:pb-14">
        <Image
          src="/assets/the-royal-grand.avif"
          alt="The Rajmahal Grand, a palace hotel in Jaipur"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-75"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#10120f]/85 via-[#10120f]/45 to-[#10120f]/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#10120f]/80 via-transparent to-[#10120f]/15" />

        <div className="royal-container relative z-10 w-full">
          <div className="max-w-4xl pb-12 sm:pb-20">
            <p className="mb-5 flex items-center gap-3 font-heading text-xs uppercase tracking-[0.3em] text-[#efd887] sm:text-sm">
              <span className="h-px w-9 bg-[#d8bd69]" />
              Jaipur, Rajasthan
            </p>
            <h1 className="max-w-4xl font-display text-4xl leading-[1.2] text-white sm:text-6xl lg:text-7xl">
              The art of a stay <span className="text-[#efd887]">well lived.</span>
            </h1>
            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-white/80 sm:text-xl">
              A living palace. A generous welcome. A little more wonder in every moment.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-body text-sm text-white/80">
              <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-[#efd887]" /> Jaipur, India</span>
              <span className="inline-flex items-center gap-2"><Crown className="h-4 w-4 text-[#efd887]" /> Palace hospitality</span>
              <a href="#discover" className="inline-flex items-center gap-2 transition-colors hover:text-[#efd887]">Discover the hotel <ArrowDown className="h-4 w-4" /></a>
            </div>
          </div>

          <form onSubmit={searchRooms} className="grid gap-3 border border-white/15 bg-[#f8f6f0] p-4 text-[#23251f] shadow-2xl sm:grid-cols-2 sm:p-5 lg:grid-cols-[1fr_1fr_0.8fr_auto] lg:items-end">
            <label className="block">
              <span className="mb-2 flex items-center gap-2 font-heading text-xs uppercase tracking-[0.14em] text-[#636458]"><CalendarDays className="h-4 w-4 text-[#92782d]" /> Arrival</span>
              <input aria-label="Check-in date" type="date" min={today} value={checkIn} onChange={(event) => {
                const nextCheckIn = event.target.value;
                setCheckIn(nextCheckIn);
                if (checkOut <= nextCheckIn) setCheckOut(dateAfter(nextCheckIn, 1));
              }} className="w-full border-b border-[#c9c5b9] bg-transparent py-2 font-body text-base outline-none focus:border-[#92782d]" />
            </label>
            <label className="block">
              <span className="mb-2 flex items-center gap-2 font-heading text-xs uppercase tracking-[0.14em] text-[#636458]"><CalendarDays className="h-4 w-4 text-[#92782d]" /> Departure</span>
              <input aria-label="Check-out date" type="date" min={checkIn ? dateAfter(checkIn, 1) : today} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} className="w-full border-b border-[#c9c5b9] bg-transparent py-2 font-body text-base outline-none focus:border-[#92782d]" />
            </label>
            <label className="block">
              <span className="mb-2 flex items-center gap-2 font-heading text-xs uppercase tracking-[0.14em] text-[#636458]"><Users className="h-4 w-4 text-[#92782d]" /> Guests</span>
              <select aria-label="Number of guests" value={guests} onChange={(event) => setGuests(event.target.value)} className="w-full border-b border-[#c9c5b9] bg-transparent py-2 font-body text-base outline-none focus:border-[#92782d]">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => <option key={count} value={count}>{count} {count === 1 ? "guest" : "guests"}</option>)}
              </select>
            </label>
            <button type="submit" className="flex min-h-12 items-center justify-center gap-3 bg-[#8b0000] px-7 font-heading text-sm uppercase tracking-[0.13em] text-white transition-colors hover:bg-[#681111] focus:outline-none focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2">
              Find a room <ArrowRight className="h-4 w-4" />
            </button>
            {bookingError && <p role="alert" className="font-body text-sm text-[#8b0000] sm:col-span-2 lg:col-span-4">{bookingError}</p>}
          </form>
          <p className="mt-3 text-right font-body text-xs text-white/65">Your stay, your dates. No commitment to browse.</p>
        </div>
      </section>

      <section id="discover" className="scroll-mt-24 py-20 sm:py-28">
        <div className="royal-container grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.24em] text-[#8b0000]">A grand welcome</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl leading-tight text-[#20221c] sm:text-5xl">Some places stay with you.</h2>
          </div>
          <div className="max-w-2xl lg:justify-self-end">
            <p className="font-body text-lg leading-relaxed text-[#5f6058] sm:text-xl">At The Rajmahal Grand, the details tell the story: the hush of a courtyard at dawn, a table that somehow feels like home, and a team that remembers how you take your tea.</p>
            <Link href="/about" className="mt-6 inline-flex items-center gap-3 border-b border-[#a58b43] pb-2 font-heading text-sm uppercase tracking-[0.14em] text-[#6e1d17] transition-colors hover:text-[#a58b43]">The story of Rajmahal <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="border-y border-[#e1ddd2] bg-[#efede5] py-16 sm:py-20">
        <div className="royal-container">
          <div className="mb-9 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-heading text-xs uppercase tracking-[0.24em] text-[#8b0000]">Choose your chapter</p>
              <h2 className="mt-3 font-display text-3xl text-[#20221c] sm:text-4xl">A palace of possibilities.</h2>
            </div>
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Explore hotel experiences">
              {experiences.map((item) => {
                const Icon = item.icon;
                const active = experienceId === item.id;
                return (
                  <button key={item.id} id={`experience-tab-${item.id}`} type="button" role="tab" aria-selected={active} aria-controls="experience-panel" onClick={() => setExperienceId(item.id)} className={`inline-flex min-h-11 items-center gap-2 border px-4 font-heading text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#a58b43] ${active ? "border-[#8b0000] bg-[#8b0000] text-white" : "border-[#c9c5b9] bg-transparent text-[#52534b] hover:border-[#8b0000] hover:text-[#8b0000]"}`}>
                    <Icon className="h-4 w-4" /> {item.id === "stay" ? "Stay" : item.id === "dining" ? "Dine" : "Celebrate"}
                  </button>
                );
              })}
            </div>
          </div>

          <div id="experience-panel" role="tabpanel" aria-labelledby={`experience-tab-${experience.id}`} className="grid overflow-hidden bg-[#f7f4ed] lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative min-h-[300px] sm:min-h-[440px]">
              <Image key={experience.image} src={experience.image} alt={experience.imageAlt} fill sizes="(max-width: 1024px) 100vw, 55vw" className="object-cover" />
              <span className="absolute left-5 top-5 bg-[#f7f4ed] px-3 py-2 font-heading text-xs uppercase tracking-[0.17em] text-[#282a23]">{experience.number} / 03</span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-12 lg:p-14">
              <p className="font-heading text-xs uppercase tracking-[0.2em] text-[#8b0000]">{experience.eyebrow}</p>
              <h3 className="mt-4 font-display text-3xl leading-tight text-[#20221c] sm:text-4xl">{experience.title}</h3>
              <p className="mt-5 max-w-lg font-body text-lg leading-relaxed text-[#62635b]">{experience.description}</p>
              <Link href={experience.link} className="mt-8 inline-flex w-fit items-center gap-3 border-b border-[#a58b43] pb-2 font-heading text-sm uppercase tracking-[0.14em] text-[#6e1d17] transition-colors hover:text-[#a58b43]">{experience.linkLabel} <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="royal-container">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-heading text-xs uppercase tracking-[0.24em] text-[#8b0000]">The rooms</p>
              <h2 className="mt-3 font-display text-3xl text-[#20221c] sm:text-4xl">Find your kind of royal.</h2>
            </div>
            <Link href="/rooms" className="inline-flex items-center gap-2 font-heading text-sm uppercase tracking-[0.12em] text-[#6e1d17] hover:text-[#a58b43]">All rooms & suites <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid gap-x-6 gap-y-10 md:grid-cols-3">
            {ROOM_TYPES.slice(0, 3).map((room, index) => (
              <article key={room.id} className="group">
                <Link href={`/rooms/${room.id}`} className="relative block aspect-[4/3] overflow-hidden bg-[#e1ddd2]">
                  <Image src={room.images[0]} alt={room.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 bg-[#f7f4ed] px-3 py-1.5 font-heading text-[11px] uppercase tracking-[0.15em] text-[#35362f]">{room.size}</span>
                  <span className="absolute bottom-4 right-4 grid h-10 w-10 place-items-center bg-[#f7f4ed] text-[#8b0000] transition-colors group-hover:bg-[#8b0000] group-hover:text-white"><ArrowUpRight className="h-5 w-5" /></span>
                </Link>
                <div className="flex items-start justify-between gap-4 border-b border-[#dedacf] py-4">
                  <div>
                    <p className="mb-1 font-heading text-[11px] uppercase tracking-[0.18em] text-[#8b0000]">{index === 0 ? "The signature suite" : index === 1 ? "Heritage collection" : "A grand favourite"}</p>
                    <h3 className="font-display text-xl text-[#20221c]">{room.name}</h3>
                  </div>
                  <p className="shrink-0 pt-5 text-right font-body text-sm text-[#62635b]">From <span className="block font-heading text-base text-[#20221c]">{formatPrice(room.basePrice)}</span><span className="text-xs">per night</span></p>
                </div>
                <p className="mt-3 font-body text-base leading-relaxed text-[#686960]">{room.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#20251f] py-20 text-[#f7f4ed] sm:py-24">
        <div className="royal-container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="font-heading text-xs uppercase tracking-[0.24em] text-[#e2c76b]">The palace, in moments</p>
            <h2 className="mt-4 max-w-md font-display text-3xl leading-tight sm:text-4xl">Look a little closer.</h2>
            <p className="mt-5 max-w-md font-body text-lg leading-relaxed text-white/65">A glimpse of the rooms, gatherings and quiet corners that make this place feel like nowhere else.</p>
            <div className="mt-8 flex items-center gap-3">
              <button type="button" onClick={() => moveGallery(-1)} aria-label="Previous gallery image" className="grid h-11 w-11 place-items-center border border-white/25 text-white transition-colors hover:border-[#e2c76b] hover:text-[#e2c76b]"><ChevronLeft className="h-5 w-5" /></button>
              <button type="button" onClick={() => moveGallery(1)} aria-label="Next gallery image" className="grid h-11 w-11 place-items-center border border-white/25 text-white transition-colors hover:border-[#e2c76b] hover:text-[#e2c76b]"><ChevronRight className="h-5 w-5" /></button>
              <span className="ml-2 font-heading text-xs uppercase tracking-[0.16em] text-white/55">{String(galleryIndex + 1).padStart(2, "0")} <span className="px-1 text-[#e2c76b]">/</span> {String(galleryImages.length).padStart(2, "0")}</span>
            </div>
            <Link href="/gallery" className="mt-8 inline-flex items-center gap-3 border-b border-[#e2c76b]/60 pb-2 font-heading text-sm uppercase tracking-[0.14em] text-[#e2c76b] hover:text-white">Enter the gallery <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-black/20">
            <Image key={selectedGalleryImage.src} src={selectedGalleryImage.src} alt={selectedGalleryImage.alt} fill sizes="(max-width: 1024px) 100vw, 60vw" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 to-transparent px-5 pb-5 pt-14">
              <p className="font-display text-xl text-white sm:text-2xl">{selectedGalleryImage.label}</p>
              <span className="font-heading text-xs uppercase tracking-[0.14em] text-white/75">Jaipur, India</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="royal-container">
          <div className="mb-10 max-w-2xl">
            <p className="font-heading text-xs uppercase tracking-[0.24em] text-[#8b0000]">Make it your own</p>
            <h2 className="mt-3 font-display text-3xl text-[#20221c] sm:text-4xl">Come for what matters to you.</h2>
          </div>
          <div className="grid gap-7 md:grid-cols-3">
            {moments.map((moment) => {
              const Icon = moment.icon;
              return (
                <Link href={moment.href} key={moment.title} className="group">
                  <div className="relative aspect-[5/4] overflow-hidden bg-[#e1ddd2]">
                    <Image src={moment.image} alt="" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#171914]/75 via-transparent to-transparent" />
                    <span className="absolute bottom-4 left-4 flex items-center gap-2 font-heading text-xs uppercase tracking-[0.16em] text-white"><Icon className="h-4 w-4 text-[#efd887]" /> Discover</span>
                    <span className="absolute bottom-4 right-4 grid h-9 w-9 place-items-center border border-white/60 text-white transition-colors group-hover:border-[#efd887] group-hover:bg-[#efd887] group-hover:text-[#20221c]"><ArrowUpRight className="h-4 w-4" /></span>
                  </div>
                  <h3 className="mt-5 font-display text-xl text-[#20221c] transition-colors group-hover:text-[#8b0000]">{moment.title}</h3>
                  <p className="mt-2 font-body text-base leading-relaxed text-[#686960]">{moment.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-[#e1ddd2] bg-[#eeece3] py-14 sm:py-16">
        <div className="royal-container grid gap-8 sm:grid-cols-3">
          {[
            { title: "A table worth lingering at", text: "Regional flavours, palace recipes and easy-going hospitality.", href: "/spaces/darbaar", label: "Dining", icon: Utensils },
            { title: "Room to exhale", text: "Wellness rituals and restorative pauses in Sukoon Mahal.", href: "/spaces/sukoon-mahal", label: "Wellness", icon: Flower2 },
            { title: "A view from above", text: "Golden-hour skies and a rooftop made for one more story.", href: "/spaces/akaash-terrace", label: "The terrace", icon: Sparkles },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <Link href={item.href} key={item.title} className="group border-l border-[#c8c3b5] pl-5 sm:pl-7">
                <span className="flex items-center gap-2 font-heading text-[11px] uppercase tracking-[0.18em] text-[#8b0000]"><Icon className="h-4 w-4" /> {item.label}</span>
                <h3 className="mt-3 font-display text-xl text-[#20221c]">{item.title}</h3>
                <p className="mt-2 font-body text-base leading-relaxed text-[#686960]">{item.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-heading text-xs uppercase tracking-[0.13em] text-[#6e1d17]">Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#8b0000] py-16 text-white sm:py-20">
        <div className="absolute inset-y-0 right-0 hidden w-1/2 opacity-20 lg:block">
          <Image src="/assets/royal4.avif" alt="" fill sizes="50vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#8b0000] via-[#8b0000]/95 to-[#8b0000]/55" />
        <div className="royal-container relative z-10 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-xs uppercase tracking-[0.24em] text-[#efd887]">Your Jaipur story starts here</p>
            <h2 className="mt-3 font-display text-3xl leading-tight sm:text-4xl">Shall we save you a place?</h2>
            <p className="mt-4 font-body text-lg text-white/75">Choose your dates, find your room and let us take it from there.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/booking" className="inline-flex min-h-12 items-center gap-3 bg-[#e5cc78] px-6 font-heading text-sm uppercase tracking-[0.12em] text-[#29271f] transition-colors hover:bg-white">Begin your booking <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="inline-flex min-h-12 items-center gap-3 border border-white/45 px-6 font-heading text-sm uppercase tracking-[0.12em] text-white transition-colors hover:border-white hover:bg-white/10">Talk to our team <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}