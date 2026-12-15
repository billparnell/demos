# Healthy Steps demo — backlog

## Where we are (2026-12-15)
- **Mary Jo's "Website changes" email (2026-12-14), done 2026-12-15:** hero label → "Gentle and safe exercise"
  (and the Google description); removed the "What is Healthy Steps? / gift to a mom" section; the 4-point list now
  has the heading "What this class is all about"; `join/` has a third choice "Just this class, FREE" (skips the
  pretend checkout); the recording Yes/No is now her statement "This class is recorded and shared to other class
  members only." Checked at 375px in headless Chrome. **Waiting on Mary Jo:** more detail on the free class (see
  Phase 7); her rewritten release (her own name instead of "Healthy Steps"); her email and web address after she
  meets her business mentor Ronn on Thu 2026-12-17. **Bill: no other Healthy Steps rebrand changes until she says
  exactly what to change.**
- **Zoom sign-up built (2026-12-08):** `public/healthysteps/join/` (built as `release/`, renamed 2026-12-08; the old URL 301s here, checked live 2026-12-09): class choice + details + emergency contact +
  recording yes/no + release → pretend checkout (fake card shown as text) → "You're in!" with the email Mary Jo
  would get. Every Zoom button on the one-pager opens it. Practice copy: nothing sent or charged. Real email sending
  is **parked until the real site** (Bill, 2026-12-08). Test-mode Stripe checkout is tabled. The old `join/` page is deleted.
- **Release text is in (2026-12-06):** Mary Jo's real "Participant Zoom/class Release form" replaced the placeholder
  under the release checkbox, word for word (now `RELEASE` in `public/healthysteps/schedule.js`). Checked at 375px.
- **Mary Jo meeting (2026-12-04):** Bill met with her and she sent "edits for website.docx" (local only, in Bill's
  Downloads). Text-only edits are done (see Log). Everything else she asked for is in **Phase 5** below.
- **Live:** https://demos.parnellprojects.com/healthysteps/ (the one-pager with the Class schedule),
  `/healthysteps/edit/` (editing-screens mockup) and `/healthysteps/join/` (Zoom sign-up with practice checkout). All static practice
  copies. Edits are saved in the viewer's own browser. Shared data and helpers are in `public/healthysteps/schedule.js`.
- **No test suite:** this project is static HTML, so there's no pytest. Verification is a headless-Chrome
  run (see PLAYBOOK.md → "Verifying without the Chrome extension", including the new 500px-minimum gotcha) or
  running `schedule.js` in node with a stub `localStorage`.
- **Bill's side:**
  1. Run `/code-review dc4e5be~1..HEAD` before sending the page to Mary Jo. Everything is already pushed, so a plain
     `/code-review` finds nothing to review (that happened 2026-12-08). `dc4e5be` is the commit that first built the
     page, so the range covers its whole build, the rename and the deleted old `join/`. Then push this wrap commit.
  2. ~~Decide on the release's extra fields~~: done 2026-12-08, all added in `join/`. Send Mary Jo
     https://demos.parnellprojects.com/healthysteps/join/ (practice copy: tap through, nothing is sent or charged).
     Ask her: are the fields right, and is the recording question's wording OK? ("Sometimes a class is recorded and
     shared with the other students in the class." Paraphrased from her paper form, not her exact words.)
  3. Ask Mary Jo: "on the party of" in her release, fix to "part of"?; plus the Phase 5 questions: bio cut off at
     "Key Points" (and OK with third person?); Balance with a Beat still free, and the full venue name; Move and
     Thrive copy no longer mentions cancer, on purpose?; who emails the Zoom link; what "gentle exercise to music"
     means; who updates the rec.us link each session; a rough rebrand timeline.
  4. Still open from before: the phone/email anti-scrape decision (Phase 2).
- **Contract scan** is local only at `healthysteps-maryjo/reference/` (gitignored). The summary is in DESIGN.md.
  Her release PDF is only in Bill's Downloads (`releaseoriginal.docx.pdf`); the text lives in `schedule.js` (`RELEASE`).
