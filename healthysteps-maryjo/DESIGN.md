# Healthy Steps demo — design doc

## Files
- `public/healthysteps/index.html` (repo root) — the whole page, a standalone HTML doc, no JS.
  Served at demos.parnellprojects.com/healthysteps/.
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
Demo strip → header (name + call) → hero → Classes (4 cards) → What is Healthy Steps →
Meet Mary Jo → Kind words (4 quotes) → Recent photos (Facebook slot) → Contact (teal) → footer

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
  dates (add/remove; past dates drop off by themselves), where, cost, and a show/hide switch. A live
  "How it will look" card underneath. This is the main thing she'll use.
- **Notice at the top:** one line of text, a "take it down after" date, and an on/off switch.
  For holidays and cancellations.
- **Photos:** add from phone (shrunk in the browser), remove, move up. Order sets the order on the site.
- **Kind words:** edit, add or remove quotes. **Phone and email:** the three contact values.
- Same tokens, button, pill and card families as the site. Checked at 375px in headless Chrome:
  no sideways scroll, every tap target ≥56px, body and hint text ≥18px, no console errors. Pill (15px),
  eyebrow (16px) and card labels (17px) deliberately match the live site's sizes.
- Sample dates (the notice week, Move and Feel Better's next Tuesday start, three Saturdays for Balance
  with a Beat) are worked out from today's date, so the demo never goes stale or names a wrong weekday.
- Built so a careless tap can't lose work: removing a photo offers Undo; quote edits are thrown away
  on Cancel; if browser storage fills up, or a photo can't be opened, the page says so instead of
  showing a false "added".
- Not mocked up: the class description text, the bio, and the hero photo. Those rarely change; Bill edits them.

## Payments and sign-up (decided 2026-12-02, not built yet)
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
