# KRELVEN Website — Framer source snapshot

This repository contains the four custom React code components read from the existing KRELVEN Framer project.

## Source files
- `src/KrelvenHome.tsx` — homepage / product presentation
- `src/KrelvenInfoPage.tsx` — information page
- `src/KrelvenCheckout.tsx` — checkout flow
- `src/KrelvenAdmin.tsx` — admin interface

## Deployment status
This is a **Framer source snapshot, not yet a standalone deployable website**. These files may depend on Framer runtime features, project-level code, assets, and existing Supabase Edge Functions. A migration/build step and end-to-end testing are required before deployment.

The existing Supabase backend and its records have not been changed. Do not commit private admin credentials, service-role keys, Resend API keys, or other server secrets. Configure server secrets only in the hosting platform's environment settings.

Before switching the live domain, test checkout, order creation, email notifications, admin authentication, inventory, and existing orders. Keep the current Framer site available for rollback.
