# MVP Scope: De Ajeng Sewing Craft — Interactive Bag Customizer & Cash Register Web App

> Based on [prd-interactive-bag-customizer.md](./prd-interactive-bag-customizer.md) for **@deajengsewingcraft** (Palembang).
>
> — Frameworks: MVP · Not Doing List · User Story · Parallel Prototyping

---

## Core Hypothesis & Primary JTBD

- **Primary JTBD (Job to Be Done):** When a shopper discovers De Ajeng Sewing Craft via Instagram or a bazaar booth and wants a bespoke Palembang heritage bag (for a party, VVIP event, or personal gift), they want to **visually personalize a preset heritage bag with add-ons and custom name embroidery, see the exact estimated price immediately, and send a clear order directly to De Ajeng's WhatsApp**—without slow, repetitive DM back-and-forth.
- **Core Hypothesis:** If we replace manual DM catalog browsing with a tactile, heritage-styled interactive web app (preset bags + visual add-ons + live *Sulam Nama* preview + live Cash Register + downloadable summary card + Google Sheets-logged WhatsApp handoff), shoppers will complete higher-clarity custom inquiries faster, share their designs organically, and reduce pre-order chat friction for Ibu Ajeng's team by 50%+.

---

## 3.2 Parallel Prototyping Principle

Before locking in the MVP, we evaluate three genuinely distinct solution approaches against our core "How Might We" (HMW) questions:

| HMW Question | Solution A (Conservative / Incremental) | Solution B (Balanced — Selected MVP) | Solution C (Bold / Disruptive) |
|---|---|---|---|
| **HMW1:** How might we let shoppers visualize a customized heritage bag (add-ons + *Sulam Nama*) before ordering? | **Static Form + Photo Gallery:** A clean catalog web page with static photos of preset bags, checkboxes for add-ons, and a plain text input for embroidery name (no visual preview on the bag). | **Layered Atelier Builder + Shareable Card:** Interactive Palembang atelier counter with preset heritage bags, live transparent PNG/SVG add-on overlays, live embroidered-name text preview directly on the bag, and a one-click **"Simpan Gambar Tas"** PNG summary card. | **3D / AI Bespoke Studio:** Full 3D rotatable bag configurator where users swap raw Songket/Jumputan fabric rolls onto any silhouette, preview AI-generated photorealistic stitching, and try virtual AR bag sizing on mobile. |
| **HMW2:** How might we show transparent pricing and record orders while keeping WhatsApp closing? | **WhatsApp Template Link:** A basic form that sums checkboxes into a plain text total and opens `wa.me` (no order ID, no persistent order log). | **Interactive Cash Register + Google Sheets Log → WhatsApp:** Tactile boutique Cash Register display showing live itemized IDR (`Rp`) pricing, logging every order with a unique `DAJ-YYYYMMDD-XXX` ID to Google Sheets (`Pesanan`), and opening a pre-filled WhatsApp receipt with non-blocking fallback. | **Full Automated E-Commerce POS:** End-to-end online checkout with multi-item cart, Midtrans/QRIS automated payment, live courier shipping calculation, customer accounts, and automated WhatsApp Business API bot confirmations. |
| **HMW3:** How might we let Ibu Ajeng update bag stock & prices herself? | **Hardcoded JSON / Developer Updates:** Products and prices live in code; Ibu Ajeng messages a developer whenever a motif sells out. | **Google Sheets Lightweight CMS:** `Katalog_Tas`, `Katalog_Addon`, and `Pengaturan` tabs in Google Sheets cached via serverless API routes—zero-code updates reflected within 2 minutes. | **Custom Admin Portal + Inventory ERP:** Dedicated authenticated admin web dashboard with raw fabric meterage tracking, production queue board, and bazaar barcode POS integration. |

### Solution Quality Gates
- **Is Solution A clearly better than the current approach?** Yes—structured web pricing and pre-filled WhatsApp messages already beat manual Instagram DM Q&A, though it lacks the *Petal Post* visual delight and shareability.
- **Does Solution C actually solve the core JTBD?** Partially over-solves it—automated payments and 3D fabric swapping add heavy build/asset cost and actually clash with De Ajeng's real made-to-order consultation workflow where limited heritage fabric stock must be confirmed on WhatsApp.
- **Are the three solutions genuinely different?** Yes—**A** is a text-based web form, **B** is a tactile visual configurator + Google Sheets/WhatsApp bridge, and **C** is a full 3D/transactional e-commerce ERP. **Solution B** hits the exact sweet spot of high perceived luxury, fast launch, and real operational fit.

---

## 3.6 User Story Table

