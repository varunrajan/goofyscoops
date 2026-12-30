# Marketing site — Design Handoff

**Source:** Claude Design canvas "GoofyScoops marketing site", exported 2026-12-30
**For:** PRs 2–4 of [`specs/marketing-site.md`](./marketing-site.md)
**Screenshots:** [`docs/design/img/marketing-site/`](../docs/design/img/marketing-site/)
**Board source:** [`docs/design/marketing-site/`](../docs/design/marketing-site/), the markup each frame is drawn from. Read it for exact copy and values; don't copy its structure.

Everything here is read from the board's markup, not estimated from screenshots. Where the board is silent, the gap is marked **Not in design** and a proposal is given for sign-off. Build nothing marked **Proposal** until it is approved.

---

## Screenshots

| File | What it shows |
|---|---|
| [`01-landing-1280.png`](../docs/design/img/marketing-site/01-landing-1280.png) | `/` at 1280 |
| [`02-landing-375.png`](../docs/design/img/marketing-site/02-landing-375.png) | `/` at 375 |
| [`03-privacy-1280.png`](../docs/design/img/marketing-site/03-privacy-1280.png) / [`04-privacy-375.png`](../docs/design/img/marketing-site/04-privacy-375.png) | `/privacy` |
| [`05-support-1280.png`](../docs/design/img/marketing-site/05-support-1280.png) / [`06-support-375.png`](../docs/design/img/marketing-site/06-support-375.png) | `/support` |
| [`07-waitlist-states-375.png`](../docs/design/img/marketing-site/07-waitlist-states-375.png) | The five waitlist form states at 375 |
| [`08-header-states.png`](../docs/design/img/marketing-site/08-header-states.png) | Header signed out, signed in, and on the About page (About isn't in this release) |
| [`09-install-guide-android.png`](../docs/design/img/marketing-site/09-install-guide-android.png) | The install guide with Android picked |

### Where the board and the build differ

- **About links:** every frame shows About links. Leave them out in this release (see the parent spec).
- **Canvas markers:** the "Screenshot slot" sticker, the dashed outline in the phone, and the "Draft copy · edit me" sticker are canvas markers. Don't build them.
- **Illustration slots:** the dashed install-step slots are placeholders. Until the illustrations exist, leave the slot out of the step card.
- **Brackets:** `[brackets]` highlighted in yellow are copy still to be written. Don't ship `<mark>`, and don't ship a bracket. The [Copy](#copy) section lists each one.
- **Sample dog:** the phone mock's dog is called "Biscuit". Use the real screenshot when it exists.
- **Email wrapping:** the board breaks long emails with `word-break: break-all`, which splits them mid-word ("sam@example.co / m"). Use `overflow-wrap: anywhere` instead.
- **Classes:** the board styles buttons with the design system's `gs-btn` class. Build them with Tailwind, using the values here.

---

## Layout

**Fluid, mobile first.** There are no breakpoints in the design. Rows use `flex-wrap` with a flex-basis, and grids use `repeat(auto-fit, minmax(…, 1fr))`, so each page reflows on its own. Check it at 320, 375, 768 and 1280.

| Thing | Value |
|---|---|
| Content width | `max-w-[1120px] mx-auto`. Privacy, Support and the founder note use `max-w-[760px]` |
| Side padding | `px-[clamp(20px,5vw,40px)]`: 20 at 375, 40 at 1280 |
| Section padding | `py-[clamp(56px,7vw,88px)]`: 56 at 375, 88 at 1280 |
| First section top | `pt-[clamp(24px,3.5vw,40px)]` |
| Waitlist section bottom | `pb-[clamp(40px,4.5vw,56px)]` |
| Section bands | The "What it does" and install sections sit on a cream band (`bg-goofy-cream`) with rounded top corners, `rounded-t-[clamp(32px,5vw,56px)]` |
| Stack gaps | 12, 20 and 24 px inside a block; `clamp(28px,4vw,40px)` from title to content |
| Card and grid gap | 20 px |
| Card padding | 24 px for feature and step cards; `clamp(20px,3vw,28px)` on text pages |
| Radii | Cards `rounded-3xl` (24) · inner panels and illustration slots `rounded-2xl` (16) · inputs and error box `rounded-xl` (12) · buttons, pills, chips, avatars `rounded-full` |
| Anchor targets | `scroll-mt-20` (80 px), so the sticky header doesn't cover `#install` or the privacy sections |
| Touch targets | Every link and button is at least 48 px tall. The primary button is 60 px |

## Design tokens

Existing tokens, plus four new ones. **Add the new ones to `globals.css`, and document them in `docs/design-system/README.md`.**

| Token | Value | Usage |
|---|---|---|
| `bg-background` | #F5D6C0 | Page |
| `bg-goofy-cream` | #FCF6EC | Section bands, FAQ and on-this-page panels |
| `bg-white` | #FFFFFF | Cards |
| `border-[#E8DCC8]` | #E8DCC8 | Card borders |
| `bg-goofy-teal` | #00A896 | Primary button fill, number rings, icon rings. **Never as text** |
| `bg-goofy-yellow` | #FFD166 | Eyebrow pills, selected install tab, success check, "Open" pill |
| `text-foreground` | #3D3D3D | All main text, button labels, footer background |
| **new** `--muted` → `text-goofy-muted` | #5C5249 | Secondary text. It replaces `text-foreground/60`, which fails contrast |
| **new** `--line-strong` → `border-goofy-line-strong` | #8A7A6B | Input border at rest, illustration-slot dashes. It replaces `border-goofy-teal/20` |
| **new** `--error` → `text-goofy-error` | #B42318 | Error text, the invalid input border. It replaces `#DC2626` |
| **new** `--error-bg` → `bg-goofy-error-bg` | #FEF2F2 | The error box |

**Font:** Geist, through `next/font`, as the app uses. No new font.

### Colour and contrast (WCAG AA)

| Pair | Ratio | Rule |
|---|---|---|
| White on teal | 2.98 ✗ | Never |
| #3D3D3D on teal | 3.64 | Button labels only, at **20 px bold** (AA large text needs at least 18.7 px bold) |
| #3D3D3D on peach, cream, white | 7.9, 10.1, 10.9 | All body text |
| #3D3D3D on yellow | 7.5 | Pills, the selected tab, the success panel |
| #5C5249 on peach, cream | 5.5, 7.1 | Secondary text |
| Teal as text | 2.2–3.0 ✗ | Never. Teal is for fills, rings and icon circles |
| #8A7A6B border on white | 4.1 | Input border |
| #B42318 on #FEF2F2 | 6.0 | Error |
| #FCF6EC on #3D3D3D | 10.1 | Footer |

The app's existing primary buttons use white text on teal. Leave the app alone in this work, but note it as a follow-up.

## Type

| Style | Size | Weight · tracking · line height |
|---|---|---|
| Hero name (h1, "GoofyScoops") | `clamp(2.75rem, 1.9rem + 4vw, 4.75rem)`: 44 → 76 | 800 · −0.035em · 1 |
| Page title (h1, Privacy and Support) | `clamp(2.25rem, 1.6rem + 3vw, 3.5rem)` | 800 · −0.03em · 1.05 |
| Section title (h2) | `clamp(1.875rem, 1.4rem + 2vw, 2.75rem)`: 30 → 44 | 800 · −0.025em · 1.1 |
| Waitlist title (h2) | `clamp(1.625rem, 1.3rem + 1.5vw, 2.25rem)` | 800 · −0.025em · 1.15 |
| Pitch and lead | `clamp(1.25rem, 1.1rem + 0.7vw, 1.625rem)` | 600 · 1.3 |
| Text-page lead | `clamp(1.125rem, 1.05rem + 0.4vw, 1.3125rem)` | 500 · 1.5 |
| Card title (h3) | 20 px | 700 · 1.25 |
| Body | 17 px (`text-[1.0625rem]`) | 400 · 1.6 (1.65 on text pages) |
| Small and helper | 15 px | 400–600 |
| Eyebrow pill | 12 px, uppercase, `bg-goofy-yellow`, `px-3.5 py-1.5` | 800 · 0.1em |
| Primary button | 20 px | 700 |
| Wordmark (header) | `clamp(1.0625rem, 0.95rem + 0.6vw, 1.375rem)` | 800 · −0.03em |

Body text never goes below 15 px.

## Components

New components go in `src/components/site/`. They are server components unless marked as client.

| Component | Props | Notes |
|---|---|---|
| `SiteHeader` | `signedIn: boolean`, `showAbout = false`, `current?: 'about'` | `sticky top-0 z-50`, 64 px tall at 375 and 72 px at 1280. Background `bg-background/95 backdrop-blur-md`, with a 1 px bottom border of `#3D3D3D` at 12%. Avatar (40–44 px, white circle) plus wordmark → `/`. On the right, an outlined **Sign in** pill (2 px #3D3D3D border, `min-h-11`) → `/login` on the app host. When `signedIn`, show a yellow-filled **Open ↗** pill instead → `https://app.goofyscoops.com/`, with `aria-label="Open GoofyScoops"` |
| `SiteFooter` | `showAbout = false` | `bg-foreground text-goofy-cream`, rounded top corners like the bands. Brand line "The shared dog-care tracker for your household. Free to use." Links: Privacy · Support · Sign in, each underlined and `min-h-12`. Under a hairline: "© 2026 GoofyScoops" |
| `Eyebrow` | `children` | The yellow pill. Rendered as `<p>` |
| `PrimaryButton` | `href`, `children` | An `<a>` styled as a button: `bg-goofy-teal text-foreground text-xl font-bold rounded-full min-h-15 w-full max-w-[380px] shadow-md`. Hover `bg-[#009183]`, active `scale-[0.98]` |
| `PhoneFrame` | `children` | 300 × 620, `bg-foreground`, 12 px padding, radii 48/38, `rotate-[-2deg]` (none under reduced motion). The child is the screenshot `next/image`, `object-cover object-top`, or the coded mock until it exists |
| `HouseholdDiagram` | none | Decorative, `aria-hidden`. A 280 × 260 box. The dog (96 px) sits in the centre at (140, 130). Chips (64 px, 3 px #3D3D3D border) are centred at You (36, 102), Partner (244, 158), Kids (188, 36) and Sitter (92, 224). Dashed 3 px lines run from the centre to each chip. Exact positions and rotations are in `Main.dc.html` |
| `FeatureCard` | `icon`, `title`, `children` | White card. A 48 px icon ring (3 px teal border, #3D3D3D Lucide icon at 22 px), then the h3, then muted body |
| `InstallGuide` | `initial = 'iphone'` · **client** | The segmented toggle (see below) plus 3 `StepCard`s in `grid-cols-[repeat(auto-fit,minmax(250px,1fr))] gap-5` |
| `StepCard` | `n`, `title`, `body`, `illustration?` | White card. The illustration (4:3, `rounded-2xl`) shows only when it's passed. A 40 px numbered ring (3 px teal), the h3 with a visually hidden "Step n: ", then muted body |
| `WaitlistForm` | none · **client** | See [Waitlist](#waitlist) |
| `FounderNote` | `children` | A 3 px dashed #3D3D3D card, `rounded-3xl`, holding a 64 px avatar, the "Why this exists" eyebrow as an h2, the quote at the lead size, and the signature. No "Read Penny's story" link in this release |
| `FaqItem` | `question`, `children`, `defaultOpen?` | Native `<details>`/`<summary>`. The summary is `min-h-16`, 18 px bold, with a chevron that rotates 180° when open. Hide the native marker |
| `PolicySection` | `id`, `n`, `title`, `children` | A white card with an h2 ("1. What we collect") and `scroll-mt-20` |

## `/` — Landing

In order. The screenshots are [`01`](../docs/design/img/marketing-site/01-landing-1280.png) and [`02`](../docs/design/img/marketing-site/02-landing-375.png).

1. **Hero.** A `flex-wrap` row: the text column (`flex-[1_1_440px]`) and the phone column (`flex-[1_1_320px]`). They sit side by side at 1280 and stack at 375.
   - Eyebrow "Free for the whole household".
   - The h1 "GoofyScoops".
   - The pitch: "The shared tracker for your dog's food, meds and potty breaks."
   - Body (muted, max 520 px): "Everyone in your house taps the same list, so nobody double-feeds the dog and nobody forgets the flea and tick meds."
   - The `PrimaryButton` "Start tracking. It's free" → `https://app.goofyscoops.com/signup`.
   - **No sign-in link here.** It was removed on purpose.
   - The caption under the phone ("Placeholder UI…") is a canvas note. Don't build it.
2. **What it does.** On the cream band.
   - Eyebrow "What it does", h2 "One dog, a few people, zero guesswork".
   - The lead card: a yellow card holding the h3 "Everyone in sync, live", its body and the `HouseholdDiagram`, in a `flex-wrap` row.
   - Then 3 `FeatureCard`s in `grid-cols-[repeat(auto-fit,minmax(240px,1fr))]`:
     - "A tap per scoop", icon `CirclePlus`;
     - "Supplements and meds, dose by dose", icon `Pill`;
     - "Potty breaks, logged", icon `Clock`.
   - Then two white pill chips: "Look back at any past day" (icon `Calendar`) and "Works offline once it's on your home screen" (icon `WifiOff`).
3. **Add it to your home screen.** Cream band, `id="install"`.
   - Eyebrow "No app store needed", h2, the lead, then `InstallGuide`.
4. **Waitlist.** `WaitlistForm`, inside the 1120 container.
5. **Founder note.** `FounderNote`, inside the 760 container.
6. `SiteFooter`.

### Install toggle

- **Markup:** a `role="group"` with `aria-label="Choose your phone"`, holding two `<button>`s with `aria-pressed`. Each is `min-h-12 min-w-[120px]`.
- **Selected:** `bg-goofy-yellow font-extrabold`.
- **Not selected:** transparent, `font-medium`.
- **Wrapper:** white, with a 2 px #3D3D3D border, `rounded-full`, `p-1`.
- **Steps:** the list is an `<ol>` with `aria-live="polite"`.

| | iPhone | Android |
|---|---|---|
| 1 | **Open it in Safari** · Go to app.goofyscoops.com in Safari. It has to be Safari for this bit. | **Open it in Chrome** · Go to app.goofyscoops.com in Chrome. |
| 2 | **Tap Share** · Tap the Share button, the square with an arrow pointing up. Don't see it? Tap ··· first. | **Tap the ⋮ menu** · It's the three dots in the top-right corner of Chrome. |
| 3 | **Add to Home Screen** · Scroll down, tap Add to Home Screen, then Add. Look for the dog on your home screen. | **Tap Install app** · Tap Install app (on some phones it says Add to Home screen), then confirm. |

**Proposal: default by device.** Pick the tab from the user agent: Android → Android, everything else → iPhone. **Not in design.**

## Waitlist

A white card holding a `flex-wrap` row. On the left: eyebrow "Coming later", h2 "Want the iPhone and Android apps?", and muted "We'll email you when they launch." On the right, the form. The screenshot is [`07`](../docs/design/img/marketing-site/07-waitlist-states-375.png).

| State | What shows |
|---|---|
| Default | The label "Email" (16 px bold), then the input: `type="email" autoComplete="email" inputMode="email"`, placeholder `good-boy@example.com`, `min-h-14`, 2 px `border-goofy-line-strong`, `rounded-xl`. Then the button "Notify me" (`PrimaryButton` styles, full width, 60 px), and the note (15 px muted): "We'll only use your email to tell you when the apps launch. That's it." |
| Submitting | The button is disabled, with a spinner icon and "Adding you…", at 85% opacity. `aria-busy="true"` on the form. Repeat taps are ignored |
| Success | The form is replaced by a `role="status"` panel, `bg-goofy-yellow/20 rounded-2xl p-6`, holding a 56 px yellow circle with a check, the h3 "You're on the list" (24 px, 800), and "We'll email **{email}** when the iPhone and Android apps launch. Until then, the web app has you covered." Then a text button "Use a different email", which resets the form |
| Already on the list | **Identical to Success.** The API returns 200 for both |
| Invalid | The input border turns `border-goofy-error` with `aria-invalid="true"`. Under the input, a `role="alert"` box (`bg-goofy-error-bg text-goofy-error rounded-xl`, 15 px, 600) with an alert icon: "That email doesn't look quite right. Check for a typo?" The input's `aria-describedby` lists the error and the note. The error clears as soon as they type |

- **Validation:** check the format on submit. A 400 from the API shows the invalid state.
- **Honeypot:** add the hidden `company` field, `tabIndex={-1}`, `autoComplete="off"`, visually hidden, labelled "Leave this empty".
- **Network error — Not in design.** **Proposal:** reuse the invalid box styling, with the text "Something went wrong. Try again?" and the input still filled.

## `/privacy`

The screenshots are [`03`](../docs/design/img/marketing-site/03-privacy-1280.png) and [`04`](../docs/design/img/marketing-site/04-privacy-375.png). In a 760 container:

1. Eyebrow "Privacy", h1 "Privacy, in plain words", the lead, and "Last updated [date]".
2. The draft banner: a dashed white box. **It's for review only. Remove it when the copy is final.**
3. An "On this page" nav: a cream panel holding an `<ol>` of 8 anchor links, laid out as `grid-cols-[repeat(auto-fit,minmax(220px,1fr))]`.
4. 8 `PolicySection`s, 12 px apart:
   - What we collect
   - How we use it
   - Who can see it
   - Where it's stored
   - The app waitlist
   - Cookies
   - Deleting your data
   - Changes and questions

The copy is in `docs/design/marketing-site/Privacy.dc.html`.

## `/support`

The screenshots are [`05`](../docs/design/img/marketing-site/05-support-1280.png) and [`06`](../docs/design/img/marketing-site/06-support-375.png).

1. Eyebrow "Support", h1 "How can we help?", and the lead.
2. The email card: a white `flex-wrap` row holding a 56 px yellow mail-icon circle, "Email support" with the address and reply time, and a `PrimaryButton` "Write to us" → `mailto:support@goofyscoops.com`, at `max-w-[280px]`.
3. The h2 "Common questions", then 5 `FaqItem`s, the first open:
   - How do I invite someone to my household?
   - How do I put GoofyScoops on my home screen? (it links to `#install`)
   - How do I delete my account?
   - Does it cost anything?
   - Is there an iPhone or Android app?
4. A cream band, `id="install"`, holding the h2 "Add it to your home screen", the lead, and `InstallGuide`.

**Waitlist link:** "Join the waitlist" in the last FAQ links to `/#waitlist`, so give the waitlist section `id="waitlist"`.

## Copy

All copy is in the board source, verbatim. These brackets must be filled before launch:

| Where | Placeholder |
|---|---|
| Privacy, header | `[date]` |
| Privacy §1 | `[and name, if you add one]` |
| Privacy §2 | `[and for important account messages]` |
| Privacy §3 | `[Say whether links expire or can be turned off.]` |
| Privacy §4 | `[list your hosting and database providers and their regions]` |
| Privacy §5 | `[delete it / keep it until you unsubscribe]` |
| Privacy §6 | `[No analytics or tracking cookies / list any analytics you use.]` |
| Privacy §7 | `[within 30 days]`, `[Say what happens to shared household logs when one member leaves.]` |
| Privacy §8 | `[or by email]` |
| Support, email card | `[a day or two]` |
| Support, invite FAQ | `[Household settings]`, `[Copy invite link]`: the real in-app path |
| Support, delete FAQ | `[within 30 days]` |
| Founder note | The quote and `[Your name]` |

Until a bracket is filled, build it as a `TODO(copy)` comment beside the draft sentence. Don't ship a bracket.

## Accessibility

- **Headings:** one h1 per page; sections use h2 and cards use h3.
- **Focus:** `focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-foreground` on links, buttons, inputs and summaries.
- **Zoom:** allowed. See the parent spec.
- **Decorative art:** SVG icons, the household diagram and the avatar next to the wordmark get `aria-hidden` or empty alt.
- **Placeholders:** placeholder text is a hint only; the label carries the meaning. Placeholder colour: `placeholder:text-goofy-muted`.
- **Reduced motion:** under `prefers-reduced-motion`, no phone rotation, no button scale, no smooth scroll.
- **Width:** nothing scrolls sideways at 320 px.

## Motion

None beyond `active:scale-[0.98]` on buttons and the FAQ chevron rotating (150 ms). Don't use framer-motion on the site.
