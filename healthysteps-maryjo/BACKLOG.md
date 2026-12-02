# Healthy Steps demo — backlog

## Where we are (2026-12-02)
- **Live:** https://demos.parnellprojects.com/healthysteps/ (the one-pager) and
  https://demos.parnellprojects.com/healthysteps/edit/ (editing-screens mockup, live 2026-12-02 after
  fixing the Cloudflare GitHub connection; see PLAYBOOK §9). The mockup is a static practice copy. Edits
  are saved in the viewer's own browser, never on the server.
- **In design:** Phase 4, a faster sign-up and pay flow with a class schedule. Mary Jo says the current
  checkout has too many screens. Waiting on Bill's answers to the design questions below.
- **No test suite:** this project is static HTML, so there's no pytest. Verification is a headless-Chrome
  run (see PLAYBOOK.md → "Verifying without the Chrome extension").
- **Bill's side:**
  1. Push `main`. That deploys /healthysteps/edit/ through the Cloudflare Worker.
  2. Open https://demos.parnellprojects.com/healthysteps/edit/ on the iPhone and tap through it.
  3. Send it to Mary Jo: "practice copy, change anything, your site won't change."
  4. Still open from before: the phone/email anti-scrape decision (Phase 2), Facebook photos, BRIEF.md questions.
- **Contract scan** is local only at `healthysteps-maryjo/reference/` (gitignored). The summary is in DESIGN.md.
- **Next task:** Phase 3, once Mary Jo has replied about the mockup. Bill decides between Django+Railway
  (she edits it herself) and keeping it static (Bill makes the changes), and sets a price against her
  current $200/quarter. If Django: `/brainstorm` the data model first.

## Phase 1: Demo
- [x] Pull copy, classes, testimonials, photos from healthysteps-maryjo.com
- [x] Build and publish the one-pager (no newsletter, no blog)
- [x] Check at 375px (fixed stretched photos; everything else fits)
- [x] Move to `public/healthysteps/` for demos.parnellprojects.com
- [x] Bill: push + Cloudflare setup; live URL confirmed working (2026-11-25)
- [ ] Bill/Mary Jo review → cosmetic iteration; answer open questions in BRIEF.md

## Phase 2: Contact details and real photos
- [ ] **Decide (Bill/Mary Jo): protect the phone number and email from scrapers?** Mary Jo worries the
  listed number invites spam. Advice given 2026-11-25: the number is already public (old site footer
  `tel:` link, contact page, CARD/Enloe materials), and most spam calls come from data brokers and
  robo-dialers, not site scraping. Her older students call to sign up, so keep it visible. Options:
  1. *Recommended:* JS assembles the number and email at load (no plain digits or address in the HTML).
     Looks and taps the same; stops cheap scrapers, not headless browsers. ~15 min, free.
  2. "Show phone number" button. Bots rarely click, but adds a step for older users.
  3. Google Voice number forwarding to her cell. Strongest (spam filtering, swappable), but she sets
     it up and her current number is already in CARD/Enloe materials.
  Rejected: number as an image (no tap-to-call, not accessible); contact form (bots, no backend).
- [ ] If option 1: apply it to every `tel:`/`mailto:` for her number and email in `public/healthysteps/index.html`
  (header, class cards, contact cards). Leave Enloe's 530-332-3856 alone; it's theirs.
- [ ] Swap gallery (and maybe hero) for recent Facebook photos once we have them

## Phase 3: Let Mary Jo edit her own site
Her WordPress maintenance contract is in `reference/` (local only, gitignored); the item-by-item replacement is in DESIGN.md.
- [x] Mock up the editing screens: `public/healthysteps/edit/` (2026-12-01)
- [ ] Bill: push, then send Mary Jo https://demos.parnellprojects.com/healthysteps/edit/ (tell her it's a
  practice copy: she can tap around and change anything, and her site won't change)