| # | User Story | Acceptance Criteria | Priority |
|---|---|---|---|
| **US1** | As a developer, I want a Google Sheets data layer (`Katalog_Tas`, `Katalog_Addon`, `Pengaturan`, `Pesanan`) via serverless API routes, so that Ibu Ajeng can manage stock/prices without code and every order is logged automatically. | `GET /api/catalog` returns typed JSON with `Tersedia`/`Habis` flags; `POST /api/orders` validates input, generates `DAJ-YYYYMMDD-XXX`, appends to `Pesanan` with status `Menunggu Konfirmasi WA`; typecheck passes. | **P0 (MVP)** |
| **US2** | As a mobile/desktop shopper, I want a warm Palembang heritage atelier layout (*etnik-elegan* maroon, ivory, gold), so that the brand feels luxurious and effortless to use from Instagram bio or a bazaar QR code. | Responsive desktop counter & mobile stacked layout (sticky preview/register top, controls below); `44x44px` minimum touch targets; Bahasa Indonesia UI; verified in browser. | **P0 (MVP)** |
| **US3** | As a shopper, I want to pick from available preset heritage bags with fixed fabrics, so that I can start customizing my bag immediately. | Displays active preset bags with photo, fabric label, and `Rp` price; first available bag pre-selected; `Habis` items visually disabled; selecting updates stage immediately; verified in browser. | **P0 (MVP)** |
| **US4** | As a shopper, I want to toggle visual add-ons (beaded floral charms, tassels, pearl/leather straps) and see them layered onto my bag, so that I know how the finished piece looks. | Grouped add-ons with `+Rp` price; toggling renders aligned PNG/SVG overlay on bag stage; mutual exclusion on straps; `Habis` add-ons disabled; verified in browser. | **P0 (MVP)** |
| **US5** | As a shopper ordering a bespoke gift or statement bag, I want to type my name/initials (*Sulam Nama*) and pick a thread color to preview directly on the bag, so that I can verify spelling and look. | Toggleable *Sulam Nama* section showing fee; max 15-char input with counter; live embroidered-style overlay on bag panel; thread colors (*Emas, Putih Gading, Maroon*); clearing removes overlay & fee; verified in browser. | **P0 (MVP)** |
| **US6** | As a shopper, I want an interactive boutique Cash Register showing itemized prices and a live running total in Rupiah, so that I always know my exact estimated cost. | Itemized lines (Base Bag + Add-ons + *Sulam Nama*); formatted `Rp X.XXX.XXX` total with smooth updates; "Reset Pilihan" button; **"Lanjut Pesan"** CTA; verified in browser. | **P0 (MVP)** |
| **US7** | As a shopper, I want to download a branded **"Simpan Gambar Tas"** PNG summary card, so that I can attach my custom bag preview in WhatsApp or share it on Instagram Stories. | Renders crisp `1080x1350` (or `1080x1080`) PNG with De Ajeng logo, composite bag + add-ons + *Sulam Nama*, itemized spec list, and total; downloads cleanly on mobile & desktop without CORS errors; verified in browser. | **P0 (MVP)** |
| **US8** | As a ready buyer, I want to fill a minimal 3-field checkout form (`Nama Pemesan`, `Alamat/Kota`, optional `Catatan`) that logs my order and opens WhatsApp with a pre-filled receipt, so that I can confirm my order in one tap. | Inline Bahasa Indonesia validation; calls `POST /api/orders` for `orderId`; opens `wa.me` with full formatted receipt; shows fallback confirmation screen with `orderId`, **"Buka WhatsApp"**, and **"Simpan Gambar Tas"**; verified in browser. | **P0 (MVP)** |
| **US9** | As a shopper on unstable mobile data, I want graceful loading and fallback handling, so that a slow Google Sheets response never stops me from customizing or ordering via WhatsApp. | Skeleton loader on startup; bundled fallback catalog if fetch fails; >5s timeout on `POST /api/orders` falls back to `DAJ-LOCAL-XXXX` and still enables WhatsApp redirect; verified in browser. | **P1 (MVP)** |
| **US10** | As an international or VVIP buyer, I want an English language toggle and gift-recipient/event-date fields, so that I can order bespoke heritage gifts for formal occasions. | ID/EN language switcher; optional recipient name, gift note, and target event date included in WhatsApp receipt. | **P2 (V2)** |

---

## 3.7 MVP Scope Definition

**MVP Decision Gate Check:**
- *Can it validate the core hypothesis?* **Yes**—real Instagram & bazaar shoppers can customize preset bags, preview *Sulam Nama*, see live Cash Register pricing, download the shareable PNG card, and send Google-Sheets-tracked WhatsApp orders.
- *Can it let target users fully experience the Primary JTBD?* **Yes**—end-to-end from visual personalization to a confirmed WhatsApp handoff with zero manual back-and-forth on basic specs.

