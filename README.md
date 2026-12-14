# RV Cabs — website

Lead-generation website for RV Cabs, a cab rental business in Bangalore. It's a frontend-only Next.js 16 (App Router) site: every route is statically generated, and the root layout sets `ensureStatic = "navigation"` so that stays true.

## Commands

```bash
npm run dev     # development server
npm run build   # production build (all routes prerendered)
npm run start   # serve the production build
npm run lint
```

## Before launch: replace placeholders

| What | Where |
| --- | --- |
| Phone number (`tel:` links) | `NEXT_PUBLIC_PHONE` or `lib/site.ts` |
| WhatsApp number | `NEXT_PUBLIC_WHATSAPP` or `lib/site.ts` |
| Email, address, hours, Google Maps link, social links | `lib/site.ts` |
| Production domain (canonical URLs, sitemap, schema) | `NEXT_PUBLIC_SITE_URL` |
| Tracking IDs | `NEXT_PUBLIC_GTM_ID` (recommended), or `NEXT_PUBLIC_GA4_ID` / `NEXT_PUBLIC_GOOGLE_ADS_ID` |

See `.env.example`. LocalBusiness structured data leaves out the phone number while it is still the placeholder, and leaves out the address while it is empty.

## Editing content

All page copy lives in `content/`:

- `services.ts` — the 6 service pages
- `vehicles.ts` — vehicle category pages and the fleet cards
- `innova.ts` — Innova hub and its sub-pages
- `tempo.ts` — Tempo Traveller hub and seat-size pages. To add a size, add an entry and it appears in the routes, navigation and sitemap automatically. Set `confirmed: true` once the client confirms a configuration; that hides its availability notice.

Each vehicle category has an empty `models: []` list. Add the confirmed fleet models to show a "Models in our fleet" block. Add an `image` to swap the illustration for a real photo (served through `next/image`).

## Conversion tracking

`lib/analytics.ts` pushes these events to the GTM `dataLayer`, or to `gtag` when GTM isn't configured:

| Event | When |
| --- | --- |
| `phone_click` | Any `tel:` link |
| `whatsapp_click` | Any `wa.me` link |
| `enquiry_form_submit` | A valid form opens WhatsApp (`method: whatsapp_handoff`). The visitor still has to press send, so treat this as lead intent, not a confirmed lead. |
| `vehicle_cta_click` | Vehicle booking CTAs and cards |
| `service_enquiry_click` | Service CTAs and cards |

Parameters: `link_location`, `vehicle`, `service`, `travel_type`, `page_path`. In GTM, create Custom Event triggers on these names, then attach GA4 event tags and Google Ads conversion tags.