- **Next task for a session:** Phase 5 step 1 (make the schedule Zoom-only). It's ready to build, ~1 hr. After that, `/brainstorm` the Django decision (Phase 3) with
  Phase 5's announcements, release record and Facebook import as the driving features.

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
- [ ] Bill: ~~push~~ (done, live 2026-12-02), then send Mary Jo https://demos.parnellprojects.com/healthysteps/edit/ (tell her it's a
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
- [x] **Decided (Bill, 2026-12-02):**
  1. Drop-ins pick a date. Monthly students don't book; they pay once and use one standing link.
  2. Release form becomes an "I've read and agree to the release" checkbox (with a link to read it) in the sign-up form. Mary Jo to OK the wording.
  3. Zoom link is **emailed only**. The "You're in" screen says "We emailed your Zoom link to <email>. Check your inbox (and spam)." No link shown on screen. *Re-check with Mary Jo later.*
  4. Schedule goes on the one-pager (in or right after the Classes section), plus a new `public/healthysteps/join/` practice page.
- [x] ~~**Decide (Bill): payment wording on `join/`.**~~ Moot (2026-12-08): `join/` is deleted, and the new practice
  checkout (now at `join/` again) names no payment company, which was the recommendation. The payment box (old `join/index.html:166`) says "you can pay with
  Apple Pay." Payment is still **Stripe**; Apple Pay is just a button Stripe Checkout shows by itself on iPhones. Bill
  asked whether the page should name a payment company at all. Recommendation (2026-12-03): no. Students don't know
  Stripe, and "Apple Pay" may make older users think they need it. Proposed text: "**Practice only, no money changes
  hands.** On the real site, you'll type in your card here. For practice, just tap Pay." Keep the check/phone line.
  If Bill agrees: change line 166, then update DESIGN.md (join/ section, "a card form and Apple Pay") and the spec
  line below ("Mention Apple Pay in words only").
