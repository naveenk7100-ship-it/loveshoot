/**
 * =======================================================================
 * LOVESHOOT CONFIGURATION FILE (src/data.js)
 * =======================================================================
 * 
 * ALL content, business information, social media links, reel embeds,
 * packages, FAQs, and demo leads live in this single file.
 * 
 * TO CUSTOMIZE:
 * 1. WhatsApp Number: Edit LOVESHOOT_CONFIG.whatsappNumber (10-12 digits without '+').
 * 2. Instagram: Edit LOVESHOOT_CONFIG.instagramUrl.
 * 3. Reels: Update the items array in REEL_CATEGORIES with your actual Instagram Reel URLs.
 * 4. Packages: Adjust pricing, turnaround time, or deliverables in PACKAGES.
 * 
 * =======================================================================
 */

export const LOVESHOOT_CONFIG = {
  // Brand details (Real details as specified)
  brandName: "Loveshoot",
  displayName: "Loveshoot • Visual Storyteller",
  handle: "@loveee.shoot",
  instagramUrl: "https://www.instagram.com/loveee.shoot",
  
  // Tagline & Bio directly from verified brief
  tagline: "Shoot • Edit • Deliver",
  bio: "Shoot • Edit • Deliver, shot on iPhone. Cinematic reels for automotive delivery moments, endurance events, college fests, and high-impact business launches.",
  deviceBadge: "Shot on iPhone 15 Pro",
  
  // REPLACE THIS PLACEHOLDER WITH YOUR REAL WHATSAPP NUMBER (include country code without '+', e.g. '919876543210')
  whatsappNumber: "919876543210", // Placeholder: Replace with actual 10-12 digit WhatsApp number
  contactEmail: "contact@loveshoot.example", // Placeholder
  
  // Location of service
  serviceRegion: "Bangalore & Across South India (Travel on request)",
  
  // Instagram Highlights
  highlights: [
    { title: "Car Delivery", desc: "Showroom rollouts, key handovers, luxury details" },
    { title: "Marathon", desc: "Live pace coverage, participant energy, finish-line emotion" },
    { title: "Launching", desc: "Store openings, brand launches & college festivals" },
  ]
};

// 3 Core Services
export const SERVICES = [
  {
    id: "cars",
    title: "Car Delivery Shoots",
    tagline: "Turn new-car moments into cinematic lifetime reels.",
    description: "Fast-paced, high-definition reels capturing the vehicle unveiling, key handover, exhaust tone, and first roll-off from the showroom floor.",
    deliverables: ["1 High-energy Reel (9:16)", "Color-graded cinematic cuts", "Audio mix with ambient engine sounds", "24–48h delivery"],
    idealFor: "New car owners, premium dealerships, supercar clubs"
  },
  {
    id: "events",
    title: "Event Coverage",
    tagline: "Marathons, college festivals & dynamic on-ground energy.",
    description: "Mobile handheld tracking that moves right inside the action — from morning marathon starting lines to high-octane campus cultural fests.",
    deliverables: ["2 Event Highlights (9:16)", "Same-day teaser clip", "Full crowd & stage montage", "Vertical + horizontal cuts on request"],
    idealFor: "Marathon organizers, college cultural fests, sports meets"
  },
  {
    id: "business",
    title: "Business & Brand Reels",
    tagline: "High-retention social content that converts visitors into customers.",
    description: "Aesthetic showcase of retail outlets, cafes, product unboxings, brand launches, and founder stories optimized for Instagram reach.",
    deliverables: ["1–3 Brand Reels (9:16)", "Trending audio curation", "Hook-focused editing", "Captions & cover frames included"],
    idealFor: "Cafes & restaurants, boutiques, startup launch events"
  }
];

/**
 * REELS PORTFOLIO BY CATEGORY
 * Note: Instagram direct embed URLs or preview links.
 * If you have real Instagram reel links, replace 'https://www.instagram.com/reel/YOUR_REEL_ID/' below.
 */
