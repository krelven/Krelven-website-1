# KRELVEN Website

Standalone React + Vite version of the KRELVEN Framer website.

## Pages included

- Home: `/`
- Shop: `/shop`
- Product: `/product/krelven-sneaker-cleaning-kit`
- About: `/about`
- Contact: `/contact`
- Cart: `/cart`
- Checkout: `/checkout`
- Order confirmation: `/order-confirmation`
- Track order: `/track-order`
- FAQ: `/faq`
- Privacy policy: `/privacy-policy`
- Terms: `/terms`
- Shipping policy: `/shipping-policy`
- Refund / no-return policy: `/refund-policy`
- Private admin: `/admin`

## Source layout

- `src/KrelvenHome.tsx` — home page
- `src/KrelvenInfoPage.tsx` — shared content pages (title and description are routed in `src/App.tsx`)
- `src/KrelvenCheckout.tsx` — checkout and UPI payment flow
- `src/KrelvenAdmin.tsx` — protected admin dashboard
- `src/App.tsx` — route mapping for all pages
- `src/main.tsx` — React entry point

The Framer-only property-control imports have been removed so these components can run in a standard Vite React app. Existing Supabase Edge Function endpoints are retained. Do not expose service-role keys, admin passwords, access keywords, or other private credentials in this public repository.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The app uses Vite's SPA fallback. For static hosts, keep `public/_redirects` so deep links resolve to `index.html`.

## Deployment

Build command: `npm run build`

Output directory: `dist`

The existing Framer website and its domain configuration should remain unchanged until the replacement has been built, deployed, and tested.
