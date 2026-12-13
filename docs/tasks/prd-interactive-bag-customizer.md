# PRD: De Ajeng Sewing Craft — Interactive Bag Customizer & Cash Register Web App

## 1. Introduction / Overview

**De Ajeng Sewing Craft** (`@deajengsewingcraft`, Palembang) is an artisan handmade bag brand specializing in modern heritage (*etnik-elegan*) bags crafted from South Sumatra textiles (*Jumputan Prada, Songket Palembang, Blongket, Tenun, Beludru Sutra*) and genuine leather. Currently, custom orders are handled manually through Instagram DMs and link-in-bio chats, which leads to repetitive back-and-forth questions about available bags, add-on options, personal name embroidery (*Sulam Nama*), and pricing.

This PRD defines an **interactive, Bahasa Indonesia web application** inspired by the tactile storefront experience of *Petal Post*, adapted to De Ajeng's luxury heritage atelier identity. Customers select from preset heritage bags (with fixed fabrics), customize them with visual add-ons (beaded floral charms, tassels, pearl/leather straps) and live-previewed **personal name embroidery**, watch an interactive **Cash Register** calculate the itemized total in real time (IDR), download a branded **"My Custom Bag" summary image card**, and submit a minimal checkout form that **logs the order to Google Sheets** and redirects to **De Ajeng's WhatsApp** with a pre-filled itemized receipt.

---

## 2. Goals

- **Streamline custom bag ordering:** Reduce repetitive pre-order chat questions by letting customers visually configure add-ons, preview personal name embroidery, and see exact estimated pricing before messaging WhatsApp.
- **Deliver a tactile, memorable boutique experience:** Translate the playful interactive counter mechanic into a refined Palembang heritage atelier aesthetic suitable for VVIP, party, and gift shoppers.
- **Enable zero-code catalog & order management:** Connect the web app to Google Sheets so Ibu Ajeng and her team can update bag availability, add-ons, and prices themselves, while automatically logging every submitted order.
- **Increase organic sharing & chat clarity:** Allow customers to download a branded "My Custom Bag" PNG card to attach in WhatsApp or share on Instagram Stories.
- **Work seamlessly on mobile:** Optimize for Instagram bio link traffic (`yubi.id/deajengsewingcraft`) and QR code scans at offline bazaars/exhibitions.

---

## 3. User Stories

### US-001: Set up Google Sheets Catalog & Order Log Data Layer
**Description:** As a developer, I need a structured data layer connected to Google Sheets so the app loads live product/pricing data and records every submitted customer order without requiring a complex database.

**Acceptance Criteria:**
- [ ] Define Google Sheets schema with three tabs: `Katalog_Tas` (preset bags), `Katalog_Addon` (add-ons & embroidery fee), and `Pesanan` (order log)
- [ ] Implement `GET /api/catalog` (or equivalent data-fetching endpoint) returning typed JSON for bags, add-ons, embroidery config, and store WhatsApp number
- [ ] Filter out or flag items marked `Habis` (out of stock) in `Katalog_Tas` and `Katalog_Addon`
- [ ] Implement `POST /api/orders` that validates required fields, generates a unique Order ID (`DAJ-YYYYMMDD-XXX`), appends a row to the `Pesanan` tab with status `Menunggu Konfirmasi WA`, and returns `{ orderId, createdAt }`
- [ ] Typecheck/lint passes

### US-002: Build Heritage Atelier Counter Layout (Mobile & Desktop)
**Description:** As a shopper opening the link from Instagram, I want to land on a warm, refined Palembang craft atelier screen so the brand feels trustworthy and easy to use on my phone or laptop.

**Acceptance Criteria:**
- [ ] Page uses De Ajeng's *etnik-elegan* palette (warm ivory/linen background, deep maroon primary, soft gold accents, serif headings, clean sans-serif body)
- [ ] Desktop view displays a balanced atelier counter layout: Cash Register & CTA on the left/side, central Bag Preview stage, and customization shelf/panel on the right
- [ ] Mobile view (`< 768px`) stacks cleanly: sticky/compact Cash Register bar + Bag Preview stage at the top, scrollable customization tabs below
- [ ] Header displays the De Ajeng Sewing Craft brand mark and concise Bahasa Indonesia tagline
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-003: Select a Preset Heritage Bag
**Description:** As a customer, I want to browse and pick from available preset heritage bags so I can start customizing my chosen bag model and fabric.