export const REEL_CATEGORIES = [
  {
    id: "cars",
    label: "Car Delivery",
    count: 3,
    description: "Handover ceremonies, detailing rollouts & delivery excitement.",
    reels: [
      {
        id: "reel-car-1",
        title: "BMW M340i Delivery Ceremony",
        category: "cars",
        duration: "0:38",
        views: "42.8K",
        date: "Nov 2026",
        client: "Private Owner • Navnit Motors",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC5bX_placeholder1/",
        thumbnail: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=720&q=80",
        caption: "Key handover emotion, carbon details, and first cold start roll-out.",
        sound: "Original Audio — Cinematic Bass Drop"
      },
      {
        id: "reel-car-2",
        title: "Porsche Macan GTS Handover",
        category: "cars",
        duration: "0:45",
        views: "68.2K",
        date: "Oct 2026",
        client: "Porsche Centre Bengaluru",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC2aK_placeholder2/",
        thumbnail: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=720&q=80",
        caption: "Sunset showroom delivery with personalized ribbon reveal.",
        sound: "Deep House Slowdown"
      },
      {
        id: "reel-car-3",
        title: "Mahindra Thar Roxx Rollout",
        category: "cars",
        duration: "0:32",
        views: "94.5K",
        date: "Sep 2026",
        client: "Anant Motors",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC1cM_placeholder3/",
        thumbnail: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=720&q=80",
        caption: "Rugged delivery vibes, family celebration and tire smoke.",
        sound: "Trending Punjabi Bass"
      }
    ]
  },
  {
    id: "events",
    label: "Events & Fests",
    count: 3,
    description: "Marathons, stage performances, and packed campus crowds.",
    reels: [
      {
        id: "reel-event-1",
        title: "Bengaluru Midnight 10K Marathon",
        category: "events",
        duration: "0:52",
        views: "118K",
        date: "Nov 2026",
        client: "Runners United Collective",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC8mR_placeholder4/",
        thumbnail: "https://images.unsplash.com/photo-1452626038306-9aae5e071dd3?auto=format&fit=crop&w=720&q=80",
        caption: "4:00 AM warmups to the victorious 10K sprint finish lines.",
        sound: "Adrenaline Running Beat"
      },
      {
        id: "reel-event-2",
        title: "Chrysalis '26 Annual College Fest",
        category: "events",
        duration: "0:58",
        views: "76.4K",
        date: "Oct 2026",
        client: "PES University Student Council",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC6fP_placeholder5/",
        thumbnail: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=720&q=80",
        caption: "Battle of the bands, pro-nite moshpits, and drone-assisted sweeps.",
        sound: "Electronic Festival Anthem"
      },
      {
        id: "reel-event-3",
        title: "Sunset Music & Flea Carnival",
        category: "events",
        duration: "0:40",
        views: "53.1K",
        date: "Oct 2026",
        client: "The Courtyard Bengaluru",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC4sQ_placeholder6/",
        thumbnail: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=720&q=80",
        caption: "Acoustic stages, indie artisans and golden hour crowd vibes.",
        sound: "Indie Chill Acoustic"
      }
    ]
  },
  {
    id: "business",
    label: "Business & Launches",
    count: 3,
    description: "Store launches, restaurant walk-throughs & product drops.",
    reels: [
      {
        id: "reel-biz-1",
        title: "Artisanal Roastery Store Opening",
        category: "business",
        duration: "0:35",
        views: "39.6K",
        date: "Nov 2026",
        client: "Caffeine Crafters Indiranagar",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC7rC_placeholder7/",
        thumbnail: "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=720&q=80",
        caption: "Espresso extraction macro shots, interior walkthrough and launch crowd.",
        sound: "Warm Lo-Fi Vinyl Tap"
      },
      {
        id: "reel-biz-2",
        title: "Handcrafted Sneaker Studio Launch",
        category: "business",
        duration: "0:42",
        views: "82.9K",
        date: "Oct 2026",
        client: "KicksCraft Flagship",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC3kS_placeholder8/",
        thumbnail: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=720&q=80",
        caption: "Leather craftsmanship textures, VIP guests and neon store atmosphere.",
        sound: "Modern Trap Hit"
      },
      {
        id: "reel-biz-3",
        title: "Fintech App v3.0 Creator Drop",
        category: "business",
        duration: "0:29",
        views: "61.3K",
        date: "Sep 2026",
        client: "StackPay India",
        // EDITABLE PLACEHOLDER: Replace with actual Instagram reel URL
        instagramUrl: "https://www.instagram.com/reel/DC0tB_placeholder9/",
        thumbnail: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=720&q=80",
        caption: "Dynamic UI showcase filmed with physical device interaction.",
        sound: "Minimal Tech Pulse"
      }
    ]
  }
];

