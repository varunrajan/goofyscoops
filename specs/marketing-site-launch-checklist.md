# goofyscoops.com launch checklist

Shipping now: `/`, `/privacy`, `/support`. Not shipping yet: `/about` (Penny's page).
Spec: [`marketing-site.md`](./marketing-site.md) · Handoff: [`marketing-site-handoff.md`](./marketing-site-handoff.md) · Prompts: [`marketing-site-cursor-prompt.md`](./marketing-site-cursor-prompt.md)
Design canvas: https://claude.ai/code/artifact/ae361d15-b89c-4263-ae48-70b528f54b43

Who does it:
- **You**: needs your sign-in, your call, or your words.
- **Claude**: Claude can do it with the connected tools, after you say yes to that step.
- **Either**: you can do it yourself, or Claude can do it in your Chrome while you watch.

Current setup (checked 30 Dec 2026):
- DNS for goofyscoops.com is at Spaceship. `@`, `www` and `app` all point at Vercel.
- The redirect from goofyscoops.com and www to app.goofyscoops.com is set in the Vercel project `goofyscoops`, not in Spaceship. It's a 307.
- Email: Google Workspace's setup added the verification TXT, MX `smtp.google.com`, SPF and DKIM (`google._domainkey`) itself. Claude added DMARC `v=DMARC1; p=none;`. The Vercel records are untouched.
- varun@goofyscoops.com and support@goofyscoops.com both deliver to the varun@varunrajan.com inbox.

---

## Phase 1: Email for goofyscoops.com

- [x] 1–5. Domain added to Google Workspace, verified, MX added, Gmail active (30 Dec).
- [x] 6. support@goofyscoops.com and varun@goofyscoops.com exist.
- [ ] 7. **DKIM** (Either). In the Admin console, open Apps → Google Workspace → Gmail → Authenticate email → goofyscoops.com, and check it says it's authenticating. If not, click **Start authentication**.
- [x] 8. SPF (automatic) and DMARC `p=none` (Claude). Optional later: add `rua=` reports, then tighten to `p=quarantine`.
- [ ] 9. **Replying as support@** (You). Gmail → Settings → Accounts → Send mail as → support@goofyscoops.com.
- [x] 10. Internal test passed (30 Dec). Both addresses received a test from varun@varunrajan.com.
- [ ] 10b. **Outside test** (You). Send from a personal Gmail or a phone to support@goofyscoops.com.
- [ ] *Optional:* add SPF, DKIM and DMARC for varunrajan.com and pushpullpodcast.com (Claude for DNS, Either for DKIM).

## Phase 2: Decisions and copy (you)

- [x] 11. Sign-up and sign-in links: `/signup` and `/login` already exist in the app (spec D2).
- [ ] 12. **Where waitlist emails go.** The default is a Supabase table `app_waitlist` behind `/api/waitlist` (spec D3). Confirm it, or change it before PR 3. Also decide what happens to the emails after launch.
- [ ] 13. **Where the site lives.** The default is the same Vercel project, routed by host (spec D1). Confirm it, or change it before PR 1.
- [ ] 14. **Copy:** the founder note, and every bracket in the handoff's Copy table.
- [ ] 15. **Images:** the hero screenshot (1179 × 2556) and 6 install-step illustrations (4:3). These can follow later: the coded phone mock ships until then, and the steps ship without illustrations.

## Phase 3: Spec and branch (Claude)

- [x] 16. Branch `marketing-site`, containing:
  - the spec, handoff, Cursor prompts and this checklist in `specs/`;
  - the screenshots in `docs/design/img/marketing-site/`;
  - the board source in `docs/design/marketing-site/`.
- [x] 17. About hidden in the spec: header, footer, and the "Read Penny's story" link.
- [x] 18. This checklist moved into the branch.

## Phase 4: Build (you, in Cursor)

- [ ] 19. **Run the four prompts** in `marketing-site-cursor-prompt.md`, one PR each, and review them.
  - PR 1: route groups and host routing;
  - PR 2: the pages;
  - PR 3: waitlist storage. It needs `SUPABASE_SERVICE_ROLE_KEY` in Vercel, and the migration run;
  - PR 4: the signed-in flag.
- [ ] 20. **The signed-in flag cookie** is set by the app's middleware. That's PR 4.
- [ ] 21. **Review the preview** (Claude, if you want). Claude compares `/site`, `/site/privacy` and `/site/support` on the Vercel preview against the screenshots, at 375 and 1280.

## Phase 5: Go live

- [ ] 22. **Merge and deploy to production** while the Vercel redirect is still on (You).
- [ ] 23. **Remove the redirect in Vercel** (Claude, with your OK, or you). Remove it on `goofyscoops.com`, and point `www` → `goofyscoops.com` with a 308.
- [ ] 24. **Smoke test** (Claude):
  - `/`, `/privacy` and `/support` load;
  - `app.goofyscoops.com` still works;
  - `goofyscoops.com/join?token=x` forwards to the app;
  - Sign in and Open go to the right places;
  - the waitlist saves an email;
  - mail to support@ arrives.
- [ ] 25. **Send the link** to the 9 households (You).

## Later

- [ ] The About page, once Penny's photos and story are ready. It's designed on the canvas.
- [ ] The network-error state for the waitlist form (a proposal in the handoff).
- [ ] An OG image for link previews in texts.
- [ ] The app's own white-on-teal buttons fail contrast. Fix them separately.