**Acceptance Criteria:**
- [ ] Displays all active preset bags loaded from `Katalog_Tas` (each showing thumbnail, bag name, fabric label e.g. *Jumputan Prada*, and formatted base price e.g. `Rp 450.000`)
- [ ] Selecting a bag immediately updates the central Bag Preview stage with that bag's high-resolution image
- [ ] Bags marked `Habis` appear visually disabled with a `Habis` badge and cannot be selected
- [ ] First available bag is pre-selected by default so the stage is never empty on load
- [ ] Switching bags preserves compatible selections or cleanly resets incompatible add-ons with a clear visual update
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-004: Customize Bag with Visual Add-Ons
**Description:** As a customer, I want to toggle add-ons (such as beaded floral charms, leather/thread tassels, or pearl handles) and see them appear on my bag preview so I know how the finished piece will look.

**Acceptance Criteria:**
- [ ] Displays available add-ons loaded from `Katalog_Addon` grouped by category (e.g., *Charm & Tassel*, *Handle / Strap*) with thumbnail and price (`+Rp 45.000`)
- [ ] Clicking an add-on toggles it on/off and renders its transparent PNG/SVG overlay in the correct anchor position on the Bag Preview stage
- [ ] Add-ons marked `Habis` are disabled with a `Habis` badge
- [ ] Mutual-exclusion rules are enforced where appropriate (e.g., selecting a new strap replaces the previous strap, while charms can be toggled on/off)
- [ ] Smooth subtle transition (fade/scale) plays when an add-on is added or removed
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-005: Add & Live-Preview Personal Name Embroidery (*Sulam Nama*)
**Description:** As a customer ordering a bespoke bag or gift, I want to type my name or initials and see an embroidered-style preview directly on the bag so I can check spelling and style before ordering.

**Acceptance Criteria:**
- [ ] Includes a "Sulam Nama (Personal)" toggle/section showing the embroidery fee (e.g., `+Rp 35.000`, loaded from catalog)
- [ ] Provides a text input (max 15 characters, e.g., `NY. AJENG` or `Rina`) with a live character counter
- [ ] Typing text immediately renders it on the bag's designated embroidery zone using an embroidered/gold-stitch styled typography overlay
- [ ] Allows choosing thread color from preset options (e.g., *Emas / Gold*, *Putih Gading / Ivory*, *Maroon*) that immediately updates the preview text color
- [ ] Clearing the input or toggling off *Sulam Nama* removes the text overlay and removes the embroidery fee from the register
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-006: Interactive Cash Register Display
**Description:** As a customer, I want an interactive cash register display that updates live with every choice I make so I always know the exact itemized price in Rupiah.