// Pricing Packages (Editable in config)
export const PACKAGES = [
  {
    id: "basic",
    name: "Essential Shoot",
    tagline: "For quick delivery moments & single-spot coverage",
    price: "₹6,500",
    priceSubtext: "per shoot",
    isPopular: false,
    duration: "Up to 1.5 Hours",
    turnaround: "24–36 Hours",
    features: [
      "1 Edited Cinematic Reel (9:16 vertical)",
      "Shot on iPhone 15 Pro (4K 60fps ProRes)",
      "Basic color grading & audio sync",
      "1 Round of minor revisions",
      "Raw b-roll clips delivered via Drive link",
      "Ideal for: Car deliveries or single-product promo"
    ]
  },
  {
    id: "standard",
    name: "Standard Experience",
    tagline: "Most popular for car rollouts, brand launches & half-day fests",
    price: "₹12,000",
    priceSubtext: "per event / day",
    isPopular: true,
    badge: "Most Booked",
    duration: "Up to 3.5 Hours",
    turnaround: "Within 24 Hours",
    features: [
      "2 High-Impact Cinematic Reels (9:16 vertical)",
      "1 Fast teaser clip delivered within 6 hours",
      "Shot on iPhone 15 Pro + Gimbal stabilization",
      "Custom audio track curation & hook-tested editing",
      "2 Rounds of client revisions",
      "Cover thumbnail photo included",
      "Ideal for: Luxury car handovers & launch events"
    ]
  },
  {
    id: "premium",
    name: "Full Event & Brand Retainer",
    tagline: "Comprehensive coverage for marathons, college fests & ongoing brands",
    price: "₹22,000",
    priceSubtext: "per festival or multi-reel sprint",
    isPopular: false,
    duration: "Full Day (Up to 7 Hours)",
    turnaround: "48 Hours (Live stories same day)",
    features: [
      "4–5 Distinct Reels (Hype cut, story cut, crowd recap)",
      "Live story snippets uploaded during event",
      "Wireless mic audio recording for interviews/reactions",
      "Dual-angle iPhone setup for key highlight moments",
      "Priority 24h turnaround option",
      "Complete raw footage archive in 4K ProRes",
      "Ideal for: Full-day marathons, 2-day fests, multi-brand drops"
    ]
  }
];

// 5 Short, direct FAQs
export const FAQS = [
  {
    question: "Why shot on iPhone instead of bulky camera rigs?",
    answer: "Mobility and authentic speed. iPhone 15 Pro shooting 4K ProRes allows me to move between crowd moshpits, inside tight car cockpits, and pace alongside marathon runners without obtrusive gear. It produces the exact native visual language that Instagram's algorithm favors."
  },
  {
    question: "How fast do I get the finished reels?",
    answer: "Standard turnaround is 24 to 48 hours. For time-sensitive car deliveries and launches, a quick 15-second same-day teaser is delivered within 6 hours so you can post while the excitement is live."
  },
  {
    question: "How does the booking and payment process work?",
    answer: "Fill the booking form here or send a message on WhatsApp. We lock the date with a 30% advance deposit. The balance 70% is cleared upon final reel preview approval before watermark removal."
  },
  {
    question: "Do you travel outside Bangalore?",
    answer: "Yes, I regularly cover car delivery ceremonies and college festivals across Mysore, Chennai, Hyderabad, and Kochi. Travel and accommodation are billed at actuals."
  },
  {
    question: "Can I provide my own audio track or brand guidelines?",
    answer: "Absolutely. You can share preferred audio links, brand fonts, or color palettes. If you're unsure, I curate trending, royalty-cleared audio tested for high retention."
  }
];

