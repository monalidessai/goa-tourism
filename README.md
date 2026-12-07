# Goa Tourism PWA — Smart Travel, Places, Events & Dining Platform

A full-stack, mobile-first Progressive Web App (PWA) inspired by **[goa.app](https://goa.app)**, engineered for smart tourism, destination discovery, live events & parties, verified reviews, and dining across Goa. Built with **Next.js 14 (App Router)**, **TypeScript**, **Tailwind CSS**, **Supabase Auth & PostgreSQL**, **Qdrant Vector Database**, and a **FastAPI** AI recommendation microservice.

---

## 🌴 Key Features

### 🎉 1. Events & Parties in Goa (`/events`)
Faithfully implemented following the official **goa.app** events architecture:
- **Header & Filter Suite**:
  - Live search by event name, artist, venue, or keywords.
  - City/Region dropdown filter (*North Goa*, *South Goa*, *Panaji*, *Vagator*, *Anjuna*, *Ashwem*, *Arpora*, *Palolem*, *Morjim*).
  - Event category filter (*Music Festivals*, *Party & Nightlife*, *Beach Parties*, *Food & Wine*, *Culture & Arts*, *Traditional Carnivals*, *Wellness & Yoga*).
  - Date quick-filter buttons: **`ALL TYPES`**, **`Today`**, **`Tomorrow`**, **`Weekend`**.
- **Horizontal Category Icon Strip**:
  - Quick-switch icon buttons for instant one-click category filtering.
- **Curated Sections**:
  - 🔥 **POPULAR EVENTS IN GOA**: Top-booked and trending experiences (Sunburn Festival, HillTop Trance, Goa Sunsplash, King Momo Carnival).
  - 🌙 **BEST PARTY EVENTS IN GOA**: Nightclubs, full moon beach raves, and clifftop sessions.
  - 📅 **UPCOMING EVENTS IN GOA**: Comprehensive calendar with date boxes (`Month` + `Day`), pricing badges (`₹... Onwards` or `Free Entry`), and venue details.

---

### 🎟️ 2. Event Detail Pages (`/events/[slug]`)
Mirroring the design and layout of `goa.app` with complete visitor and ticketing workflows:
- **Hero Banner & Thumbnail Strip**: Full-width rounded preview container, category badge, and interactive thumbnail gallery.
- **Event Information**:
  - Exact date, timing, venue address, and Google Maps one-click navigation (`Get Venue Directions`).
  - Detailed story, performing artist lineup cards, key highlights, and entry guidelines.
  - Verified organizer certification badge.
- **Sticky Ticket Booking Widget**:
  - Multi-tier ticket selection (e.g. *General Admission*, *Season Pass*, *VIP Clifftop Deck*, *Couple Pass*).
  - Quantity counter with instant total price calculation.
  - **"Book Tickets Now" / "Register for Free Spot"**: Generates a verified digital event pass modal with unique pass ID (`GOA-EV-XXXXXX`), simulated QR code, and ticket credentials.
- **Verified Reviews & Interactive Rating Pie Chart**:
  - **SVG Rating Pie Chart**: Visual breakdown rendering percentage and color-coded segments (5★ Emerald, 4★ Sky Blue, 3★ Amber, 2★ Orange, 1★ Rose Red).
  - **Interactive Review Submission**: Traveler name, star selector (1–5), and comment with instant UI update.
  - List of attendee reviews with verified traveler badges.
- **"You May Also Like" Carousel**: Recommends similar events in the same region or category.

---

### 📍 3. Places & Attractions Discovery (`/places`)
- **46 Verified Destinations**: All major destinations across North Goa, South Goa, and Panaji mapped directly with official data and signed Google Cloud Storage galleries from `goa.app`.
- **Category Banners & Quick Filters**:
  - 🏖️ **Beaches** (Anjuna, Calangute, Baga, Vagator, Palolem, Morjim, Butterfly Beach, etc.)
  - 🏰 **Forts & Heritage** (Fort Aguada & Lighthouse, Chapora Fort, Cabo de Rama, Reis Magos, Terekhol)
  - 🌊 **Waterfalls & Nature** (Dudhsagar Falls, Tambdi Surla, Hivre Falls, Charavane, Netravali, Bamanbudo, Mainapi, Kesarval Spring)
  - ⛪ **Churches & Cathedrals** (Basilica of Bom Jesus, Se Cathedral, Church of Our Lady of the Immaculate Conception)
  - 🛕 **Temples & Spiritual** (Shanta Durga, Mangueshi Temple, Tambdi Surla Mahadev)
  - 🌿 **Wildlife & Spices** (Bhagwan Mahavir Wildlife Sanctuary, Sahakari Spice Farm)
  - 🛍️ **Quarters & Markets** (Fontainhas Latin Quarter, Anjuna Flea Market, Mapusa Market)
  - 🌅 **Viewpoints & Islands** (Divar Island, Chorao Island, Dona Paula Viewpoint)
- **Place Detail Page (`/places/[slug]`)**:
  - Two-column layout with 4-photo thumbnail gallery, Drishti Marine beach safety flags, history, ASI timings & entry fees, directions, and **Popular Experiences** (Flyboarding, VsnapU Photography Packages, Scuba Diving).
  - Verified reviews with interactive **Rating Pie Chart**.

---

### 🍽️ 4. Food & Restaurant Discovery (`/restaurants` & `/restaurants/[id]`)
- **Dining Filter Pills**: Quick filter by *All Types*, *Casual Dining*, *Family Style*, *Pure Vegetarian*, *Beach Shacks*, *Multi Cuisine*, and *Boutique Cafes*.
- **Featured Dining Offers Carousel**: Horizontal scroll showcasing exclusive partner promotions (*Flat 10% Off*, *Flat 15% Off*, *Flat 20% Off*) with brand tags.
- **Admin-Approved Partner Sync**: Only restaurants submitted by partners and approved by the Platform Admin reflect live with their exact **Name, Location, Place Photos, Printed Menu Cards, Per-Dish Photos, and Floor/Table Layout**.
- **Live Crowd Badges on Directory Cards**: Every restaurant card displays a live pulsing crowd status pill (*Quiet / Moderate / Busy / Peak*, occupancy %, and estimated wait time).
- **Restaurant Detail Pages (`/restaurants/[id]`)**:
  - Full-width hero banner with gallery and **Printed Menu Card** viewer.
  - **Interactive Offers Section**: Peach cards with orange accent borders, coupon copy, and unlock mechanisms.
  - **Live Crowd Detection & Occupancy Radar**: Dynamically synced with live table statuses and guest bookings — shows real-time occupancy %, active guest headcount, estimated wait time, ambient sound (`dB`), zone-wise AC/Non-AC density bars, and an hourly *Popular Times* bar chart.
  - **Dynamic Non-SVG Floor, Section, Table & AC / Non-AC Layout**:
    - **Search & Multi-Filter Bar**: Live search by table label (`A1`, `B2`), section (`VIP Lounge`, `Heritage Porch`, `Beachfront Deck`), floor, or seat count, plus simultaneous filters for **Status** (`All`, `Open Only`, `Walk-In`, `Booked`), **Min Seats** (`Any`, `2+`, `4+`, `6+`), **Floor**, and **AC / Non-AC**.
  - **Outlook Calendar–Style Table Booking Modal** (triggered on clicking any green **Open** table):
    - **Step 1 — Outlook Calendar Day & Time Scheduler**: Left mini-month calendar, `Today` / `< Prev / Next >` week navigation, duration selector (`1 hr`, `1.5 hrs`, `2 hrs`), and a 7-day hourly scheduling grid (`11:00 AM – 10:00 PM`) with Free/Busy indicators and an Outlook-blue event block.
    - **Step 2 — Booking Requirements & Venue Add-Ons**: Guest name, phone/WhatsApp, party size stepper, occasion pills, special seating/accessibility requirements, dietary/allergy notes, **Luggage Cloakroom Locker**, **Vehicle Parking Bay** (`2-Wheeler`, `4-Wheeler`, `Bus / Tempo`), and **Eco Trash-to-Pass** discount toggle.
    - **Step 3 — Menu Pre-Order & Printed Menu Cards**: Search & Veg-only filter across dishes with photos, INR prices, `+ / -` quantity selector, side-by-side printed menu card viewer, live bill estimator, and instant Offline Pass (`GOA-XXXXXX`) generation.
  - **AI Scam & OCR Bill Scanner + Trust Suite**: Row-grouped `DOMParser` receipt parser that audits uploaded neutral thermal POS bills (e.g., `frontend/public/samples/bill-4418.svg` fair vs `bill-4499.svg` overcharged) against official menu rates, 5% legal restaurant GST, and CCPA forced service charge rules, with 1-click overcharge reporting alongside **NLP Merchant Trust Score** and **Multilingual Goan Dish Storyteller**.
  - **Embedded Google Maps** & Verified reviews with interactive **Rating Pie Chart**.

---

### 🧑‍🍳 5. Restaurant Admin Console (`/partner`)
Dedicated **Restaurant & Beach Shack Owner** dashboard with a **Platform-Admin-style Left Sidebar**:
- **Sidebar Navigation**:
  - `Overview (All)`
  - `Guest Table Bookings` (with live orange active bookings badge)
  - `Live Walk-In Table Sync` (with integrated compact Live Crowd Radar)
  - `Docs & Profile (Template 1)`
  - `Floor Plan & Menu (Template 2)`
  - **Sign Out** (sidebar footer & mobile nav strip — clears Supabase & local partner session and redirects to `/partner/login`)
- **Blank Color-Coded Excel (`.xlsx`) Templates & Automated Validation (`xlsx-js-style`)**:
  - **Template 1 (4-Section Partner Verification Workbook)**: Downloads with a completely blank Column C ready for partner input while preserving validation rules in Column D across Section 1 (Owner Credentials), Section 2 (6 Required Verification Documents — FSSAI Form C, PAN Card, GSTIN Form REG-06, Goa Tourism Shack/Panchayat NOC, Goa Excise Bar License, HDFC Cancelled Cheque + UPI QR), Section 3 (Place Details, Vehicle Parking by 2W/4W/Bus Wheelers, Luggage Cloakroom Lockers, Place Images & Printed Menu Card Images), and Section 4 (Location, Beach Plot & GPS Pin).
  - **Template 2 (2 Separate Sheet Tabs)**: Downloads with two dedicated blank tabs — **`Section 1 - Floor Plan`** (`floor`, `section_or_zone`, `table_no`, `seating_capacity`, `ac_or_non_ac`, `description`) and **`Section 2 - Menu`** (`category`, `dish_name`, `price_inr`, `veg_or_non_veg`, `description`, `dish_image_url`), automatically skipping untouched blank rows on upload.
  - Automated validation with downloadable **`[ERROR REMARKS]`** color-annotated `.xlsx` reports.
- **Live Incoming Guest Table Bookings**:
  - Real-time feed of tourist reservations booked through the Outlook Calendar flow, displaying guest contact, pass ID, Outlook schedule, table/floor/AC zone, occasion, special requirements, cloakroom/parking add-ons, and pre-ordered dishes.
  - 1-click **✓ Check-In Guest**, **✓ Complete & Free Table**, and **✕ Cancel** actions that automatically sync table availability back to the floor plan.
- **Live Walk-In Table Sync Console**: Click any table card to cycle `Available ↔ Walk-In Occupied ↔ Reserved` in real time.

---

### 🛡️ 6. Platform Admin — Restaurants / Dining Approval (`/admin/restaurants`)
- Dedicated **Restaurants / Dining Approval** bar in the Platform Admin sidebar with a live pending count badge.
- Full inspection view of every partner submission: Owner Credentials, all 6 Verification Document Scans (with zoom lightbox), Place Images, Printed Menu Card Images, Per-Dish Menu Images, Parking & Cloakroom capacities, and Dynamic Non-SVG Floor/Section/AC Tables.
- 1-click **Approve & Publish Live** or **Reject** — approved restaurants reflect immediately on `/dashboard`, `/restaurants`, and `/restaurants/[id]`.

---

### 👤 7. Traveler Dashboard (`/dashboard`)
- **Personalized Header**: Greets travelers by name with clean modern typography.
- **Top Categories Navigation**: Instant shortcuts to *Places*, *Events*, *Restaurants*, *Activities*, *Rentals*, and *Taxi*.
- **Live Coastal Conditions**: Real-time temperature, sunset time, high/low tides, and Drishti Marine lifeguard flags (*Green Flag / Safe*).
- **Active Trip Itineraries**: Curated morning, afternoon, and sunset schedules.
- **AI Smart Concierge**: Context-aware recommendations for local attractions, hidden waterfalls, nightlife, and coastal dining.

---

### 🔐 8. Authentication & Roles
- **Dual-Mode Google Sign-In**:
  - **Production Mode**: Full Google Cloud OAuth integration.
  - **Instant Local/Demo Mode**: Built-in Google Account Selector (*Monali Dessai* / custom) providing immediate zero-config login with valid Supabase Auth sessions.
- **Role-Based Access Control (RBAC)**:
  - `user`: Tourist traveler dashboard, bookings, favorites, reviews.
  - `place_incharge`: Verified place manager and venue editor.
  - `platform_admin`: Central platform management portal (`/admin`).

---

## 💻 Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide React, Sonner, `xlsx-js-style` |
| **State & Cache** | TanStack React Query, Zustand, LocalStorage persistence |
| **Database & Auth** | Supabase (PostgreSQL 15, GoTrue Auth, Row-Level Security, Storage API) |
| **Vector DB & AI** | Qdrant Vector Database, FastAPI (Python 3.12 microservice) |
| **Containerization** | Docker, Docker Compose |

---

## 🚀 Running the Project

### Prerequisites
* **[Docker Desktop](https://www.docker.com/products/docker-desktop/)** installed and running.
* **[Node.js](https://nodejs.org/)** (v18 or v20+) installed.

---

### Option A: Run All Services via Docker (Recommended)

Start the entire stack (Frontend, AI Service, Supabase PostgreSQL, Studio, and Qdrant) with one command:

1. Open your terminal in VS Code (<kbd>Ctrl</kbd> + <kbd>`</kbd>).
2. Start the containers:
   ```powershell
   docker compose up -d
   ```
3. Open your browser:
   * **Goa Tourism PWA (Frontend)**: [http://localhost:3000](http://localhost:3000)
   * **Restaurant Admin Console**: [http://localhost:3000/partner](http://localhost:3000/partner)
   * **Platform Admin — Restaurants Approval**: [http://localhost:3000/admin/restaurants](http://localhost:3000/admin/restaurants)
   * **Events Directory**: [http://localhost:3000/events](http://localhost:3000/events)
   * **Places Directory**: [http://localhost:3000/places](http://localhost:3000/places)
   * **Restaurants Directory**: [http://localhost:3000/restaurants](http://localhost:3000/restaurants)
   * **Supabase Studio GUI**: [http://localhost:54323](http://localhost:54323)
   * **AI Microservice Swagger Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)
   * **Qdrant Dashboard**: [http://localhost:6333/dashboard](http://localhost:6333/dashboard)

4. To rebuild and redeploy only `goa-frontend` after editing code in VS Code (keeping the same running backend containers):
   ```powershell
   docker compose build frontend
   docker stop goa-frontend; docker rm goa-frontend
   docker run -d --name goa-frontend --restart unless-stopped -p 3000:3000 --network goatourismpwa_goa-network --add-host host.docker.internal:host-gateway -e NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54321 -e SUPABASE_INTERNAL_URL=http://host.docker.internal:54321 -e NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0 -e SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImV4cCI6MTk4MzgxMjk5Nn0.EGIM96RAZx35lJzdJsyH-qQwv8Hdp7fsn3W0YpN81IU -e AI_SERVICE_URL=http://ai-service:8000 -e QDRANT_URL=http://qdrant:6333 -e NEXT_PUBLIC_APP_URL=http://localhost:3000 smart-tourism-system-main-frontend:latest
   ```

5. To stop all containers:
   ```powershell
   docker compose down
   ```

---

### Option B: Local VS Code Development with Instant Hot-Reload

When editing React/Next.js components and you want instant Fast Refresh against the same running Docker backend containers (`goa-ai-service`, `goa-qdrant`, `supabase_*`):

1. Keep database & AI services running in Docker, and stop only `goa-frontend` to free port `3000`:
   ```powershell
   docker stop goa-frontend
   ```
2. Start the Next.js dev server from `frontend/`:
   ```powershell
   cd frontend
   npm run dev
   ```
3. Visit [http://localhost:3000](http://localhost:3000). Every change you save in VS Code updates immediately. (When finished, press `Ctrl+C` and run `docker start goa-frontend` to switch back to the container.)

---

## 🗺️ Key Routes & URLs

| Route | URL | Description |
|---|---|---|
| **Home Page** | `http://localhost:3000` | Landing page & hero destination search |
| **Events Directory** | `http://localhost:3000/events` | Goa.app style events suite with filters & calendar |
| **Sunburn Festival** | `http://localhost:3000/events/sunburn-goa-music-festival` | EDM festival with ticket tiers & reviews pie chart |
| **HillTop Sunday Party** | `http://localhost:3000/events/hilltop-sunday-sunset-party` | Weekly psychedelic trance gathering |
| **Goa Carnival** | `http://localhost:3000/events/goa-carnival-grand-parade` | Historic 500-year King Momo carnival parade |
| **Curlies Full Moon Party** | `http://localhost:3000/events/curlies-full-moon-beach-party` | South Anjuna beachfront party tonight |
| **Places Directory** | `http://localhost:3000/places` | 46 places with category banners & filters |
| **Fort Aguada & Lighthouse** | `http://localhost:3000/places/fort-aguada` | Historic 1612 fort with 6 official photos & ASI data |
| **Anjuna Beach** | `http://localhost:3000/places/anjuna-beach` | Beach safety advisory, gallery & popular experiences |
| **Restaurants Directory** | `http://localhost:3000/restaurants` | Dining directory with category pills, promo codes & Outlook table booking |
| **Restaurant Admin Console** | `http://localhost:3000/partner` | Restaurant sidebar dashboard, `.xlsx` templates, live bookings & table sync |
| **Admin Restaurants Approval** | `http://localhost:3000/admin/restaurants` | Platform Admin verification of partner docs, photos, menus & floor plans |
| **Traveler Dashboard** | `http://localhost:3000/dashboard` | Coastal conditions, itinerary planner, approved dining & AI concierge |

---

## 🔑 Demo & Test Credentials

| Role | Email | Password / Access |
|---|---|---|
| **Tourist (Google Demo)** | `monalidesai@gmail.com` | Click **"Continue with Google"** → Select *Monali Dessai* |
| **Platform Admin** | `admin@goa.app` | `Password123!` |
| **Place Incharge** | `partner@goa.app` | `Password123!` |
