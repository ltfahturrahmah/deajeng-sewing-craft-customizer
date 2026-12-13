# De Ajeng Sewing Craft — Interactive Bag Customizer & Cash Register Web App

An interactive, Bahasa Indonesia web application for **De Ajeng Sewing Craft** (`@deajengsewingcraft`, Palembang), designed to let Instagram and bazaar shoppers visually personalize preset Palembang heritage bags (*Jumputan Prada, Songket, Blongket, Beludru*), preview custom personal name embroidery (*Sulam Nama*), see live itemized Rupiah (`Rp`) pricing in a boutique Cash Register, download a shareable **"My Custom Bag"** PNG card, and send a logged order directly to De Ajeng's WhatsApp.

---

## Project Overview

- **Client:** De Ajeng Sewing Craft (`https://www.instagram.com/deajengsewingcraft`)
- **Brand Aesthetic:** Modern Palembang Heritage (*etnik-elegan* — warm ivory/linen, deep maroon, antique gold)
- **UX Inspiration:** Tactile interactive storefront & cash register flow (adapted from *Petal Post* to a luxury artisan craft atelier)
- **Primary Channel:** Mobile-first web app (linked from Instagram bio `yubi.id/deajengsewingcraft` and offline bazaar/exhibition QR codes)
- **Language:** Bahasa Indonesia (v1)

---

## MVP Highlights

- **Preset Heritage Bag Selection:** Browse fixed-fabric heritage bags loaded live from Google Sheets (`Tersedia` / `Habis`).
- **Visual Add-Ons:** Toggle beaded floral charms, leather/thread tassels, and handles/straps with live transparent overlays.
- **Personal Name Embroidery (*Sulam Nama*):** Live embroidered-style text preview directly on the bag (up to 15 characters, selectable thread colors: *Emas, Putih Gading, Maroon*).
- **Interactive Cash Register:** Real-time itemized breakdown and running total in IDR (`Rp`), with quick reset and order CTA.
- **Downloadable Summary Card:** One-click **"Simpan Gambar Tas"** PNG export for WhatsApp attachment or Instagram Stories.
- **Google Sheets + WhatsApp Handoff:** Minimal 3-field checkout (`Nama Pemesan`, `Alamat/Kota`, optional `Catatan`) that logs a unique Order ID (`DAJ-YYYYMMDD-XXX`) to Google Sheets and opens a pre-filled WhatsApp receipt (with non-blocking fallback).

---

## Repository Structure

```text
deajengsewingcraft/
├── README.md
├── .agents/
│   └── skills/
│       ├── PRD-SKILL.md                               # PRD generator skill
│       └── mvp-scoping/
│           └── SKILL.md                               # MVP scoping framework skill
└── docs/
    └── tasks/
        ├── prd-interactive-bag-customizer.md          # Full Product Requirements Document (PRD)
        └── mvp-scope-interactive-bag-customizer.md    # MVP Scope, Parallel Prototyping & Not Doing List
```

---

## Key Documents

| Document | Purpose | Audience |
|---|---|---|
| [Product Requirements Document (PRD)](./docs/tasks/prd-interactive-bag-customizer.md) | Detailed user stories (`US-001`–`US-009`), functional requirements (`FR-1`–`FR-10`), Google Sheets schema, WhatsApp receipt template, and technical specs. | PM, Design, Engineering |
| [MVP Scope & Not Doing List](./docs/tasks/mvp-scope-interactive-bag-customizer.md) | Core hypothesis, Primary JTBD, Parallel Prototyping comparison, prioritized User Story table, v1 vs. V2 boundaries, and explicit Not Doing list. | PM, Client, Stakeholders |
| [PRD Generator Skill](./.agents/skills/PRD-SKILL.md) | Reusable workflow for generating and saving feature PRDs. | Copilot, PM, Engineering |
| [MVP Scoping Skill](./.agents/skills/mvp-scoping/SKILL.md) | Reusable framework for MVP boundaries, user stories, and parallel prototyping. | Copilot, PM, Stakeholders |

---

## Planned Architecture (v1)

- **Frontend:** Next.js (App Router, TypeScript, Tailwind CSS), hosted on Vercel
- **CMS & Order Log:** Google Sheets (`Katalog_Tas`, `Katalog_Addon`, `Pengaturan`, `Pesanan`) accessed via cached serverless API routes (`/api/catalog`, `/api/orders`)
- **Order Closing:** Direct WhatsApp handoff (`https://wa.me/<phone>?text=...`)
- **Image Export:** Client-side Canvas PNG generation using CORS-safe assets

---

## Project Status

- [x] Discovery & reference analysis (`Petal Post` + `@deajengsewingcraft`)
- [x] Product Requirements Document (PRD)
- [x] MVP Scope & Not Doing List
- [ ] Client scope sign-off & asset collection (bag cutouts, add-ons, prices, official WA number)
- [ ] UI/UX design (Palembang heritage atelier & mobile counter)
- [ ] Engineering implementation & QA
- [ ] Launch (Instagram bio + bazaar QR)
