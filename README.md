# Loveshoot — Cinematic Reel Creator Website & Owner Dashboard

> **Shoot • Edit • Deliver (Shot on iPhone 15 Pro)**  
> Mobile-first, high-retention reel creation for car deliveries, marathons, college festivals, and brand launches.

A clean, minimal, non-AI aesthetic website and client-side owner dashboard engineered with **React + Vite + Tailwind CSS**.

---

## 🚀 Quick Start (Run with One Command)

```bash
# 1. Navigate to the project directory
cd loveshoot

# 2. Start the local development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser:
- **Landing Page:** `http://localhost:3000/`
- **Owner Dashboard (Demo):** `http://localhost:3000/dashboard` (or click "Owner View (Demo)" in the header)

To build for production:
```bash
npm run build
npm run preview
```

---

## ⚙️ Content & Configuration Guide (`src/data.js`)

**Everything content-related lives in ONE single configuration file: [`src/data.js`](./src/data.js).**  
You never need to touch React components or CSS to update your business details, portfolio, or pricing.

### 1. Update WhatsApp Number
In [`src/data.js`](./src/data.js), find `LOVESHOOT_CONFIG`:
```javascript
export const LOVESHOOT_CONFIG = {
  // ...
  // Replace with your actual 10-12 digit phone number without '+' (e.g., '919876543210')
  whatsappNumber: "919876543210",
  // ...
};
```
*When clients submit a booking enquiry, the website generates a formatted message and automatically initiates a WhatsApp chat with this number.*

### 2. Update Instagram Profile URL
```javascript
export const LOVESHOOT_CONFIG = {
  // ...
  handle: "@loveee.shoot",
  instagramUrl: "https://www.instagram.com/loveee.shoot",
  // ...
};
```

### 3. Update Portfolio Reels by Category
Inside `REEL_CATEGORIES` in [`src/data.js`](./src/data.js), there are 3 categories:
- `cars` (Car Delivery)
- `events` (Events & Fests)
- `business` (Business & Launches)

Each category contains reel items where you can replace the placeholder URLs and thumbnails:
```javascript
{
  id: "reel-car-1",
  title: "BMW M340i Delivery Ceremony",
  category: "cars",
  duration: "0:38",
  views: "42.8K",
  date: "Nov 2026",
  client: "Private Owner • Navnit Motors",
  // REPLACE WITH YOUR ACTUAL INSTAGRAM REEL URL:
  instagramUrl: "https://www.instagram.com/reel/DC5bX_placeholder1/",
  thumbnail: "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=720&q=80",
  caption: "Key handover emotion, carbon details, and first cold start roll-out.",
  sound: "Original Audio — Cinematic Bass Drop"
}
```

### 4. Customize Pricing & Packages
Inside `PACKAGES` in [`src/data.js`](./src/data.js), edit prices, turnaround times, and deliverables:
```javascript
export const PACKAGES = [
  {
    id: "basic",
    name: "Essential Shoot",
    tagline: "For quick delivery moments & single-spot coverage",
    price: "₹6,500",
    turnaround: "24–36 Hours",
    features: [ ... ]
  },
  // ...
];
```

---

## 🎨 Design Specification Adherence

- **Neutral Palette:** Off-white canvas (`#FAFAF8`), near-black typography (`#111111`), light grey structural borders (`#E5E5E5`).
- **Muted Amber Accent:** Subtle amber (`#D97706`) reserved only for badges and primary action accents.
- **Typography:** `Inter` system font hierarchy with generous whitespace and 8px border-radiuses.
- **Zero AI-Gimmicks:** Strictly no gradients, no glassmorphism, no neon glows, and no emoji-heavy interfaces.
- **Responsive:** Mobile-first layout (tested from 360px up to 1440px desktop displays).

---

## 📊 Owner Dashboard Features (`/dashboard`)

The dashboard is accessible via `/dashboard` and labeled with a visible **"Owner View (Demo)"** banner:
1. **Live Metrics:** Real-time summary cards for Total Enquiries, New, Contacted, and Booked leads.
2. **Category & Status Filters:** Filter enquiries by vertical (Cars, Events, Business) and status (New, Contacted, Booked, Lost), with full-text search.
3. **Interactive Status Dropdown:** Changes are saved directly to `localStorage` and persist across browser reloads.
4. **WhatsApp Client Reply Button:** One click opens a pre-filled, polite message addressing the client by name and shoot date.
5. **Reels Preview Section:** View portfolio reels across categories directly from `data.js`.
6. **Reset Demo Data:** Safely reset to sample leads with confirmation prompt (protecting against accidental data loss).

---

## 🚢 Deployment (Vercel & Netlify Ready)

The repository includes pre-configured SPA routing files:
- **Vercel:** [`vercel.json`](./vercel.json) routes all incoming requests to `/index.html`.
- **Netlify:** [`public/_redirects`](./public/_redirects) maps `/* /index.html 200`.

### Deploy to Vercel:
```bash
npx vercel
```

### Deploy to Netlify:
```bash
npx netlify deploy --prod --dir=dist
```

---

## 🔒 Demo Architecture vs. Production CRM

> **Note on Architecture:**  
> This project is designed as a fast, dependency-free client-side prototype. Leads are stored in `localStorage` in the browser session.
> 
> For a multi-user, multi-device production CRM:
> 1. Add authentication (e.g. Supabase Auth / Clerk / Firebase Auth).
> 2. Replace `localStorage` calls in `src/utils/storage.js` with API endpoints connected to PostgreSQL / Supabase / Firestore.
> 3. Add server-side WhatsApp Webhook / Twilio integration for automated lead notification.
