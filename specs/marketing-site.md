# Marketing site (goofyscoops.com)

**Status:** Ready to build, apart from the decisions marked **Decide** below
**Date:** 2026-12-30
**Branch:** `marketing-site`
**Design handoff:** [`specs/marketing-site-handoff.md`](./marketing-site-handoff.md)
**Cursor prompt:** [`specs/marketing-site-cursor-prompt.md`](./marketing-site-cursor-prompt.md)
**Launch checklist:** [`specs/marketing-site-launch-checklist.md`](./marketing-site-launch-checklist.md)

---

## Goal

Give GoofyScoops a home at `goofyscoops.com` that explains the app in one screen and gets people into it. Most visitors arrive on a phone, from a link a friend texted them. Today `goofyscoops.com` and `www` redirect to `app.goofyscoops.com`. After this ships, they serve the site, and the app stays where it is.

## Scope

| In | Out |
|---|---|
| `/`: landing page | `/about` (Penny's page). It's designed, but ships later |
| `/privacy` and `/support` | Native iPhone or Android apps, and App Store or Play badges |
| A sticky header that shows **Sign in**, or **Open** when signed in | Testimonials, star ratings, user counts |
| A waitlist form for the native apps, and where it stores emails | Medication reminders, vet records, AI features (none of these exist) |
| Routing by host inside the existing Next.js app | Analytics, cookie banner (no tracking is added) |
| A flag cookie so the site can tell someone is signed in | Emailing the waitlist (a launch-day task, later) |

### Hide everything About-related in this release

The mockups show About links. Leave them out:

- the **About** link in the site header;
- the **About** link in the footer;
- the **Read Penny's story** link in the founder note on `/`.

Keep the founder note itself. Build the header and footer so an About link can be added back with one prop.

---

## Decisions

| # | Decision | Status |
|---|---|---|
| D1 | **Where the site lives.** Same Next.js app and Vercel project as the app, routed by host. One repo, one deploy, shared tokens, and the signed-in flag is simple. | **Decide.** This is the default. The other option is a separate Vercel project; the user can choose it before PR 1. |
| D2 | **Where the buttons go.** "Start tracking. It's free" → `https://app.goofyscoops.com/signup`. Sign in → `https://app.goofyscoops.com/login`. Open → `https://app.goofyscoops.com/`. | Settled. `/signup` and `/login` already exist in `src/app`. |
| D3 | **Where waitlist emails go.** A Supabase table `app_waitlist`, written by a route handler using the service-role key. Nobody can read it from the browser. | **Decide.** This is the default. See [Waitlist](#waitlist). |
| D4 | **How the site knows you're signed in.** The app's middleware sets a non-secret flag cookie on `.goofyscoops.com`. | Settled. See [Signed-in flag](#signed-in-flag). |
| D5 | **About page.** Not in this release. | Settled. |
| D6 | **Support email.** `support@goofyscoops.com`. It works (tested 2026-12-30) and delivers to the owner's inbox. | Settled. |

---

## Architecture

### Two root layouts

The current root layout (`src/app/layout.tsx`) is built for the app. It:

- registers the service worker;
- links the PWA manifest;
- wraps everything in `PetStoreProvider`;
- sets `maximumScale: 1, userScalable: false`, which stops pinch-zoom.

None of that belongs on a public site, and blocking zoom fails WCAG 1.4.4. So, using Next.js route groups:

1. Move every existing route and `layout.tsx` into `src/app/(app)/`, with `git mv` so history follows. URLs don't change, because route groups don't appear in the path.
2. Add `src/app/(site)/layout.tsx`, a second root layout with its own `<html>` and `<body>`. It:
   - loads Geist with `next/font` (as the app does);
   - has no manifest, no service worker and no `PetStoreProvider`;
   - uses a viewport that allows zoom: `width=device-width, initial-scale=1`, nothing else;
   - sets metadata: title `GoofyScoops · The shared dog-care tracker`, a description, and the same favicons.
3. Put the pages in `src/app/(site)/site/`: `page.tsx`, `privacy/page.tsx`, `support/page.tsx`. Internally they live at `/site`, `/site/privacy` and `/site/support`. People never see those paths.
4. Keep `globals.css` shared, and import it from both layouts.

### Routing by host (`src/middleware.ts`)

Add a host check before `updateSession`.

```
SITE_HOSTS = env MARKETING_HOSTS, default "goofyscoops.com,www.goofyscoops.com"
SITE_PATHS = "/", "/privacy", "/support"

if host is in SITE_HOSTS:
  if path is in SITE_PATHS      → rewrite to /site{path}   (no Supabase call)
  if path is /api/waitlist      → next()                   (no Supabase call)
  if path is a static asset     → next()
  otherwise                     → 308 to https://app.goofyscoops.com{path}{search}
else if host is app.goofyscoops.com and path starts with /site
                                → 308 to https://goofyscoops.com{rest of path}
else
  → updateSession(request)      (unchanged)
```

- **Forward unknown paths to the app.** Old links such as `goofyscoops.com/join?token=…` reach the app today through the Vercel redirect. They must keep working.
- **Skip Supabase on the site host.** The site makes no auth or database calls. The `/site` rewrite never reaches `updateSession`, so it can't bounce people to `/login`.
- **Previews.** On Vercel preview deployments (`*.vercel.app`) and locally, `/site`, `/site/privacy` and `/site/support` are served directly, so the site can be checked before launch. Locally you can also add `site.localhost` to `MARKETING_HOSTS` and open `http://site.localhost:3000`.
- **Static files.** The current matcher already skips `/_next/static`, images and `favicon.ico`. Keep that.
- **The legacy domain.** Leave the `goofyscoops.varunrajan.com` redirect in `next.config.ts` alone.

### Service worker

`public/sw.js` stays on the app host only. Only the `(app)` layout registers it, so it never installs on `goofyscoops.com`. That matters: the site must not cache `/`. No change to `sw.js`.

### Signed-in flag

The app's Supabase session lives in host-only cookies on `app.goofyscoops.com`, which the site can't read. So in `src/lib/supabase/middleware.ts`, after `getUser()`:

- **There's a user** and the request host ends with `goofyscoops.com`: set `gs_signed_in=1`, with `Domain=.goofyscoops.com; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=2592000` (30 days). Skip the write when it's already set.
- **There's no user** and `gs_signed_in` is present: delete it, with the same domain and path.
- **Never put anything secret in it:** no token, no user id, no email.
- **Sign out.** The app has no sign-out handler today (`grep signOut` finds nothing). When one is added, it must clear the cookie too.

The site's header is a server component. It reads `cookies().get("gs_signed_in")` and renders **Sign in** or **Open**. That makes the three pages render dynamically, which is fine at this size. A stale flag (an expired session that still shows "Open") is acceptable: the app sends them to `/login`.

---

## Waitlist

### Table: new migration `supabase/migrations/<timestamp>_app_waitlist.sql`

```sql
-- App waitlist: emails of people who want the native apps.
-- See specs/marketing-site.md ("Waitlist").

create table public.app_waitlist (
  id          uuid primary key default gen_random_uuid(),
  email       text not null,
  created_at  timestamptz not null default now(),
  source      text not null default 'site'
);

create unique index app_waitlist_email_key on public.app_waitlist (lower(email));

alter table public.app_waitlist enable row level security;
-- No policies: browsers can neither read nor write this table.
-- The /api/waitlist route handler writes with the service-role key.
```

### Route handler: `src/app/api/waitlist/route.ts`

- **Request:** `POST` with JSON `{ email, company }`. `company` is a hidden honeypot field.
- **Responses:**
  - honeypot filled → `200 { ok: true }`, and nothing is stored;
  - email trimmed, longer than 254 characters, or not matching `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$` → `400 { error: "invalid_email" }`;
  - otherwise lower-case it and insert with `on conflict do nothing` → `200 { ok: true }`, **whether or not it was new**, so the response never reveals who has signed up;
  - database error → `500 { error: "server_error" }`.
- **Server-only:** it uses `SUPABASE_SERVICE_ROLE_KEY` (new env var, set in Vercel, never `NEXT_PUBLIC_`) and a server-only Supabase client. It never imports the browser client.
- **Rate limiting:** none in v1. Note it as a follow-up if spam shows up.

### Client behaviour

The states and their markup are in the handoff (default, submitting, success, already on the list, invalid).

- Validate on submit, not on each keystroke.
- A 400 shows the invalid state.
- A 500, or a network failure, shows the **network error** state. It isn't designed yet; see the handoff's Proposal.

---

## Accessibility, SEO and performance

- **Accessibility:** WCAG 2.1 AA. The colour rules and the checklist are in the handoff (§ Colour and contrast, § Accessibility).
- **Zoom:** allowed. The site layout must not copy the app's viewport.
- **Metadata:**
  - each page gets its own `<title>` and description;
  - `/privacy` and `/support` are indexable;
  - an OG image is a follow-up (an open item, not part of this build).
- **Images:**
  - use `next/image` for the dog avatar and, later, the hero screenshot;
  - the screenshot slot needs `sizes` set for 300 px wide.
- **Scripts:** framer-motion isn't needed on the site. Don't import it into site components.

---

## PR plan

Small PRs, each one deployable:

1. **Route groups and host routing.**
   - Move the app routes into `(app)/`.
   - Add the empty `(site)` layout, the `/site` placeholder page, and the middleware host check.
   - Nothing visible changes on `app.goofyscoops.com`.
   - The Vercel redirect is still on, so nothing changes on `goofyscoops.com` either.
2. **Site pages.** Build `/`, `/privacy` and `/support` from the handoff, with the About links hidden.
3. **Waitlist.** The migration, the route handler and the form states.
4. **Signed-in flag.** Set and clear the cookie in `updateSession`, and make the header switch between Sign in and Open.

Go-live (steps 22–25 of the [launch checklist](./marketing-site-launch-checklist.md)) happens after PR 4, and isn't code.

## Acceptance checks

- [ ] `app.goofyscoops.com` behaves exactly as before: log in, dashboard, `/join` invite links, offline page, service worker.
- [ ] On a preview deployment, `/site`, `/site/privacy` and `/site/support` match the mockups at 375 and 1280.
- [ ] Nothing scrolls sideways at 320 px, and pinch-zoom works.
- [ ] Hero CTA → `/signup` on the app host. Sign in → `/login`. After signing in on the app, the site's header shows **Open**.
- [ ] Waitlist:
  - [ ] a new email → success;
  - [ ] the same email again → identical success;
  - [ ] `sam@example` → invalid state;
  - [ ] the honeypot filled → success shown, nothing stored;
  - [ ] the row appears in `app_waitlist`.
- [ ] No About links anywhere.
- [ ] Keyboard only: every control can be reached, and the focus ring is visible.
- [ ] After go-live: `goofyscoops.com/join?token=x` lands on `app.goofyscoops.com/join?token=x`.

## Open items

These come from the [launch checklist](./marketing-site-launch-checklist.md):

- Fill every `[bracket]` on Privacy and Support before go-live. The handoff lists them.
- Write the founder note.
- Capture the hero screenshot (1179 × 2556). Until it exists, ship the coded phone mock from the board, without the "Screenshot slot" sticker and the dashed outline.
- Make the 6 install-step illustrations (4:3). These can follow in a later PR. Until then, leave the illustration area out of each step card; never ship the dashed placeholder boxes.
