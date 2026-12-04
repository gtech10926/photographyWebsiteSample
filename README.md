# Nazir Photographer — Premium Photography Website (Demo)

A client-ready **demonstration** website for a fictional photography brand, built by **G-TECH**.
All names, photos, prices, bookings, reviews, contact details and social URLs are demo content.

**Stack:** React 18 · TypeScript · Tailwind CSS 3 · Vite 5 · React Router · Lucide icons

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

Routes:
- `/` — the website (Hero, About, Portfolio, Services, Availability & Booking, Films, Testimonials, Instagram, Contact)
- `/demo-admin` — prototype admin (overview, booking calendar, add/edit/cancel bookings, enquiries) · Business Pro only
- `/packages` — G-TECH packages & pricing page

## Packages (sales demo)

The demo switches between G-TECH's three packages, so a client sees exactly what each one gets:

| Package | What the demo shows |
|---|---|
| A · Starter Website | Home, About, Portfolio (simple grid), Services (no prices), Instagram, Contact with enquiry form, WhatsApp & Maps |
| B · Professional Website | + priced service packages, portfolio filters & lightbox, Films & YouTube Live, testimonials, **booking enquiry form** |
| C · Business Pro | + **live availability calendar**, **demo admin** (bookings, enquiries, date management) |

- **`/packages`** – package cards, comparison table, maintenance terms, "View live demo" buttons.
- **Floating package dock** at the bottom of the site (a bottom sheet on mobile): switch Starter / Professional / Business Pro with a curtain transition.
- **Each package has its own look** (accent colours are CSS variables in `src/index.css`, keyed by `data-plan`):
  - *Starter*: the classic gold editorial design.
  - *Professional*: rose palette, hero with moving photo columns (`sections/pro/HeroProfessional.tsx`), a scrolling photo ribbon (`sections/pro/PhotoRibbon.tsx`) and wipe-in portfolio photos.
  - *Business Pro*: noir luxury palette, glass navbar, 3D coverflow hero with live open-date count (`sections/biz/HeroBusiness.tsx`), a dark portfolio with cursor spotlight, and a scroll-driven horizontal gallery (`sections/biz/SignatureStories.tsx`).
- **Shareable links:** `?plan=starter`, `?plan=professional` or `?plan=business` on any URL, e.g. `/?plan=starter`.
- **Business Pro admin** (`/demo-admin`): sidebar dashboard with KPIs, charts and a Reports tab, plus **Payments**: package price per booking, WhatsApp payment requests (PhonePe number, UPI ID, tap-to-pay link), manually recorded payments with UTR, and pay slips (image to share on WhatsApp, or print / save as PDF at `/demo-admin/receipt/...`). Set the real PhonePe number / UPI ID in `site.payments` (`src/config/site.ts`).
- Features outside the chosen package are hidden; `/demo-admin` shows a "Not included in this package" screen.
- Edit names, features, comparison rows, maintenance fees and the G-TECH WhatsApp/email in `src/config/plans.ts`.

> Because it's a single-page app, configure your host to serve `index.html` for all routes
> (e.g. Netlify `_redirects`: `/* /index.html 200`, Vercel rewrites), so `/demo-admin` loads directly.

## Replacing demo content

All content is kept apart from the UI components:

| What | File |
|---|---|
| Brand name, tagline, contact details, phone/WhatsApp, email, map, Instagram & YouTube URLs | `src/config/site.ts` |
| Portfolio photos, captions, categories | `src/data/portfolio.ts` |
| Service packages and prices | `src/data/services.ts` |
| Hero slides, About text, statistics, films (YouTube IDs), Instagram posts, testimonials | `src/data/content.ts` |
| Sample bookings and the availability generator | `src/data/bookings.ts` |
| Event types and budget ranges for the forms | `src/data/form.ts` |
| Shared data types | `src/types/index.ts` |

Images can be an Unsplash photo ID (served resized and in WebP/AVIF through the Unsplash CDN) or any full URL or `/public` path.

## How the demo booking system works

- Availability is **generated in the browser** (see `generateDemoBookings`). Weekends and the Nov–Feb wedding season come out busier. The fixed sample dates from the brief (5, 12 and 25 Dec 2026 booked; 8, 15, 20 and 28 Dec available) are always included.
- Bookings and enquiries are kept in **localStorage** (`src/lib/store.ts`). Enquiries from the site appear in `/demo-admin`, and changes made in the admin appear on the public calendar.
- Submitting an enquiry **does not** reserve a date, send email or WhatsApp, or contact any server. The UI says this clearly.
- To go live, replace the functions in `src/lib/store.ts` with API calls to a real backend (e.g. Supabase, Firebase, or a calendar API) and add real authentication to the admin.

## Notes

- Demo photography: royalty-free images from [Unsplash](https://unsplash.com/license).
- The Films section embeds **sample third-party YouTube videos**, credited on each card, only to demonstrate the player. Replace them with the client's own video IDs.
- The Instagram grid uses static sample images. It does not fetch a live feed.
- `/demo-admin` is a prototype with **no authentication**. Don't enter real customer data.

© 2026 Nazir Photographer (fictional) · Website concept by G-TECH
