# Healthy Steps demo — design doc

## Files
- `public/healthysteps/index.html` (repo root) — the whole page, a standalone HTML doc. Its only JS
  fills the Class schedule section. Served at demos.parnellprojects.com/healthysteps/.
- `public/healthysteps/schedule.js` — shared practice data (`window.HSData`): the defaults, the
  localStorage key `hs-edit-demo-v1`, date helpers (`esc`, `today`, `nice`, `upcoming`, `noticeLive`; the
  editor uses these, with no copies of its own), and the Zoom date generator. `load()` fills any missing or
  malformed part of saved data from the defaults, so a partial save can't blank a page. Loaded by the
  one-pager, `edit/` and `join/`. **Defaults live only here.** Also holds Mary Jo's release text
  (`RELEASE`), its version (`RELEASE_VERSION`, bump it when the text changes) and `releaseHTML()`.
- `public/healthysteps/edit/` — editing-screens mockup. `public/healthysteps/join/` — the Zoom sign-up: release, practice checkout, "You're in".
- `public/healthysteps/img/` — resized copies of photos from her site (committed; repo is private). Originals live under
  `https://healthysteps-maryjo.com/wp-content/uploads/`:

| File | Original |
|---|---|
| class-lakeside.jpg | 2024/06/Jeri-Laura.png (hero, Lakeside Pavilion class) |
| zoom-teaparty.jpg | 2024/03/teaparty-edit-2.png |
| zoom-class.jpg | 2021/01/class-students.jpg |
| zoom-birthday.jpg | 2021/08/laughing.png |
| custard-tart.jpg | 2022/09/Screen-Shot-2022-09-19-at-9.57.10-AM.png (her cat) |
| mary-jo.jpg | 2023/01/MaryJo.png (216px only) |
| dance-floor.jpg | 2026/01/IMG_0786a.jpg (216px only) |

The homepage slider images are stock with text baked in; deliberately not used.

## Visual system
- Teal `#0D6B66` (trust, calm) + marigold `#F5B43A` for every "join" action; rose for eyebrows.
  Full dark-mode token set.
- Outfit (headings, 800) + Lexend (body, 19px; designed for readability).
- One button family (pill, 60px tall), one pill/badge family, one card family (22px radius, 1px line).
- Every `<img>` has `height: auto`; without it the width/height attributes beat `aspect-ratio` and photos stretch tall on phones.
- Audience is older: body ≥19px, buttons ≥56px, plain copy, phone number in the header.