- [ ] **Still open (ask Bill):** is online pay Zoom-only? Assumed yes for the demo: in-person classes show dates with "Call or email to sign up". Move and Feel Better ($64/4 weeks) could take online pay later.
- [x] **Build spec** (done 2026-12-02; one change from the spec: a week off is an explicit "No classes that week" switch on the notice, not any dated notice; see DESIGN.md) (static practice copy, same tokens/button/pill/card families as `index.html` and `edit/`, vanilla JS, no backend):
  - **Schedule data:** read the editor mockup's localStorage key `hs-edit-demo-v1` (same origin) and fall back to the same defaults. Copy the DEFAULTS logic, or pull it into a shared `../schedule.js` that both pages load; the shared file is preferred, so the defaults live in one place. In-person classes use `classes[].dates`. **The Zoom class has `dates: []`, because it's a standing Tue & Thu 8:30–9:30 am pattern.** Generate its next ~2–3 weeks of Tue/Thu dates in JS, and skip dates covered by a live notice (the break week ending on `notice.until`). Hidden classes (`show:false`) don't appear.
  - **One-pager:** a "Class schedule" section listing upcoming dates per class. Zoom dates get a marigold **Join** button linking to `join/?date=YYYY-MM-DD`, plus one "Join every class, $50 a month" button linking to `join/?plan=monthly`. The one-pager has no JS today, so this adds a small script. Without JS, it must still show "Call or email for dates" (keep today's text as the fallback).
  - **join/ screen 1, sign up:** big radio cards: "Just this class, $12 (Tue, Dec 8)" / "Every class, $50 a month (no booking needed)". Fields: name, email. The release checkbox links to the release text (placeholder until Mary Jo supplies it). One **Pay** button. A clearly labeled practice card box ("Practice only, no money changes hands"). Don't imitate Stripe's branding. Mention Apple Pay in words only.
  - **join/ screen 2, "You're in!":** what they signed up for and the date, or "every Tuesday and Thursday", then "We emailed your Zoom link to <email>". Her phone number for help. A link back to the site.
  - Plain copy, ≥56px taps, ≥18px text. Check at 375px in headless Chrome (PLAYBOOK "Verifying without the Chrome extension"): no sideways scroll, no console errors. Then `/code-review`.
  - Update DESIGN.md with a `join/` section and the schedule section.
- [x] Build the demo flow (static practice copy, like `edit/`) (2026-12-02)
- [x] Check at 375px in headless Chrome (2026-12-02)
- [x] `/code-review` the Phase 4 commit (2026-12-02). Fixed: (1) only a notice with "No classes that week" ticked
  removes Zoom dates (previously any dated notice did); (3) dates and the 8:30 cutoff use Pacific time; (6) 18px labels on "You're in!".
- [x] Code-review items 2, 4 and 5 (2026-12-02, Bill's calls): Zoom days/times, cost and dates locked in the editor
  ("call Bill"); the editor uses the shared helpers; `load()` fills in missing parts of saved data.
- [ ] Bill: push, review on the iPhone, then send to Mary Jo
- [x] Release wording (2026-12-06): Mary Jo's "Participant Zoom/class Release form" PDF is in `join/` word for word,
  behind "Read the release" under the checkbox (`RELEASE` in `join/index.html`). Left out: the paper form's sign-and-mail block.
- [x] (Done 2026-12-08 in `join/`, all fields.) ~~**Ask Bill:** her paper release also asks for an **emergency contact + phone**, a **best phone number**, and an
  **initial agreeing the class may be recorded and shared** among participants. The sign-up form only has name and email.
  Add these fields (all, some, or as a separate optional box)? Recording consent is a separate yes/no, not part of the release checkbox.
- [ ] Ask Mary Jo: her release says "on the party of" (probably "on the part of"); fix the typo or keep it as written?
- [ ] Ask Mary Jo: should the sign-up page mention her "2 free classes" offer before people pay?
- [ ] For real: Stripe Checkout + webhook in the real-site build (Phase 3). The webhook sends the release-record
  email to Bill + `healthystepswithmjb@gmail.com` (Reply-To = student) and a receipt + release copy to the student
  (Phase 6 chunks 2–3, text in `join/` `emailToMaryJo()`). Zoom link: Mary Jo replies, or auto (Phase 5 question).

## Phase 5: Mary Jo's notes from the 2026-12-04 meeting
Her direction: the website is **about Zoom**. CARD (Chico Rec) and Enloe run the in-person classes and their
sign-ups, so the site only describes those classes and links out.

**Ready to build (static demo):**
- [ ] **Schedule is Zoom-only.** Take the in-person classes out of the "Class schedule" section on the one-pager
  (`index.html`, the `HOW` map and the schedule script) and out of the editor's date fields (`edit/`). The in-person
  class cards stay, with no dates, and link to CARD and Enloe. Update the schedule lede ("In person: each class says
  how to sign up"). This also answers the Phase 4 question "is online pay Zoom-only?": yes. Check at 375px.

**Needs a server (points to Django, Phase 3). `/brainstorm` these together:**
- [ ] **Announcements she can add, edit and delete, each with a start and end date.** Today the editor has
  a single notice with only a take-down date (`schedule.js` `notice`, `noticeLive`). This becomes a list of
  announcements, each with its own show-from and take-down dates, all shown on the front page while they're live.
  Open question: should the "No classes that week" switch stay on an announcement (it's what removes Zoom dates)
  or become its own "week off" setting? The list can be shown in the static editor, but it only works for real with a backend.
- [x] **A record of who agreed to the release: decided 2026-12-08 (Bill), no server needed.** A short form
  (name, email, the release checkbox, and maybe the extra fields below) that **emails Mary Jo** each time
  someone agrees, with the date, time and release version, and sends the student a copy. Her inbox is the record;
  no database. It runs as a small script on the Cloudflare Worker that already serves the demos, and sends through
  Resend (`parnellprojects.com` is already a verified sender, see PLAYBOOK §3). It works for everyone, whether they
  pay by card, by check or come for a free class, and it doesn't depend on Stripe. Rejected: Stripe Payment Links'
  "agree to terms" (misses people who pay by check or come free); Django list (only if we go Django anyway).
  **The test-mode Stripe checkout (real Stripe Payment Links behind the `join/` Pay button) is tabled** (Bill, 2026-12-08).
  Build plan: **Phase 6** below.
- [ ] **Facebook photos come to the site automatically when she posts.** Possible: a Meta developer app, plus her
  logging in once to give it access to her Page. Then the server checks her Page daily for new photo posts and adds
  them to the gallery (download and host copies, because Facebook image links expire). Needs a backend and upkeep
  (Meta changes its API rules every year or so). Fallback: a photo upload in the editor. **Before committing,
  send a research subagent to check Meta's current rules** (App Review, which permissions, how long the access lasts)
  for reading a Page's own photos.

**Open questions (Bill/Mary Jo):**
- [ ] **How do students get the Zoom link?** Bill suggested at the meeting that Mary Jo keeps emailing it herself.
  Her doc says the "Email for a Zoom invite" button should lead to "a release and a Zoom code." The `join/` demo
  emails the link automatically after payment. Until this is decided, the Zoom button stays a plain email link,
  and Phase 4's `join/` and Stripe plans are on hold. If she emails it by hand, students still need somewhere to
  agree to the release (e.g. a short "agree and request an invite" form that saves the record and notifies her).
- [ ] **Bio (ask her):** her new bio ends with "Key Points: …" cut off mid-sentence. Did she mean to send more?
  The site now uses her three paragraphs, lightly trimmed, in **third person** ("Meet Mary Jo Brown") because
  that's how she wrote it. The old bio was first person ("Hi, I'm Mary Jo"). Is she OK with third person and this length?
- [ ] **Balance with a Beat (ask her):** is it still free with no sign-up (the card still says "Free · just show up")?
  Is the full venue name "Sycamore Glen Active Senior" (as she wrote it) or something longer, like "…Senior Living"?
- [ ] **Move and Thrive (ask her):** the new copy says "chronic health issues" and no longer mentions cancer or
  lymphedema. Is the "No cost" pill still right?
- [ ] **Chico Rec link:** rec.us links usually change each session. Who updates it when a new session opens? On the
  real site, add a sign-up link field to the editor.

**Parked (circle back later):**
- [x] ~~**"Gentle exercise to music."**~~ Done 2026-12-15: she asked for "Gentle and safe exercise" (her 2026-12-14 email). She doesn't want to show this. It's most likely the green label above the
  main headline (`index.html` hero) and the page description Google shows (`<meta name="description">`); it's also the
  tagline in BRIEF.md. Ask her what she meant before changing it. May be tied to the rebrand.
- [ ] **She may move away from the Healthy Steps name.** A big TBD. It would change the domain, title, logo and most
  of the copy (the "About Healthy Steps" section). Much cheaper to decide before the real build and domain. Ask for a rough timeline.

## Phase 6: Release form that emails Mary Jo (decided 2026-12-08)
Small form → Cloudflare Worker → Resend email to Mary Jo + a copy to the student. Static site otherwise; no database.
**Bill's answers (2026-12-08):**
- [x] Fields: all of them. Name, email, best phone (optional), emergency contact name + phone (required),
  "OK to record the class" yes/no (required), release checkbox.
- [x] Emails go to **Bill's inbox and `healthystepswithmjb@gmail.com`** (so that's the address for this; the
  `mjbrown3355` one is still unconfirmed). Student gets a copy.
- [x] Yes, this is the Zoom card's button: "Get a Zoom invite" → form → Mary Jo replies with the link. That answers
  Phase 5's "who sends the Zoom link": **she does, by replying.**
- [x] Schedule's Zoom **Join** buttons and "Join every class, $50 a month" → `join/` too (Bill, 2026-12-08; done).
  The pick rides along as `?date=` / `?plan=monthly`: "You picked: …" on the form, "Picked: …" in the email.
  `join/` (Stripe demo) is now unlinked from the site but still live at its URL.
- [x] **Demo shows a pretend payment step** (Bill, 2026-12-08): "the demo can stay abstract, it doesn't have to touch
  Stripe; the real site will." The new page (then `release/`, now `join/`) is details → practice checkout → "You're in!" and replaced the old `join/`.
- [x] Deleted `public/healthysteps/join/` (Bill, 2026-12-08).

**Chunks, one at a time:**
1. [x] **The form page** `public/healthysteps/join/` (built as `release/`) (done 2026-12-08, see DESIGN.md): same tokens and card/button families, the `RELEASE` text
   (move it into `schedule.js` or a shared file so `join/` and this page show the same text), release version label
   (`RELEASE_VERSION`). Practice mode first: tapping Send shows what the email would say, sends nothing.
   Check at 375px in headless Chrome.
2. [ ] **Parked until the real site (Bill, 2026-12-08: "we don't need the release to actually send yet").** Build
   the real sending once, in the real-site build (Phase 3), where Stripe's payment confirmation triggers the email.
   The notes below still apply, whether it ends up a Worker or Django. **The Worker script** (`wrangler.jsonc` gains a `main`; static files still served as now): `POST` handler that
   checks the fields, then sends via Resend's HTTP API. Bot protection from day one: Cloudflare Turnstile (free),
   a hidden honeypot field, and a per-IP limit. Bill sets the Worker secrets in the Cloudflare dashboard
   (`RESEND_API_KEY`, `TURNSTILE_SECRET`, `RELEASE_TO`): numbered steps when we get there.
3. [ ] (Also parked, with chunk 2.) Wire the page to the Worker, test end to end to Bill's inbox, then **`/security-review`** (public write
   endpoint) before Mary Jo's address goes in.

## Phase 7: Mary Jo's "Website changes" email (2026-12-14)
- [x] Hero label "Gentle exercise to music" → "Gentle and safe exercise" (also `<meta name="description">`).
- [x] Delete the "What is Healthy Steps? / Exercise that started as a gift to a mom" block (founder story,
  lymphatic breathing paragraph, gohealthysteps.com link).
- [x] Keep the 4-point list, with the heading "What this class is all about".
- [x] `join/`: recording Yes/No → statement "This class is recorded and shared to other class members only." (her
  words, verbatim). No choice: she sends recordings to members who miss class.
- [x] `join/`: add "Just this class, FREE" (Bill, 2026-12-15: placeholder wording "for now"; the student picks the
  date first, the same way as for the $12 class). A free sign-up goes straight to "You're in!", so the release and email are still on
  record.
- [ ] **Waiting on Mary Jo: free-class details.** One free class or two (the Zoom card says "2 free classes")?
  Should we check whether someone has had their free class already? Wording? Should the hero's "Try a free class" button
  (now a mailto) open `join/` with FREE picked? (That would need a `?plan=free`; not built.)
- [ ] **Waiting on Mary Jo: the release rewrite.** She'll take out the "Healthy Steps" wording and use her own name.
  Leave `RELEASE` in `schedule.js` alone until she sends it; then bump `RELEASE_VERSION`.
- [ ] **Waiting on Mary Jo (after Thu 2026-12-17, Ronn meeting): her email and web address.** Bill: no other
  Healthy Steps rebrand changes until she gives explicit instructions.
- [ ] Ask Mary Jo: "shared to other class members" or "shared with other class members"? Used her wording as written.

## Facebook photo options
1. **She sends them** (text/email/shared Google Photos album). Fastest, best quality, no tech. Recommended for the demo.
2. **Bill grabs them in his own browser** from her page's Photos tab (needs the Chrome extension connected). Fine for a demo; fbcdn URLs expire, so download and host copies.
3. **Live feed on the real site**: Facebook Page Plugin embed (shows recent posts; heavy, cookie banner, looks like Facebook), or Graph API with a Page token she grants (auto-pulls photos; needs a Meta app + token refresh — overkill unless she posts constantly).

## Log
- **2026-12-15**: Mary Jo's "Website changes" email (PDF in Bill's Downloads) → Phase 7. Made the five changes she
  asked for (`index.html`, `join/`). Headless Chrome at 375px, light and dark: the free sign-up and the $50 sign-up both
  work end to end, no sideways scroll, no small taps on `join/`, no errors. (On the one-pager, the header brand, header
  phone and footer links measure under 56px; that was already the case and isn't from this change.) Release untouched.
- **2026-12-09 (wrap)**: Nothing in flight; tree clean apart from this wrap commit. No test suite (static). Live check:
  `release/?date=2026-12-10` → 301 → `join/?date=2026-12-10`, and `join/` returns 200. `/code-review` ran after the push
  and found nothing to review (see Bill's side 1). Added the `_redirects` result to PLAYBOOK.md §9. Next task unchanged:
  Phase 5 step 1.
- **2026-12-08 (rename)**: Bill: the sign-up should live at `join/`, not `release/`. Moved `public/healthysteps/release/`
  → `join/`, updated the schedule's Join links and comments, and added `public/_redirects` so the old `release/` URL
  (already pushed) 301s to `join/` with its `?date=`/`?plan=` intact. Older log entries say `release/`.
- **2026-12-08 (wrap)**: Session closed. Nothing in flight; tree clean. No test suite (static). Final check: `schedule.js`
  in node; one-pager, `edit/`, `release/` load at 375px in headless Chrome with no errors or sideways scroll; `join/` 404s
  locally as intended. Decided today: release record = email to Mary Jo (Phase 6); demo has a practice checkout;
  real sending and test-mode Stripe both wait for the real site. Next: Phase 5 step 1 (Zoom-only schedule).
- **2026-12-08 (sending parked)**: Bill agreed: the release email doesn't need to really send yet. Phase 6 chunks
  2–3 parked and folded into the real-site build (Phase 3 / Phase 4 "For real").
- **2026-12-08 (cleanup)**: Deleted the old `join/` page (Bill's OK); fixed comments and docs that pointed at it.
  Closed the Apple Pay wording task as moot.
- **2026-12-08 (practice checkout)**: Bill wants the demo to show a dummy payment step. Added class choice and a
  pretend checkout screen to `release/`; Zoom card button → "Join the Zoom class". Checked at 375px, light and dark,
  no errors. Fixed the "Practice only" tag wrapping onto two lines.
- **2026-12-08 (Join buttons)**: Schedule Join buttons now open `release/` with the date or monthly pick carried into
  the form and email; a stale date is ignored. Checked at 375px, no errors.
- **2026-12-08 (later)**: Built Phase 6 chunk 1: `release/` (all of her paper form's fields, recording yes/no,
  shared release text now in `schedule.js` with a version). Zoom card button → "Get a Zoom invite". 375px headless
  check, light and dark: no sideways scroll, no small taps or text, no errors. Fixed the recording question's heading
  sitting on the card border and the Yes/No cards wrapping onto 3 lines (now stacked).
- **2026-12-08**: Bill decided the release record: a form that emails Mary Jo (Phase 6), not Stripe or Django. Tabled
  the test-mode Stripe checkout. Phase 6 written up; waiting on Bill's answers about fields, where emails go, and
  whether this form is the Zoom-invite button. No code changed.
- **2026-12-06 (wrap)**: Session closed. Nothing in flight; tree clean. No test suite (static); verified the
  release text at 375px in headless Chrome. Added the 500px headless gotcha to PLAYBOOK.md. Waiting on Bill: the extra
  release fields. Next: Phase 5 step 1.
- **2026-12-06**: Put Mary Jo's real release text into `join/` (replacing the placeholder). Checked at a true 375px
  (headless Chrome won't go below 500px wide, so the page went in a 375px iframe): no sideways scroll, no console errors.
  Open: whether to add her form's emergency contact, phone and recording-consent fields (asked Bill).
- **2026-12-04 (wrap)**: Session closed. Nothing in flight. Added "Copy decisions" to DESIGN.md. No test suite;
  `schedule.js` checked in node. Next: Phase 5 step 1 (Zoom-only schedule).
- **2026-12-04**: Bill met with Mary Jo; organized her notes and her edits doc into Phase 5. Text-only edits done:
  Move and Feel Better button → her rec.us sign-up link (card and schedule); Move and Thrive → her new description
  (Enloe Supportive Therapies, chronic health issues); Balance with a Beat → Sycamore Glen Active Senior,
  1199 Diablo Ave, Wednesdays 10:00–10:45 am (her doc had the release link pasted into the middle of the time; Bill
  confirmed the reading), button now "Email Mary Jo with questions"; practice sample dates moved to Wednesdays;
  bio → her three paragraphs in third person. Not checked in a browser (text only); `schedule.js` checked in node.
- **2026-12-03 (wrap)**: Fixed the banner/schedule mismatch (22904e1, see "Where we are"). Bill asked about the
  Apple Pay mention on `join/`. Explained that it's still Stripe and recommended naming no payment company. His
  decision is pending, logged as a Phase 4 task. 2 commits waiting for Bill's push.
- **2026-12-02 (wrap)**: Session closed. Phase 4 demo built, reviewed, all fixes in, 3 commits waiting for Bill's push.
  Nothing is in flight. Added a headless-testing gotcha to PLAYBOOK (a hash-only navigation doesn't reload the page).
- **2026-12-02 (review items 2, 4, 5)**: Bill chose to lock the Zoom class's days/times and cost in the editor. Done,
  with a hint about how Zoom dates and week-off notices work. The editor now uses the shared helpers, and `load()`
  patches partial saved data. Re-checked at 375px: the locked form, an in-person form still editable, partial and
  garbage saved data both load, the full schedule/join walkthrough, no errors, no sideways scroll.
- **2026-12-02 (code review)**: Ran `/code-review` on the Phase 4 build: 6 findings. Fixed 1 (an explicit
  "No classes that week" switch on the notice, with the removed dates listed in the preview), 3 (Pacific time)
  and 6 (18px). Re-checked at 375px: a plain notice keeps Dec 15/17, ticking the switch removes them, no errors.
  Items 2, 4 and 5 were explained to Bill and are waiting on his decision.
- **2026-12-02 (later)**: Built the Phase 4 demo. `schedule.js` now holds the shared practice data (the
  editor uses it too, so the defaults live in one place). Added a Class schedule to the one-pager: generated
  Zoom Tue/Thu dates with Join buttons, skipping the notice's break week. Added `join/`: one sign-up screen
  (radio cards, name, email, release checkbox, a practice payment box with no card fields, Pay), then
  "You're in!". Headless Chrome at 375px: both plans, the error path, an old date link, an editor edit
  reaching the schedule, the Zoom class hidden, no console errors, no sideways scroll. Fixed: phone links
  were 24px tall, and button labels wrapped badly. Built on the assumption that online pay is Zoom-only
  (still Bill's open question).
- **2026-12-02**: Researched payment options for Zoom classes and decided to keep Stripe (summary in Phase 4). The editor
  mockup was pushed but 404'd: Cloudflare's GitHub app had lost access to the `demos` repo, so the push never
  started a build. Bill re-granted access and reconnected the Worker build, and `/edit/` is now live (200). Wrote the
  symptom and fix into PLAYBOOK §9. Mary Jo says her current checkout has too many screens. Mapped it (6+
  screens, then two waits), got Bill's decisions for a shorter flow, and wrote the Phase 4 build spec. No code changed.
- **2026-12-01**: Got Mary Jo's old vendor contract (Studio Nine, $200/quarter WordPress upkeep). Saved it to `reference/` and listed what replaces each item in DESIGN.md. Built the editing screens mockup at `public/healthysteps/edit/` (classes and dates, notice, photos, quotes, contact). Checked at 375px in headless Chrome because the Chrome extension wasn't connected. Then ran `/code-review` and fixed all 10 findings: sample dates now come from today's date, Undo for photo removal, quote edits thrown away on Cancel, messages when storage is full or a photo can't be opened, the sign-in screen shows the email she typed, 56px taps and 18px text, no inline styles. The contract PDF was taken out of git before any push.
- **2026-11-25**: Site confirmed live at demos.parnellprojects.com. Discussed phone-spam concern; options written into Phase 2, decision pending.
- **2026-11-24**: Moved page to `public/healthysteps/`, made it a standalone HTML doc, fixed photos stretching tall on phones (`height:auto`). Photos now committed.
- **2026-11-23**: Scraped site, built and published v1. Facebook blocks scripted fetches (HTTP 400), Chrome extension not connected, so FB photos are pending.
