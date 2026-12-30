# Cursor prompt: marketing site

Paste one prompt per PR into Cursor, on the `marketing-site` branch, in order. Each prompt is self-contained.

---

## Prompt for PR 1: route groups and host routing

```
Read specs/marketing-site.md in full, especially "Architecture". Then read src/app/layout.tsx,
src/middleware.ts, src/lib/supabase/middleware.ts and next.config.ts.

Do only PR 1 from the spec's PR plan:
1. git mv every route and layout.tsx under src/app into src/app/(app)/. Keep globals.css and
   favicon.ico where Next.js needs them, and fix imports. URLs must not change.
2. Add src/app/(site)/layout.tsx as a second root layout, as the spec describes: Geist via next/font,
   globals.css, no manifest, no ServiceWorkerRegistrar, no PetStoreProvider, and a viewport that
   allows zoom.
3. Add a placeholder src/app/(site)/site/page.tsx that says "GoofyScoops site, coming soon".
4. Add the host check to src/middleware.ts, exactly as in the spec's pseudocode. Read the hosts from
   MARKETING_HOSTS, with the spec's default. Serve /site/* directly on preview and local hosts.
   Never call updateSession for a site host.

Don't touch any app screen, sw.js or the legacy-domain redirect. Don't build the real site pages yet.

When you're done, list what you moved and show the new middleware. Then tell me how to check it
locally: app routes unchanged; http://localhost:3000/site shows the placeholder;
http://site.localhost:3000/ shows the placeholder when MARKETING_HOSTS includes site.localhost;
/join?token=x on a site host redirects to app.goofyscoops.com/join?token=x.
```

## Prompt for PR 2: the site pages

```
Read specs/marketing-site.md and specs/marketing-site-handoff.md in full. Look at every screenshot in
docs/design/img/marketing-site/. Use docs/design/marketing-site/*.dc.html for exact copy and values.
That's board markup: read it, don't copy its structure or its gs-* classes.

Build the pages for PR 2: src/app/(site)/site/page.tsx (/), privacy/page.tsx and support/page.tsx,
plus the components the handoff lists, in src/components/site/. Use Tailwind and the existing tokens.
Add the four new tokens (--muted, --line-strong, --error, --error-bg) to globals.css, and document
them in docs/design-system/README.md.

Rules:
- No About links anywhere. SiteHeader and SiteFooter take showAbout=false, and the founder note has
  no "Read Penny's story" link.
- Button labels are #3D3D3D on teal at 20px bold. Never put white text on teal. Teal is never text.
- No canvas markers: no "Screenshot slot" sticker, no dashed outlines, no "Draft copy" sticker,
  no <mark> highlights. Leave the install-step illustration out of each step card.
- Every [bracket] in the copy becomes a TODO(copy) comment beside the draft sentence (see the
  handoff's Copy table). Don't invent the missing facts.
- The hero phone shows the coded mock from Main.dc.html until a real screenshot exists.
- SiteHeader takes signedIn as a prop. Hard-code false in this PR; PR 4 wires it up.
- WaitlistForm: build all the states, but have it POST to /api/waitlist, which PR 3 adds.
  Until then, treat a 404 as the network-error proposal state.
- No framer-motion on the site. Respect prefers-reduced-motion.

Check each page on a preview deploy, at /site, /site/privacy and /site/support, at 320, 375 and
1280. Compare against the screenshots and list every place you differ, and why.
```

## Prompt for PR 3: waitlist storage

```
Read specs/marketing-site.md, section "Waitlist". Look at supabase/migrations/ for the migration
style, and src/lib/supabase/ for the existing clients.

1. Add supabase/migrations/<timestamp>_app_waitlist.sql exactly as the spec shows: RLS on, no
   policies. Don't apply it. Tell me the SQL to run.
2. Add src/lib/supabase/admin.ts: a server-only client that uses SUPABASE_SERVICE_ROLE_KEY.
   Put `import "server-only"` at the top.
3. Add src/app/api/waitlist/route.ts with the exact request and response rules in the spec,
   including the honeypot and the same 200 for new and existing emails.
4. Wire WaitlistForm to it: 200 → success, 400 → invalid, anything else → the network-error state.

Tell me which env var to add in Vercel (production and preview), and give a curl command to test
each response.
```

## Prompt for PR 4: the signed-in flag

```
Read specs/marketing-site.md, section "Signed-in flag".

1. In src/lib/supabase/middleware.ts, after getUser(), set or clear the gs_signed_in cookie exactly
   as the spec says. Only do it when the host ends with goofyscoops.com. It must survive the
   existing redirects, so set it on whatever response is returned.
2. In the site layout, or in SiteHeader as a server component, read cookies().get("gs_signed_in")
   and pass signedIn to SiteHeader.
   - Signed out: "Sign in" → https://app.goofyscoops.com/login.
   - Signed in: a yellow "Open ↗" → https://app.goofyscoops.com/, with aria-label "Open GoofyScoops".
   See docs/design/img/marketing-site/08-header-states.png.
3. If there's any sign-out code, clear the cookie there too.

Never put a token, user id or email in the cookie.
```

---

## After PR 4 (not for Cursor)

Go-live is steps 22–25 of [`specs/marketing-site-launch-checklist.md`](./marketing-site-launch-checklist.md):

1. Deploy to production while the Vercel redirect is still on.
2. Then remove the redirect on `goofyscoops.com`, and point `www` at the apex.
3. Then run the smoke test.