// Pre-seeded Realistic Dummy Enquiries for Owner Dashboard (Demo Only)
export const INITIAL_DEMO_ENQUIRIES = [
  {
    id: "enq-101",
    name: "Vikramaditya Roy",
    phone: "9845012345",
    service: "Car Delivery Shoots",
    date: "2026-12-02",
    location: "Kalyani Motors, Whitefield",
    budget: "₹10,000 – ₹15,000",
    notes: "Taking delivery of Defender 110. Want slow-mo unveil & exhaust note reel with family.",
    status: "New",
    createdAt: "2026-11-26T10:15:00Z"
  },
  {
    id: "enq-102",
    name: "Sneha Krishnamurthy",
    phone: "9980123456",
    service: "Event Coverage",
    date: "2026-12-14",
    location: "Cubbon Park / Kanteerava Stadium",
    budget: "₹20,000+",
    notes: "South India Winter Half Marathon 2026. Need 3 reels: start line, elite runners, medal ceremony.",
    status: "Contacted",
    createdAt: "2026-11-25T14:30:00Z"
  },
  {
    id: "enq-103",
    name: "Aditi Rao",
    phone: "9886234567",
    service: "Business & Brand Reels",
    date: "2026-12-05",
    location: "12th Main Indiranagar",
    budget: "₹10,000 – ₹15,000",
    notes: "Opening an artisanal sourdough bakery & cafe. Need founder story + aesthetic interior reel.",
    status: "Booked",
    createdAt: "2026-11-24T18:45:00Z"
  },
  {
    id: "enq-104",
    name: "Rohan Nair",
    phone: "9740345678",
    service: "Car Delivery Shoots",
    date: "2026-11-29",
    location: "Navnit Motors, Hosur Road",
    budget: "₹5,000 – ₹10,000",
    notes: "Delivery of BMW M340i. Key handover + roll off into the sunset.",
    status: "New",
    createdAt: "2026-11-26T08:20:00Z"
  },
  {
    id: "enq-105",
    name: "Karan Patel",
    phone: "9632456789",
    service: "Event Coverage",
    date: "2026-12-20",
    location: "RV College of Engineering",
    budget: "₹20,000+",
    notes: "8th Mile Inter-College Fest Pro-Nite. Need crowd energy, EDM DJ recap and aftermovie reel.",
    status: "Contacted",
    createdAt: "2026-11-23T11:10:00Z"
  },
  {
    id: "enq-106",
    name: "Meera Sen",
    phone: "9535567890",
    service: "Business & Brand Reels",
    date: "2026-11-28",
    location: "Koramangala 4th Block",
    budget: "₹5,000 – ₹10,000",
    notes: "Pop-up studio launch for sustainable clothing label. Quick 30-sec reel.",
    status: "Lost",
    createdAt: "2026-11-22T16:00:00Z"
  },
  {
    id: "enq-107",
    name: "Harish Gowda",
    phone: "9448678901",
    service: "Car Delivery Shoots",
    date: "2026-12-08",
    location: "PPS Motors, Mysore Road",
    budget: "₹5,000 – ₹10,000",
    notes: "Skoda Octavia RS handover. Need dramatic cinematic lighting.",
    status: "Booked",
    createdAt: "2026-11-21T09:40:00Z"
  }
];
