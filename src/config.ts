/* =====================================================================
   ⭐  EDIT THIS FILE — everything about the wedding lives here.
   Change names, dates, venue, text, links and photos below.
   ===================================================================== */

import heroCouple from "./assets/images/hero-couple.jpg";
import kevin from "./assets/images/kevin.jpg";
import deepanshi from "./assets/images/deepanshi.jpg";
import haldi from "./assets/images/haldi.jpg";
import mehendi from "./assets/images/mehendi.jpg";
import rings from "./assets/images/rings.jpg";
import silhouette from "./assets/images/silhouette.jpg";
import venueImg from "./assets/images/venue.jpg";

/* ----------------------------- couple ----------------------------- */

export const WEDDING = {
  groom: "Kevin",
  bride: "Deepanshi",
  initials: "ੴ",

  /* ⭐ WEDDING DATE & TIME
     Edit to the final ceremony date — format "YYYY-MM-DDTHH:MM:SS"
     (24-hour clock, guests' local time). This drives the countdown,
     the hero, the scratch card and "Add to Calendar". */
  dateISO: "2027-01-22T09:30:00",
  dateTentative: false,

  /* ⭐ VENUE */
  venue: "Majestic Crown Banquet",
  city: "New Delhi",
  address: "24, Najafgarh Rd, Block C, Najafgarh Road Industrial Area, New Delhi, Delhi 110015, India",
  mapUrl: "https://maps.app.goo.gl/V2hjGqtgiF5oF9TY6",

  /* ⭐ BACKGROUND MUSIC — YES, you can change it!
     Option 1 (default): leave as null to use the built-in soft
       instrumental (plays instantly, no file needed).
     Option 2 (your own song):
       1. Drop your mp3 into `public/music/` (e.g. `public/music/wedding.mp3`)
       2. Set the line below to: musicUrl: "./music/wedding.mp3"
       (Keep the ./ at the start — it makes the song work on GitHub Pages.) */
  musicUrl: "./music/wedding.mp3" as string | null,

  /* --------------------------- copy --------------------------- */

  tagline: "Together with their families",
  invitationHeading: "An Invitation",
  invitationMessage: [
    "From the first hello to this forever, every moment with you has felt like home. As we take this step — to stand as one, with our families beside us — our hearts are fullest when you are there.",
    "Your blessings are the only luxury we seek, your presence the only gift we hope for. Join us as we commit to an ever lasting companionship, and let the evening unfold in gold, music and memory.",
  ],
  loveStory:
    "It began with a message that never stopped replying. Two worlds, one playlist, a thousand late-night calls — and a love that grew quieter, deeper and braver with every passing day. Now, with the blessings of both families, they are ready to make it forever.",

  /* --------------------------- people --------------------------- */

  story: {
    him: {
      name: "Kevin",
      title: "The Groom",
      photo: kevin,
      blurb:
        "Plans trips like missions and remembers every song you have ever loved. Engineer by profession, one-pan chef by passion, heart fully Deepanshi's.",
      parents: "S/O Mrs Kamaljeet Kaur & Mr Ajaypal Singh",
    },
    her: {
      name: "Deepanshi",
      title: "The Bride",
      photo: deepanshi,
      blurb:
        "Packs for every trip like a pro and turns ordinary days into adventures. Creative mind by profession, certified foodie by passion, heart fully Kevin’s.",
      parents: "D/O Mrs Anita Thakur & Mr Ajay Thakur",
    },
  },

  /* ------------------------- events ------------------------- */

  /* Fill dateISO/time for each event once confirmed. Null shows an elegant
     "To Be Announced" chip and hides the calendar button automatically. */
  events: [
    {
      id: "paath",
      name: "Paath Day — Sukhmani Sahib",
      subtitle: "Sukhmani Sahib Path 11:30 AM · Guru ka Langer 1:00 PM · Jaggo Night 8:00 PM",
      dateISO: "2027-01-20T11:30:00",
      time: "11:30 AM",
      schedule: [
        "Sukhmani Sahib Path 11:30 AM",
        "Guru ka Langer 1:00 PM",
        "Jaggo Night 8:00 PM",
      ],
      venue: "Home, WZ-85, Gali No. 7A, Virender Nagar, Janakpuri, New Delhi, Delhi 110058, India",
    },
    {
      id: "haldi",
      name: "Haldi Ceremony & Lunch",
      subtitle: "Haldi ceremony followed by lunch at 12:00 PM",
      dateISO: "2027-01-21T12:00:00",
      time: "12:00 PM",
      schedule: [
        "Haldi ceremony followed by lunch at 12:00 PM",
      ],
      venue: "Home, WZ-85, Gali No. 7A, Virender Nagar, Janakpuri, New Delhi, Delhi 110058, India",
    },
    {
      id: "wedding",
      name: "The Wedding",
      subtitle: "8:00 AM Sehra Bandi at home · 9:30 AM Laavan Phere at Bali Nagar Gurudwara · 12:00 PM Marriage ceremony at Majestic Crown · 5:00 PM Doli / Vidai",
      dateISO: "2027-01-22T09:30:00",
      time: "9:30 AM",
      schedule: [
        "Sehra Bandi at home 8:00 AM",
        "Laavan Phere at Bali Nagar Gurudwara 9:30 AM",
        "Marriage ceremony at Majestic Crown 12:00 PM",
        "Doli / Vidai 5:00 PM",
      ],
      venue: "Majestic Crown Banquet, 24, Najafgarh Rd, Block C, Najafgarh Road Industrial Area, New Delhi, Delhi 110015, India",
    },
  ],

  /* --------------------------- venue --------------------------- */

  venueBlurb:
    "A regal address in the heart of Delhi — crystal chandeliers, emerald drapery and ballroom floors made for dancing until the night gives in.",
  venueTips: [
    {
      title: "Getting There",
      text: "Majestic Crown is well connected by metro and road. Cabs and app rides reach the doorstep — arrive 30 minutes early for the grandeur.",
    },
    {
      title: "Stay Close",
      text: "A curated list of partner hotels around Delhi will be shared with confirmed guests — several steps or a short drive from the venue.",
    },
    {
      title: "Plan Together",
      text: "Traveling from far away? Reach out to the family group and coordinate cabs and rooms — no guest should celebrate alone.",
    },
  ],

  /* ------------------------- dress code ------------------------- */

  dressCode: {
    title: "Royal Elegance",
    note: "An opulent palette inspired by the venue — jewel tones, fine silks and a touch of gold. Traditional and black-tie are both welcome.",
    swatches: [
      { name: "Royal Emerald", hex: "#1B3B2B" },
      { name: "Deep Burgundy", hex: "#4A0E17" },
      { name: "Champagne", hex: "#D4AF37" },
      { name: "Warm Ivory", hex: "#FAF6F0" },
      { name: "Midnight", hex: "#131A24" },
      { name: "Dusty Rose", hex: "#C98A8A" },
    ],
  },

  /* --------------------------- photos --------------------------- */
  /* ⭐ YES — you can change ALL photos!
     EASIEST WAY: open the folder `src/assets/images/` and replace the
     .jpg files with your own photos, KEEPING THE SAME FILE NAMES:
       hero-couple.jpg  → main couple photo (hero + gallery)
       kevin.jpg        → groom portrait
       deepanshi.jpg    → bride portrait
       haldi.jpg        → candid / haldi moment
       mehendi.jpg      → mehendi / details
       rings.jpg        → rings / details
       silhouette.jpg   → romantic candid
       venue.jpg        → venue / ballroom shot
     Then push to GitHub — the site rebuilds with your photos.
     (Tip: landscape photos look best for hero/venue; portrait for profiles.) */

  photos: {
    hero: heroCouple,
    gallery: [
      { src: heroCouple, caption: "The two of them" },
      { src: rings, caption: "The promise" },
      { src: silhouette, caption: "Golden hour" },
      { src: kevin, caption: "His moment" },
      { src: deepanshi, caption: "Her moment" },
    ],
    polaroids: [
      { src: rings, caption: "the promise" },
      { src: silhouette, caption: "golden hour" },
    ],
  },

  venueImage: venueImg,

  /* --------------------------- rsvp --------------------------- */

  /* Optional: to receive RSVPs, create a free form at formspree.io,
     paste its endpoint below (e.g. "https://formspree.io/f/xxxx") and
     the form will submit there. Leave null for on-screen
     confirmation only. */
  /* Optional: to receive RSVPs in Google Sheets, deploy the Google Apps Script
     from GOOGLE_SHEETS_SETUP.md as a Web App and paste its URL below. */
  googleSheetWebAppUrl:
    "https://script.google.com/macros/s/AKfycbwz6km0PTboHlYEAelHiEYYfsugE-g5jw-Vyx5kXbXeUEBl3asWuqdJILhUirnUbJXb/exec" as string | null,
  rsvpFormEndpoint: null as string | null,
};

/* --------------------------- helpers --------------------------- */

export function formatDate(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatTime(iso: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
}
