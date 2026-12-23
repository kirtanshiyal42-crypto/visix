# Visipix SaaS V2 — onboarding, website studio, analytics

## Included in this iteration
- Separate Admin and Contractor authentication/workspaces.
- Contractor business onboarding profile (business, service, location and contact details).
- Website generation from contractor profile, with per-site theme configuration.
- Theme editor controls (primary/accent/background colors, font, style) and preview.
- Publish/draft state, subdomain slug and custom-domain field storage.
- Admin aggregate analytics endpoint and dashboard.
- Public website event and lead capture API endpoints.
- Project records support before/after image URL arrays.

## Setup
1. Copy root `.env.example` to root `.env`; configure DATABASE_URL and JWT_SECRET.
2. Copy `apps/web/.env.local.example` to `apps/web/.env.local`.
3. Run `npm install`, `npm run db:generate`, `npm run db:migrate`, then `npm run dev`.
4. Open `/register` and create first account (Admin); create a second account for Contractor testing.
5. Contractor: open `/contractor/onboarding`, save profile, then `/contractor/editor` and Generate website.

## Important implementation boundaries
This is an evolving MVP, not a finished production SaaS or a full drag-and-drop page builder yet. The editor currently edits global theme tokens and generates a starter page structure; block-level drag/drop, image picker UI, section ordering, page-by-page editing and revision history remain next tasks. The generated public site renderer and custom domain/subdomain DNS routing need deployment wiring before public traffic can use them. A saved custom domain is not automatically configured: point DNS to the deployed host and configure host-based tenant resolution, TLS and domain verification. Subdomain wildcard DNS and hosting wildcard configuration are also required.

Analytics events and lead capture endpoints are included, but production frontend instrumentation, consent/privacy controls, bot filtering, retention policies and analytics breakdowns must be completed before relying on metrics. Do not claim visitor counts until actual events are recorded. Add rate limits, email verification, password reset, admin invitations, CSRF protections, audit logs, validation, tests, backups and production secrets management before launch. Never commit .env files or expose API secrets.

i am kirtan