**Acceptance Criteria:**
- [ ] Displays a tactile, boutique-styled Cash Register component (inspired by Petal Post's counter register, adapted to maroon/gold/cream heritage styling)
- [ ] Shows an itemized receipt list: Base Preset Bag, each selected Add-on, and *Sulam Nama* (when active), with individual IDR prices formatted as `Rp X.XXX.XXX`
- [ ] Displays a prominent live running total (`Total Estimasi`) with a smooth number transition when items are added/removed
- [ ] Includes a "Reset Pilihan" (Reset) button that clears add-ons and embroidery back to the base bag
- [ ] Includes a primary CTA button: **"Lanjut Pesan"** (Proceed to Order) that opens the checkout modal/drawer
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-007: Download "My Custom Bag" Summary Image Card
**Description:** As a customer, I want to download a clean image card of my customized bag and its specifications so I can attach it in WhatsApp or share it on Instagram Stories.

**Acceptance Criteria:**
- [ ] Provides a **"Simpan Gambar Tas"** (Save Bag Image) button on the preview stage and inside the checkout confirmation view
- [ ] Clicking the button generates a crisp PNG image (`1080x1350` or `1080x1080` portrait/square) containing: De Ajeng Sewing Craft logo, the rendered customized bag (base + add-on overlays + embroidered name preview), itemized spec list, and estimated total in IDR
- [ ] Triggers an immediate browser file download named `deajeng-custom-bag-[slug].png`
- [ ] Shows a loading state while rendering and a brief success toast (`Gambar berhasil disimpan!`)
- [ ] Works reliably on both mobile Safari/Chrome and desktop browsers without broken/blank CORS images
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-008: Minimal Checkout Form, Order Logging & WhatsApp Redirect
**Description:** As a customer ready to order, I want to enter my name, delivery address, and optional notes so my order is recorded and sent directly to De Ajeng's WhatsApp with all details pre-filled.

**Acceptance Criteria:**
- [ ] Clicking **"Lanjut Pesan"** opens a clean checkout modal/drawer displaying a mini preview of the custom bag and itemized total
- [ ] Form contains 3 fields in Bahasa Indonesia:
  - `Nama Pemesan` (Customer Name — required, min 2 chars)
  - `Alamat / Kota Pengiriman` (Delivery Address / City — required, min 5 chars)
  - `Catatan Tambahan` (Optional Notes — e.g., warna cadangan, tanggal acara)
- [ ] Inline validation errors appear in Bahasa Indonesia if required fields are empty
- [ ] Submitting the form calls `POST /api/orders` to log the order in Google Sheets `Pesanan` tab and receives a unique `orderId` (e.g., `DAJ-20261213-001`)
- [ ] Upon successful logging, opens `https://wa.me/<nomor_wa_deajeng>?text=<encoded_message>` with a structured Bahasa Indonesia order summary including `orderId`, bag name, add-ons, embroidery text & thread color, estimated total, customer name, delivery address, and notes
- [ ] Also displays a fallback confirmation state with the generated `orderId`, a **"Buka WhatsApp"** button (in case pop-up blockers stop auto-redirect), and the **"Simpan Gambar Tas"** button
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-009: Graceful Fallback for Catalog Loading & Order Submission
**Description:** As a customer on a slow mobile connection, I want the app to handle loading and network errors gracefully so I can still customize my bag and send my order to WhatsApp even if Google Sheets is temporarily slow or unreachable.

**Acceptance Criteria:**
- [ ] Shows clean skeleton loading state while fetching `GET /api/catalog`
- [ ] If Google Sheets catalog fetch fails, falls back to a bundled static fallback catalog JSON so the app remains usable
- [ ] If `POST /api/orders` fails or times out (> 5 seconds), generates a local fallback reference code (e.g., `DAJ-LOCAL-XXXX`), informs the user briefly, and **never blocks** the customer from opening WhatsApp with their pre-filled order message
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

---

## 4. Functional Requirements

- **FR-1 (Catalog Sync):** The system must load preset bags, add-ons, embroidery fee, and store WhatsApp number from Google Sheets (`Katalog_Tas` and `Katalog_Addon`) via a server-side API route with short-term caching (e.g., 60–300 seconds) to keep page loads fast and avoid Google API rate limits.
- **FR-2 (Preset Bag Selection):** The system must display each preset bag's name, fixed heritage fabric description, base price in IDR, and availability status (`Tersedia` / `Habis`).
- **FR-3 (Layered Visual Preview):** The system must render the bag preview as a deterministic multi-layer stack:
  1. Base Preset Bag image (PNG/WebP)
  2. Selected Add-on overlay(s) positioned via per-bag anchor coordinates (`x`, `y`, `scale`)
  3. Live Personal Name Embroidery text overlay positioned on the bag's designated embroidery bounding box
- **FR-4 (Personal Name Embroidery):** The system must allow toggling *Sulam Nama*, entering up to 15 characters, and picking a thread color (*Emas*, *Putih Gading*, *Maroon*), updating both the preview overlay and the Cash Register price immediately.
- **FR-5 (Cash Register Calculation):** The system must compute `totalPrice = baseBagPrice + sum(selectedAddonPrices) + (embroideryEnabled && embroideryText.trim().length > 0 ? embroideryFee : 0)` in real time and format all currency values in Indonesian Rupiah (`Rp 450.000`, using dot thousand separators and no decimals).
- **FR-6 (Summary Image Export):** The system must render a client-side composite PNG ("My Custom Bag" card) using HTML5 Canvas (or `html-to-image` with same-origin/proxied assets) so downloaded images never fail due to cross-origin tainting.
- **FR-7 (Order Form Validation):** The system must require `Nama Pemesan` and `Alamat / Kota Pengiriman` before submission; `Catatan Tambahan` must remain optional.
- **FR-8 (Order Logging):** On form submit, the system must generate a unique Order ID (`DAJ-YYYYMMDD-XXX`) and append a new row to the Google Sheets `Pesanan` tab with columns: `Timestamp`, `Order_ID`, `Nama_Pemesan`, `Alamat_Kota`, `Tas_Preset`, `Addon`, `Sulam_Nama`, `Warna_Benang`, `Catatan`, `Total_Estimasi_Rp`, `Status`.
- **FR-9 (WhatsApp Handoff):** The system must construct a URL-encoded `https://wa.me/<phone>?text=...` message using the exact template below:

```text
Halo De Ajeng Sewing Craft, saya ingin memesan custom bag berikut:

No. Pesanan: DAJ-20261213-001
Tas: Totebag Jumputan Prada Maroon (Rp 450.000)
Add-on: Charm Bunga Payet Sakura (Rp 45.000)
Sulam Nama: "NY. AJENG" - Benang Emas (Rp 35.000)
--------------------------------
Total Estimasi: Rp 530.000

Nama Pemesan: Ajeng
Alamat/Kota: Palembang
Catatan: Mohon konfirmasi estimasi pengerjaan ya kak.

(Saya juga lampirkan gambar preview tas custom saya)
```

- **FR-10 (Non-Blocking WhatsApp Fallback):** If the Google Sheets order-logging request fails, the system must still allow the user to open WhatsApp with the pre-filled message so no sale is lost.

---

## 5. Non-Goals (Out of Scope)

- **No fabric-swapping engine:** Preset bags have fixed heritage fabrics (customers do not mix-and-match raw fabric rolls onto blank silhouettes in this MVP).
- **No online payment gateway:** No Midtrans, Xendit, QRIS, or credit card checkout; payment is confirmed manually via WhatsApp.
- **No user accounts or login:** Customers order as guests without signing up.
- **No multi-item shopping cart:** Each submission covers one customized bag configuration (customers can note quantity > 1 in `Catatan Tambahan` or submit a second order).
- **No automated shipping courier calculation:** Delivery fee is confirmed manually via WhatsApp based on destination.
- **No custom admin web dashboard:** Ibu Ajeng manages catalog & orders directly inside Google Sheets.
- **No frame-by-frame animated hand-writing:** Embroidery preview uses clean styled typography, not a complex animated pen/needle hand.

---

## 6. Design Considerations

- **Visual Direction (*Modern Palembang Atelier*):**
  - **Palette:** Warm Ivory/Linen (`#FAF6F0`) canvas, Deep Maroon (`#6B1D2A`) primary accent, Antique Gold (`#C6A25B`) metallic trim & highlights, Charcoal (`#2A2422`) body text.
  - **Typography:** Elegant serif display font (e.g., *Playfair Display* or *Cormorant Garamond*) for headings and luxury feel; clean sans-serif (e.g., *Plus Jakarta Sans*) for UI controls and prices; decorative script/serif with subtle text-shadow for the embroidered name preview.
  - **Cash Register UI:** Inspired by Petal Post's charming interactive register, restyled as a **boutique brass-and-maroon tabletop register / receipt counter** with tactile button feedback and crisp paper-style itemized lines.
- **Mobile-First Ergonomics:**
  - Keep the Bag Preview visible while toggling add-ons or typing the embroidered name (avoid forcing users to scroll up and down repeatedly).
  - Keep all primary touch targets at least `44x44px`.
- **Asset Strategy for Preset Bags & Add-ons:**
  - Standardize all base bag photos/illustrations to the same square aspect ratio (`1000x1000` transparent PNG or clean studio cutout) so add-on overlays and embroidery text coordinates align predictably.

---

## 7. Technical Considerations

- **Recommended Stack:** Next.js (App Router, TypeScript, Tailwind CSS) deployed on Vercel — gives fast static/cached pages plus built-in `/api/catalog` and `/api/orders` serverless routes to keep Google Sheets credentials completely hidden from the browser.
- **Google Sheets Integration:**
  - **Option 1 (Recommended):** Google Sheets API v4 using a Google Cloud Service Account (credentials stored in server environment variables: `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `GOOGLE_SHEET_ID`).
  - **Option 2 (Simpler alternative):** Google Apps Script Web App endpoint acting as a lightweight JSON bridge to the spreadsheet.
- **Google Sheets Tab Structure:**
  - `Katalog_Tas`: `id | nama | kain | harga_rp | gambar_url | status | embroidery_x | embroidery_y | charm_x | charm_y`
  - `Katalog_Addon`: `id | kategori | nama | harga_rp | overlay_url | status`
  - `Pengaturan`: `key | value` (stores `whatsapp_number`, `embroidery_fee_rp`, `embroidery_enabled`)
  - `Pesanan`: `timestamp | order_id | nama_pemesan | alamat_kota | tas_preset | addon | sulam_nama | warna_benang | catatan | total_estimasi_rp | status`
- **Image CORS & Canvas Export:**
  - If bag/add-on images are hosted externally (e.g., Google Drive or Cloudinary), proxy them through Next.js Image Optimization or an `/api/image-proxy` route (or host them in `/public` / Cloudinary with `Access-Control-Allow-Origin: *`) so Canvas PNG export never hits a tainted-canvas security error.
- **Performance:**
  - Compress all bag & add-on assets (WebP/optimized PNG under 200KB each) so the app loads in under 2.5 seconds on 4G mobile connections.
  - Cache `/api/catalog` responses (`s-maxage=60, stale-while-revalidate=300`).

---

## 8. Success Metrics

- **Order Clarity:** At least 80% of incoming custom bag WhatsApp inquiries include a complete pre-filled Order ID and itemized spec (reducing manual clarification messages by 50%+).
- **Configurator Completion Rate:** At least 30% of visitors who interact with an add-on or *Sulam Nama* click **"Lanjut Pesan"**.
- **Shareability:** At least 25% of users who complete a customization download the **"Simpan Gambar Tas"** PNG card.
- **Admin Autonomy:** Ibu Ajeng can mark an item `Habis` or change a price in Google Sheets and see it reflected on the live web app within 2 minutes without developer help.
- **Mobile Speed:** First Contentful Paint (FCP) under 2.0 seconds on mobile 4G.

---

## 9. Open Questions

1. **Exact Initial Catalog:** Which 3–5 specific preset bags (e.g., *Totebag Jumputan Prada*, *Serenity Clutch Songket*, *Lotusbag Blongket*, *Knot Bag Beludru*) and exact Rupiah prices will launch in v1?
2. **Official WhatsApp Number:** What is De Ajeng Sewing Craft's dedicated WhatsApp business number (`628...`) for receiving `wa.me` orders?
3. **Product Photography / Assets:** Does the client already have clean front-facing studio photos of each preset bag and add-on (charms/tassels) on a plain background, or will transparent cutouts need to be prepared first?
4. **Embroidery Eligibility:** Do *all* preset bags support *Sulam Nama*, or only specific models (e.g., Totebag only)? *(If model-specific, we can add a `bisa_sulam` boolean column to `Katalog_Tas`.)*
5. **Domain / Link Placement:** Will this live on a custom domain (e.g., `custom.deajengsewingcraft.com`) or be linked directly from `yubi.id/deajengsewingcraft`?