| Category | MVP Must-Have (v1) | Add in V2 | Future Consideration |
|---|---|---|---|
| **Core Features** | • Preset heritage bags with fixed fabrics (loaded from Google Sheets)<br>• Visual add-ons (charms, tassels, handles/straps) with overlay positioning<br>• Personal Name Embroidery (*Sulam Nama*, max 15 chars, 3 thread colors)<br>• Live interactive Cash Register with itemized `Rp` total & reset<br>• Downloadable "My Custom Bag" PNG summary card<br>• Minimal 3-field checkout (`Nama`, `Alamat/Kota`, `Catatan`) → Google Sheets `Pesanan` log → pre-filled WhatsApp (`wa.me`) | • Multi-item bag cart in one register receipt<br>• Gift & Event fields (recipient name, target event date, handwritten-style gift card)<br>• Bilingual toggle (Bahasa Indonesia + English)<br>• Per-bag embroidery eligibility flag (`bisa_sulam`) & ready-stock quick-buy section<br>• Bazaar / Booth quick-order mode for exhibition staff | • Full fabric-swapping engine (mix any heritage textile onto any silhouette)<br>• Online payment gateway (Midtrans / QRIS / Xendit)<br>• Automated shipping rate calculation (RajaOngkir / Biteship)<br>• Customer accounts & order status tracking portal |
| **User Experience** | • Modern Palembang atelier visual identity (ivory, deep maroon, antique gold)<br>• Mobile-first stacked layout (preview + register always accessible) & desktop counter layout<br>• Subtle fade/scale animations when toggling add-ons & updating register total<br>• Clear `Habis` badges for out-of-stock items<br>• Fallback confirmation modal with Order ID & manual "Buka WhatsApp" button | • Micro-sound effects (optional soft register chime) & richer tactile stitching transitions<br>• Direct Web Share API ("Bagikan ke IG Story / WhatsApp") on mobile<br>• Interactive zoom/inspect on fabric detail | • 3D rotatable bag viewer<br>• AR mobile "size on hand" preview<br>• AI-assisted gift/motif recommendations |
| **Technical Requirements** | • Next.js (App Router, TypeScript, Tailwind CSS) on Vercel<br>• Serverless `/api/catalog` (cached 60–300s) & `/api/orders` connected to Google Sheets<br>• Standardized `1000x1000` transparent PNG/WebP bag & add-on cutouts (<200KB each)<br>• Same-origin / CORS-safe image pipeline for client-side Canvas PNG card export<br>• Static fallback catalog & non-blocking WhatsApp redirect on API timeout | • Cloudinary / dedicated asset CDN with automatic WebP optimization<br>• Automated WhatsApp / Telegram notification to Ibu Ajeng when a new row hits `Pesanan`<br>• Basic analytics (Plausible / GA4 events: bag selected, embroidery used, PNG downloaded, WA clicked) | • Dedicated database (Supabase / Postgres) + authenticated admin CMS<br>• WhatsApp Business API integration for automated order status updates<br>• ERP / raw textile inventory sync |

---

## Not Doing List (Equally Important)

| Not Doing | Reason |
|---|---|
| **Fabric-swapping onto blank bag silhouettes** | High illustration/masking cost and risky visual accuracy with complex Songket/Jumputan weaves; preset bags with fixed fabrics launch 3–4x faster while preserving authentic craft photos. |
| **Automated online payment gateway (Midtrans/QRIS/Stripe)** | Custom heritage bags require manual confirmation of limited fabric stock, embroidery spelling, and lead time; WhatsApp closing matches existing buyer trust and avoids payment gateway overhead. |
| **Multi-item shopping cart** | Overcomplicates the Cash Register UI and Canvas PNG card export in v1; most custom orders are 1 bespoke bag (multi-qty can be noted in `Catatan Tambahan`). |
| **User accounts, login, or order history portal** | Adds friction for impulsive Instagram bio / bazaar QR shoppers; guest checkout with Order ID + WhatsApp thread is faster and simpler. |
| **Animated hand-writing / needle-stitching video or Lottie** | High design/animation effort that doesn't improve order conversion over clean live embroidered-style typography. |
| **Custom web admin dashboard** | Google Sheets already gives Ibu Ajeng a familiar, zero-cost mobile/desktop interface for updating stock, prices, and reviewing logged orders. |
| **Automated courier shipping calculator** | Custom bags vary in packaging/fragility (party clutches vs. structured totes); confirming shipping via WhatsApp keeps v1 lean and error-free. |