- [ ] Get her feedback: does this cover what she changes today? Anything missing (class descriptions? bio?)
- [ ] **Decide (Bill):** build it for real as Django + Postgres on Railway (dragon's `/backend` pattern,
  magic-link sign-in from bocce-app) vs. keep it static and Bill makes changes. Django is ~$5/mo on Railway.
  Then decide price/support against her current $200/quarter.
- [ ] If Django: `/brainstorm` the data model (Class, ClassDate, Notice, Photo, Quote, SiteContact), then phase it.
  Run `/security-review` before launch (public sign-in form).

## Phase 4: Faster sign-up and payment, with a class schedule
**Her current flow (WooCommerce, 2026-12-02):** Shop page → pick an option tab → Add to cart → Cart →
Checkout form → pay (or "send a check") → a *separate* release form → wait for a confirmation email
→ wait for the Zoom code. That's 6+ screens, then two waits. Mary Jo: "too many screens."

**Payment research (2026-12-02):** keep Stripe. At her volume (1 monthly student at $50, $12
drop-ins) Stripe costs about $2.10/mo, and every alternative costs more. Class platforms with Zoom
links and memberships: Bookwhen Standard $29/mo, Acuity Standard $27–34/mo, Punchpass $99 for
memberships. Square, PayPal/Venmo and Arketa/Momence (with a 3–5% cut) aren't better. Mindbody and
WellnessLiving are overkill. Look again at Bookwhen or Acuity at ~10 students. Switching would make
her current subscriber re-enter a card, which is a real risk with older students. Keep phone/check as
an option.
- [ ] **Decide (Bill/Mary Jo), asked 2026-12-02:**
  1. Drop-ins pick a date, and monthly students get one standing link with no date to pick? (recommended) Or does everyone book each class?
  2. Release form: an "I agree" checkbox in the sign-up form (recommended), or keep it as a separate form? Mary Jo should OK the wording.
  3. Zoom link: shown on the "You're in" screen and emailed (recommended), or Mary Jo still sends it by hand?
  4. Where it lives: schedule section on the one-pager + a new `public/healthysteps/join/` practice page whose dates come from the `edit/` mockup (recommended)?
- [ ] Build the demo flow (static practice copy, like `edit/`)
- [ ] Check at 375px, then Bill reviews on the iPhone, then send to Mary Jo
- [ ] For real: Stripe Checkout + webhook in the Django build (Phase 3), Zoom link emailed by Resend

## Facebook photo options
1. **She sends them** (text/email/shared Google Photos album). Fastest, best quality, no tech. Recommended for the demo.
2. **Bill grabs them in his own browser** from her page's Photos tab (needs the Chrome extension connected). Fine for a demo; fbcdn URLs expire, so download and host copies.
3. **Live feed on the real site**: Facebook Page Plugin embed (shows recent posts; heavy, cookie banner, looks like Facebook), or Graph API with a Page token she grants (auto-pulls photos; needs a Meta app + token refresh — overkill unless she posts constantly).

## Log
- **2026-12-01**: Got Mary Jo's old vendor contract (Studio Nine, $200/quarter WordPress upkeep). Saved it to `reference/` and listed what replaces each item in DESIGN.md. Built the editing screens mockup at `public/healthysteps/edit/` (classes and dates, notice, photos, quotes, contact). Checked at 375px in headless Chrome because the Chrome extension wasn't connected. Then ran `/code-review` and fixed all 10 findings: sample dates now come from today's date, Undo for photo removal, quote edits thrown away on Cancel, messages when storage is full or a photo can't be opened, the sign-in screen shows the email she typed, 56px taps and 18px text, no inline styles. The contract PDF was taken out of git before any push.
- **2026-11-25**: Site confirmed live at demos.parnellprojects.com. Discussed phone-spam concern; options written into Phase 2, decision pending.
- **2026-11-24**: Moved page to `public/healthysteps/`, made it a standalone HTML doc, fixed photos stretching tall on phones (`height:auto`). Photos now committed.
- **2026-11-23**: Scraped site, built and published v1. Facebook blocks scripted fetches (HTTP 400), Chrome extension not connected, so FB photos are pending.