## Section order
Demo strip → header (name + call) → hero → Classes (4 cards) → Class schedule (same band, no top
padding, so it reads as part of Classes) → What this class is all about (the 4-point list only; the Healthy Steps
founder story and gohealthysteps.com link were removed at Mary Jo's request, 2026-12-14) →
Meet Mary Jo → Kind words (4 quotes) → Recent photos (Facebook slot) → Contact (teal) → footer

## Copy decisions (2026-12-04, from Mary Jo's edits doc)
- **The site is about Zoom.** CARD and Enloe run the in-person classes and their sign-ups, so their cards only
  describe the class and link out (rec.us for Move and Feel Better, Enloe's phone for Move and Thrive). Removing
  in-person dates from the schedule and editor is BACKLOG Phase 5, step 1 (not built yet).
- **Bio is third person** ("Meet Mary Jo Brown"), because that's how she wrote it. Her text is used nearly word for word,
  lightly trimmed. The cat line stays because the Custard Tart photo is in that section. Waiting on her OK (Phase 5).
- **Balance with a Beat** now has a fixed weekly time (Wed 10:00–10:45), so its button became "Email Mary Jo with
  questions" instead of "Ask for this month's dates." The "Free · just show up" pill is unconfirmed.
- Venue names and her rec.us link are used exactly as she sent them.

## Old vendor contract (what a replacement has to cover)
Source: `reference/old-vendor-contract.pdf` (scan Bill received 2026-12-01). **Local only:**
`healthysteps-maryjo/reference/` is gitignored, so the file is never committed or served. It has the
vendor's contact details and pricing. A fresh clone won't have it; ask Bill for the scan.

**Studio Nine Design (Phyllis Orzalli), "Peace of Mind WordPress Maintenance Program".**
**$200 a quarter** ($800/yr), billed as a discount off her **$85/hr** rate. Design work not included.
Says the work takes 15–45 min a week, with a report each quarter. Someone (probably Mary Jo) wrote
on it by hand: "Word press — to make change interface — Claude →". Read that as: what she uses
WordPress for is the editing screens, and she wants us to give her those.

| Their line item | What it becomes on our stack |
|---|---|
| Full website backups | Static site: the git repo *is* the backup. If it becomes Django: Railway Postgres backups plus a nightly dump (dragon's pattern, `dragon-website/docs/operations.md`). |
| Database optimization | Goes away (no WordPress database). Postgres on Railway needs nothing at this size. |
| Check forms, navigation, links | No forms on the site. Run a link check each quarter (two outside links: Chico Rec, gohealthysteps.com). |
| Update plugins / WordPress core / add or remove plugins | Goes away. If Django: Dependabot plus a Django security release a few times a year. |
| Clear spam, check security | No comments or forms, so no spam to clear. Cloudflare in front. The sign-in page gets the bocce-app magic-link bot hardening. Run `/security-review` before launch. |
| **1 hr/month of small changes, or help by email/phone** | **The editing screens replace most of this** (class dates, notices, photos, quotes, contact info). Bill covers what's left. How much support he includes is undecided. |
| Google Analytics report each quarter | Cloudflare Web Analytics (free, no cookie banner). Bill sends a short summary each quarter if she wants one. |
| Check load time | A static page on Cloudflare is fast by default. Check Lighthouse once a quarter. |

## Editing screens mockup (`public/healthysteps/edit/`)
Live at https://demos.parnellprojects.com/healthysteps/edit/ once pushed. One standalone HTML
file, vanilla JS, no backend. **Practice copy only:** changes are saved in the viewer's browser
(localStorage key `hs-edit-demo-v1`) and never touch the demo site. "Start over" in the top strip
resets it. Modeled on dragon-website's `/backend` (a "What would you like to change?" dashboard
of cards, plain lists, one form per thing), not on Django admin.
- **Sign in:** shows the magic-link flow ("Email me a sign-in link"). No password. Reuse
  `bocce-app/tournaments/accounts.py` when this is built for real.
- **Classes and dates:** for each class: name, regular days/times (free text), a list of specific
  dates (add/remove; past dates drop off by themselves), where, cost, and a show/hide switch.
  **Zoom class exception:** days/times and cost are shown but locked ("call Bill"), and there are no
  specific dates. A hint says Zoom dates fill in by themselves, and to skip a week, tick "No classes that week" on a notice. A live
  "How it will look" card underneath. This is the main thing she'll use.
- **Notice at the top:** one line of text, a "take it down after" date, an on/off switch, and a
  **"No classes that week"** switch. With that ticked, the preview lists exactly which Zoom classes come off
  the schedule (for example "Tue, Dec 15 · Thu, Dec 17"). For holidays and cancellations.
- **Photos:** add from phone (shrunk in the browser), remove, move up. Order sets the order on the site.
- **Kind words:** edit, add or remove quotes. **Phone and email:** the three contact values.
- Same tokens, button, pill and card families as the site. Checked at 375px in headless Chrome:
  no sideways scroll, every tap target ≥56px, body and hint text ≥18px, no console errors. Pill (15px),
  eyebrow (16px) and card labels (17px) deliberately match the live site's sizes.
- Sample dates (the notice week, Move and Feel Better's next Tuesday start, three Wednesdays for Balance
  with a Beat) are worked out from today's date, so the demo never goes stale or names a wrong weekday.
- Built so a careless tap can't lose work: removing a photo offers Undo; quote edits are thrown away
  on Cancel; if browser storage fills up, or a photo can't be opened, the page says so instead of
  showing a false "added".
- Not mocked up: the class description text, the bio, and the hero photo. Those rarely change; Bill edits them.

## Class schedule (one-pager, built 2026-12-02)
- Reads the editor's saved data via `schedule.js` (falls back to defaults), so editing a class in
  `edit/` changes the schedule. Hidden classes (`show:false`) are left out.
- **Zoom:** the next 6 Tue/Thu dates are generated (not stored; Zoom has `dates: []`). "Today" and the
  8:30 am cutoff use **Pacific time** (`pacificNow()`), not the visitor's clock. **A week off is explicit:** only
  a live notice with **"No classes that week"** ticked (`notice.noClasses`) removes the Zoom dates in the
  7 days ending on its take-down date. Other notices never remove classes. (Before the 2026-12-02 code
  review, any dated notice did, which would have hidden real classes.)
  A practice copy saved before the switch existed has no `noClasses`; `load()` turns it on when the
  notice has a take-down date, so an old "No classes the week of…" banner doesn't sit over a full week.
  Each date has a marigold **Join** → `join/?date=YYYY-MM-DD`; one **Join every class, $50 a month** →
  `join/?plan=monthly`. The Tue/Thu 8:30 pattern and the $12/$50 prices are fixed in code (`ZOOM_TIME`,
  `PRICE`), so **the editor locks the Zoom class's days/times, cost and dates.** It shows them as plain
  text with "To change them, call Bill." On the real site they're tied to the Zoom meeting and the Stripe prices.
- **In person:** up to 4 upcoming `dates`, or just the "when" text, then how to sign up, taken from the
  class cards: Chico Rec button, "Call Enloe 530-332-3856" button, "No sign-up needed" for Balance with
  a Beat. Unknown classes fall back to "Call <her phone> to sign up".
- A live notice shows as a marigold bar (`.notice`) above the schedule. New component. It matches the
  editor's "How it will look" notice preview.
- **Without JS:** the section shows today's text, "Call or email for dates", with her phone and email.
- `.btn` now has `text-align: center` so two-line labels center. Numbers in button labels sit in
  `.nowrap`, wrapped in one `<span>` (a bare span inside the inline-flex `.btn` becomes a separate
  flex item and splits the label into columns).

## Sign-up and pay mockup (`join/`, built 2026-12-02, **deleted 2026-12-08**; replaced by the new sign-up below, which took over the `join/` URL; kept here as history)
One standalone HTML file, vanilla JS, no backend, same tokens, button, pill and card families. The demo
strip says no money changes hands and no email is sent. Two screens:
1. **Sign up:** big radio cards: "Just this class, $12 (<date>, 8:30–9:30 am)" / "Every class, $50 a
   month (no booking needed)". Preselected from `?date=` or `?plan=monthly`. An old or wrong date falls
   back to the next class, with a note saying so. Name, email ("We'll email your Zoom link here"), an
   "I've read and agree to the release" checkbox, with the release text opening in place underneath
   (Mary Jo's "Participant Zoom/class Release form", word for word, received 2026-12-06;
   the paper form's sign-and-mail block is left out). A dashed **Payment** box: "Practice only, no money
   changes hands," plus a line that the real site has a card form and Apple Pay. **There are deliberately
   no card fields.** It's a public page, and people would type real card numbers into them. The Pay
   button shows the price ("Pay $12" / "Pay $50 a month"). Under it: pay by check or phone, call Mary Jo.
   Problems show in one pink box at the top in plain words ("Type your name."), the fields are
   outlined, focus moves to the box, and what she typed is kept.
2. **You're in!:** class, when (date or "Every Tuesday and Thursday"), paid; "We emailed your Zoom link
   to <email>. Check your inbox (and spam)." Monthly students also get "same link for every class." Her
   phone for help, then "Back to the website". The summary labels are 18px (the site's class-card labels
   stay at 17px).
- If the Zoom class is hidden in the editor, the page says sign-up isn't open and to call her.
- Phone links inside sentences (`a.tel`) get a 56px tap height and don't wrap.
- Checked at 375px in headless Chrome, light and dark: no sideways scroll, no console errors, both
  plans, the error path, an old date link, and editor edits flowing through.

## Zoom sign-up with release and practice checkout (`public/healthysteps/join/`, built 2026-12-08 as `release/`, renamed the same day; `public/_redirects` sends the old URL here)
Decided 2026-12-08 (BACKLOG Phase 6): the release record is an email to Mary Jo, not a database. Bill then asked
for the demo to also *show* a payment step (dummy only, no Stripe calls), so this page is now the whole Zoom
sign-up; the old `join/` page was deleted 2026-12-08. The Zoom card's button ("Join the Zoom class"), the schedule's per-date
**Join** buttons (`?date=YYYY-MM-DD`) and "Join every class, $50 a month" (`?plan=monthly`) all open it.
Three screens:
1. **Details:** "What would you like?" radio cards ($12 for the picked/next date, $50 a month, or "Just this class,
   FREE" for the same date (added 2026-12-14); a stale `?date` falls back to the next class with a note) · *About you* (name, email, best phone, optional) · *Emergency
   contact* (name and phone, required) · a plain `.note` statement, Mary Jo's words: "This class is recorded and
   shared to other class members only." (2026-12-14: no choice, since she sends the recording to members who miss
   class; this replaced a Yes/No question) · release checkbox with "Read the release" · **Next: pay** (says
   **Sign up** when FREE is picked, and a free sign-up skips screen 2). Phones need 10+ digits. Problems show in the same
   pink box `join/` used, focus moves there, everything typed is kept.
2. **Pay $12 / Pay $50 a month** (stands in for Stripe's page): summary card (class, when, for), a dashed
   "Practice only" box with **fake card fields**: fixed values (4242…, 12 / 34, 123) rendered as text styled like
   inputs (`.fake-input`: dashed border, band background, muted text). They're deliberately not inputs, so nobody
   types a real card into a public page. "Change my details" goes back with everything kept. **Pay** button.
3. **You're in, <first name>!** summary (class, when, paid; "Cost: Free" for a free class, with no receipt line), "Mary Jo will email your Zoom link to <email>",
   "We also emailed you a receipt and a copy of the release." Practice copy adds a card showing **the exact
   email Mary Jo would get**: subject "New Zoom student + release: <name>", then name, email, phone, what they
   signed up for, paid ("nothing (free class)" if free), emergency contact, a line saying they were told the class
   is recorded, time agreed (Pacific), release version, and "Reply
   to this email to send <name> the Zoom link."
- **Real version:** screen 2 is Stripe Checkout; Stripe's webhook triggers the email to Mary Jo (Reply-To = the
  student) and a copy to the student. Recipients: Bill's inbox and `healthystepswithmjb@gmail.com` (Bill,
  2026-12-08), as a server secret, never in `public/`. Whether Mary Jo replies with the link or it's sent
  automatically is still open (Phase 5).
- Pattern notes: `.pill` gets `align-self: flex-start` on this page so tags don't stretch in flex columns.
- Checked at 375px in headless Chrome, light and dark: no sideways scroll, nothing under 56px or 18px, no console
  errors; both plans, empty submit, short phone, back-and-forth keeps values, stale date, no inputs on the pay screen.

## Payments and sign-up (decided 2026-12-02; demo built, real version not built)
**Keep Stripe.** At her volume (1 monthly student at $50, occasional $12 drop-ins) Stripe costs about
$2.10 a month with no monthly fee. Class platforms that send Zoom links and handle memberships cost
$27–34 a month (Bookwhen, Acuity), which is 50–70% of her current online income. Most of them also add
student accounts, which older students give up on. Switching processors would also make her one
monthly student re-enter a card. Look at Bookwhen or Acuity again at ~10 students. Full comparison:
BACKLOG Phase 4.

**The problem is the steps, not the processor.** Her WooCommerce flow is 6+ screens, then a separate
release form, then waiting for a Zoom code. The new flow is a schedule, then one sign-up screen, then "You're in":
- **Drop-ins pick a date; monthly students never book.** One standing Zoom link (a recurring meeting) means
  nothing to book for members, and nothing for her to track.
- **Release form is a checkbox** in the sign-up form, with a link to read it. This removes a whole screen. Mary Jo
  to OK the wording.
- **Zoom link by email only**, and the confirmation screen says where it went. Bill's call; re-check with
  Mary Jo. (Showing it on screen too is faster, but anyone who pays sees it right away.)
- **Online pay is assumed Zoom-only.** In-person classes show dates and "Call or email to sign up."
  Phone and check stay as an option for everyone.
- The schedule reads the editor mockup's saved classes and dates, so an edit there shows up on the schedule.
  For real, this is Stripe Checkout + a webhook in the Django build, with the link emailed via Resend.
