# Handoff notes: DCG-Design-Studio

_Demo made 2026-12-15 with the create-demo-webpage skill (rebuilt from the client's second batch of sources). This file is private: it is never shown on the site._

Preview: http://localhost:4322
QA result: PASS after 1 fix round (QA-REPORT.md)

## Open doubts (read first)
- **3 project folders were empty** in the Drive export: Anchored Horizon (Cabarles Residence, Balabag Sta. Barbara, 2026-2027), Beach House (Bernilds Residence, Trapiche Oton, 2026-2027), Nonaillada Residence (Emerald Estate, 2022). Owner said skip for now. Ask the client to re-send them.
- **Permission to name residences:** the client's guide (§10) says get permission before publishing client properties. The page names Jalique Residence and Tingson Residence (from the folder names). Confirm, or switch to project names only.
- **Principal designer portrait:** the photo DCG-3 (1) shows two women at a table; we can't tell which one is IDr. Danes C. Ganancial, so the profile uses the logo plate and the photo is captioned only "Design review on site". Ask for a portrait.
- **No inquiry form** (demo rule; the guide also says only promise form submission once it really works). Buttons go to Messenger and WhatsApp.

## Sample content to replace
Everything here was written for the proposal. Replace it with real information before launch.

- 3 reviews ("Carla M.", "Ramon T.", "Patricia L.") in `src/data/content.json` → `reviews`. Not real clients.
- Short project descriptions (one line each for Palladium, Life's a Peachy, Sage Cool Breeze, Scandinavian Home), written from the photos. "Transformed from the original builder finish" for Sage Cool Breeze is our guess.
- Section headings and short intros we wrote: "Three ways we bring a space to life", "See it, furnish it, see it through", "What it feels like to live in it", "Before you begin", the Materials & Detail paragraph.
- Stats strip: "10+ years" is real; "10 services in five categories" and "5 service areas" are counted from their documents.
- FAQ questions are ours; the answers are quoted from their pricing and portfolio PDFs.

## Real content used (from the client)
- Tagline, supporting line, homepage introduction, approach text, values (Authenticity / Thoughtfulness / Timelessness), all 10 service names in their 5 categories, each pricing line and the pricing note: word for word from the 3 PDFs.
- Contacts, address, hours, service areas, credentials (RA 10350, PIID, 10+ years), process (Discover / Develop / Coordinate / Realise) and the principal designer profile: from their own draft website (`_originals/website-ideas/dcg-luxury-website 3/`).
- The two PDFs are offered as downloads (`public/docs/`).

## Stand-in photos
None. Every photo is the client's own (`src/assets/images/CREDITS.md`). Scandinavian Home images are 3D renders and are labeled "3D Visualization".

## Ask the client
- The 3 missing project folders.
- Permission to show client names / residences.
- A portrait of IDr. Danes C. Ganancial.
- Real client testimonials (2-3, with first name and last initial).
- Clean (no watermark) exports of the Palladium photos for the final site.
- Plans, elevations or FF&E schedules they'd like shown (the guide wants the professional process visible).
- Whether to keep the existing site address (dcg-design-studio.vercel.app) for the launch.

## Client said yes?
Run `/seo-launch DCG-Design-Studio` (or say "launch DCG-Design-Studio"). It turns every item above into real facts or removes it, switches the site on for search (`"launch": true`), adds structured data, analytics and listings drafts, and gives you the deploy and Search Console steps. Nothing above goes live as is.
