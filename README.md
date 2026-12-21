# Ganganagar Tour and Travels: website

Next.js 16 (App Router) + Tailwind CSS 4 + GSAP + Lenis smooth scroll.
Every page is static (prerendered), so it loads quickly.

## Pages

| URL | What |
|---|---|
| `/` | Home: hero, airport, services, tours, fleet, why us, reviews, FAQ |
| `/fleet/` | All vehicles, seat chooser, what comes with every booking |
| `/tempo-traveller-on-rent/`, `/force-urbania-on-rent/`, `/innova-on-rent/`, `/sedan-taxi/` | Vehicle detail pages (`src/lib/vehicles.ts`) |
| `/about-us/` | Story, what we do, how we work, team (hidden until added), map |
| `/contact-us/` | Call / WhatsApp / email cards, contact form (sends to WhatsApp), office, map |
| `/sitemap.xml`, `/robots.txt` | Generated from `src/app/sitemap.ts` and `robots.ts` |

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Before going live

1. **Phone / WhatsApp numbers.** Copy `.env.example` to `.env.local` and fill in the real numbers.
   Until then, the site uses an invalid placeholder number, so no enquiry goes to a stranger.
2. **Address, email, hours, Google review link:** `src/lib/site.ts`.
3. **Fleet photos:** the vehicle cards use stock stand-in photos. Replace them with real photos of your own
   vehicles in `src/assets/images/` (keep the same file names, or update the imports in `src/lib/content.ts`).
4. **Video reviews:** put videos in `public/videos/` and fill in `video`, `name`, `trip` and `poster` in
   `videoReviews` in `src/lib/content.ts`. Cards without a video show "Video coming soon".
5. **Logo:** `src/components/ui/Logo.tsx` (text logo for now).
6. **Google Map:** set `mapsEmbed` and `mapsUrl` in `src/lib/site.ts` to your Google Business Profile's
   "Embed a map" link and share link (they currently point at Sri Ganganagar city).
7. **About page:** the story in `src/app/about-us/page.tsx` is a draft based on the content brief. Check that it
   matches your real history. Add team members (with their permission) to `team` in `src/lib/content.ts`.
8. **Site URL:** set `NEXT_PUBLIC_SITE_URL` so canonical links, the sitemap and structured data use your domain.

## How the enquiry flow works

Vehicle cards have a **Details** link to their own page and a **Get Quote** button. Every other "detail" click
(service cards, tour cards, footer services, "Get Quote" buttons) opens the enquiry popup
(`src/components/enquiry/EnquiryProvider.tsx`) with the right enquiry type pre-selected.
The user enters name + mobile number (validated), and **Submit** opens WhatsApp with a ready-made message.
The hero quick-quote form sends its details to WhatsApp in the same way.

To make any element open the popup, wrap it in `EnquiryTrigger` (`subject` = enquiry type).

## Where things live

| What | File |
|---|---|
| All page text (services, tours, fleet, FAQs, reviews) | `src/lib/content.ts` |
| Vehicle detail page content | `src/lib/vehicles.ts` |
| Business details | `src/lib/site.ts` |
| Page metadata helper | `src/lib/seo.ts` |
| Pages | `src/app/*/page.tsx` |
| Sections | `src/components/sections/*` |
| Inner-page building blocks (page hero, breadcrumbs, accordion, map) | `src/components/ui/*` |
| Navbar, footer, mobile action bar | `src/components/layout/*` |
| Scroll animations (`data-reveal`, `data-stagger`, `data-parallax`, `data-count`, `data-draw`) | `src/components/motion/ScrollAnimations.tsx` |
| Colours, fonts, buttons, hover effects | `src/app/globals.css` |

## Note on navigation

With `cacheComponents` on, Next.js keeps visited pages in the DOM (hidden) instead of unmounting them.
So don't hard-code the same `id` in a component that appears on several pages. `Faq` and `FinalCta` take an
optional `id`, which only the home page sets.

## Image credits

Destination, airport and stand-in vehicle photos are from Unsplash (free to use under the Unsplash License).
