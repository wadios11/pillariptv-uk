# Pillar IPTV UK — Next.js Production Website

A complete, UK-localised reconstruction built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Key Features

- **Design System**: Obsidian dark canvas (`#0C0C0C`), emerald radial accents (`#25C96F` / `#A4FFB1`), Gruppo display typography + Karla UI typography, metallic highlighted annual plan cards, and responsive desktop/mobile navigation.
- **Complete UK Localisation**:
  - British English throughout (`optimise`, `customise`, `programme`, `enquiries`, `authorise`).
  - Currency in **GBP (£)** with editable central pricing configuration (`src/config/pricing.ts`).
  - UK date formatting (**DD/MM/YYYY**).
  - UK regional focus (England, Scotland, Wales, Northern Ireland), UK broadband & ISP guidance (BT, Sky, Virgin Media, TalkTalk), British sports categories (Premier League, EFL, Rugby Union, Cricket, Formula 1, Boxing), and UK GDPR / Consumer Rights Act 2015 policy templates.
- **Full Page Architecture**:
  - `/` Homepage (complete multi-section design system)
  - `/subscription` GBP (£) 1-Stream & 2-Stream Plans
  - `/channels` Interactive Searchable UK & International Channel Category Directory
  - `/free-trial` 24-Hour UK Free Trial Request Form
  - `/reseller` UK Reseller Programme, Credit Calculator & Enquiry Form
  - `/installation` Interactive Device Setup Guides (Fire TV, Android TV, Samsung/LG, Apple TV, Formuler, Roku, Windows/macOS)
  - `/4k-iptv` 4K Ultra HD UK Streaming Guide
  - `/checkout` Plan Summary, Promo Code & Order Enquiry Flow
  - `/blog` & `/blog/[slug]` Complete Blog Architecture + **26 UK-localised articles** with TOC, comparison tables, FAQs, prev/next navigation, related articles, and social share controls
  - `/faq` Filterable UK FAQ Hub
  - `/contact` UK Contact Form (`/api/contact`), WhatsApp & Email support cards
  - `/about`, `/terms-of-service`, `/privacy-policy`, `/refund-policy`
- **Technical SEO**:
  - Unique per-page metadata, Open Graph, Twitter/X cards, canonical URLs
  - JSON-LD structured data (`Organization`, `Article`, `FAQPage`, `BreadcrumbList`)
  - Dynamic `/sitemap.xml` and `/robots.txt`
  - 301 permanent redirects in `next.config.ts` mapping legacy/US reference URLs to UK URLs

## Pre-Launch Configuration Checklist

Before deploying to production, review and update these single-source config files:

1. **Brand, Domain, Email & WhatsApp**: `src/config/site.ts`
   - Update `brandName`, `siteUrl` (or set `NEXT_PUBLIC_SITE_URL`), `supportEmail`, `whatsappNumber`, `supportHours`, and `promoCode`.
2. **GBP (£) Retail & Reseller Pricing**: `src/config/pricing.ts`
   - Confirm every retail plan price and reseller credit bundle price in GBP before publishing.
3. **UK Channel Categories**: `src/config/channels.ts`
   - Verify all listed categories reflect your actual UK service offering.
4. **Genuine Customer Reviews**: `src/config/reviews.ts`
   - Populate `VERIFIED_REVIEWS` only with genuine, verified UK customer testimonials.
5. **Form Delivery Webhook / Email Provider**: `src/app/api/contact/route.ts`
   - Connect Resend, Postmark, SendGrid, or your CRM webhook so contact, trial, order and reseller enquiries are forwarded to your UK inbox.
6. **Legal Review**:
   - Have a qualified UK solicitor review `terms-of-service`, `privacy-policy` (UK GDPR) and `refund-policy` prior to launch.

## Local Development & Production Build

```bash
npm install
npm run dev       # Starts development server at http://localhost:3000
npm run build     # Verifies TypeScript types & creates static/SSR production bundle
npm run start     # Runs production server at http://localhost:3000
```

## Deployment (Vercel / Node.js Host)

1. Push this repository to GitHub/GitLab.
2. Import into Vercel (or any Node.js 20+ host such as Cloudflare, Railway, or DigitalOcean).
3. Set environment variable `NEXT_PUBLIC_SITE_URL=https://yourdomain.co.uk`.
4. Deploy — Next.js automatically builds all static pages, all 26 blog articles, `/sitemap.xml`, `/robots.txt`, and all 301 redirects.
