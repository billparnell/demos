# Healthy Steps with Mary Jo — one-page site demo

## What this is
A one-page redesign demo for **Mary Jo Brown's Healthy Steps** (gentle therapeutic
exercise to music, Chico CA + Zoom). Current site: https://healthysteps-maryjo.com
(WordPress/Genesis, built by Studio Nine Design). Facebook: https://www.facebook.com/healthystepswithmjb

Public demo URL (live since 2026-11-24): **https://demos.parnellprojects.com/healthysteps/**
Source: `../public/healthysteps/index.html` + `img/`. That file is the source of truth.
The earlier Claude artifact (https://claude.ai/artifact/2vBNg5istCQUc7pewxpqFa) is a v1
snapshot and has the stretched-photo bug fixed on 2026-11-24; don't share it.

## The brief (Bill, 2026-11-23)
> Quick one pager demo. She doesn't want the newsletter or blog going forward.
> Can we pull in images from her Facebook? Those are more recent than the site.

## Decisions
- One page, no newsletter signup, no blog. Her old nav had ~10 pages; the one-pager keeps
  classes, program, bio, testimonials, photos, contact, and one press link.
- Shop page (WooCommerce: free demo / $12 drop-in / $50 monthly) is folded into the Zoom
  class card as prices + "Email for a Zoom invite". No cart on the demo.
- Stale class dates (Aug–Oct 2026 sessions) are dropped; cards say "call or email for dates".
- Copy is lightly rewritten from her own pages in plain, short sentences.

- **Release record = a form that emails Mary Jo (Bill, 2026-12-08).** Name, email, date/time and release version go
  to her inbox (and a copy to the student) via a small Cloudflare Worker script + Resend. No database. Test-mode Stripe
  checkout tabled for later. Plan in BACKLOG Phase 6. The form *is* the Zoom invite request: Mary Jo replies to
  each email with the Zoom link (answers "who sends the link"). Emails go to Bill and `healthystepswithmjb@gmail.com`.
  The demo has a practice checkout and sends nothing; real sending waits for the real site (Bill, 2026-12-08).
- **The website is about Zoom (Mary Jo, 2026-12-04).** CARD and Enloe run the in-person classes, so the site
  describes them and links out, with no dates or calendar for them. Online pay is Zoom-only.

## Open questions (ask Bill / Mary Jo)
- **Mary Jo's 2026-12-04 notes:** announcements with dates, a release record, Facebook auto-import, how the Zoom
  link gets sent, a possible rebrand. All tracked in BACKLOG.md Phase 5. Her 2026-12-14 email (free class, recording
  statement, "Gentle and safe exercise") is BACKLOG Phase 7.
- **Phone/email scraping** — Mary Jo worries the listed number invites spam. Options and advice in BACKLOG.md Phase 2.
- **Facebook photos** — how do we get them? See options in BACKLOG.md.
- **Two emails** on her site: `healthystepswithmjb@gmail.com` (class pages) and
  `mjbrown3355@gmail.com` (footer icon). Demo uses the first. Which is canonical?
- ~~Does she still want online payment for Zoom classes?~~ Yes (2026-12-02): keep Stripe and use a shorter sign-up flow (drop-ins pick a date, monthly students don't book, release form is a checkbox, Zoom link sent by email). Phone and check stay as an option. Details are in BACKLOG Phase 4.
- ~~Is Balance with a Beat still running?~~ Yes: Sycamore Glen, Wednesdays 10:00–10:45 (2026-12-04). Is Move and Thrive still Mon 4pm / Wed 2:30?
- If this becomes real: static page on Cloudflare vs. Bill's Django stack. **Editing screens are now
  in scope** (2026-12-01): Mary Jo wants to change dates and notices herself. That points to Django
  (like dragon), but it hasn't been decided. See BACKLOG Phase 3.
- **What to charge, and how much support is included.** Her current vendor charges $200/quarter for
  WordPress upkeep plus 1 hr/month of changes (DESIGN.md → Old vendor contract). Bill hasn't decided.
