# EasyPay Recovery Plan — What We Have & What To Turn It Into

> The developer who built/handed over this site has blocked the owner.
> This document is the audit of the code in this repo and a plan to salvage it
> into something legal, payable, and yours.

## 1. What you actually have (audited 2026-12-30)

This is **not** a complete company. It is a static website (14 HTML pages,
no server code in this repo) talking directly to Firebase.

| Piece | Pages | What it does |
|---|---|---|
| Marketing site | `index.html`, `terms.html`, `contact.html` | Landing page, plan prices, Telegram link |
| Accounts | `register.html`, `login.html`, `reset-password.html`, `profile.html` | Sign up / login with Firebase Auth |
| User dashboard | `dashboard.html` | Shows balance, credits "daily earnings" automatically, withdraw capital |
| Invest | `invest.html` | 6 plans (see §2) |
| Money in | `deposit.html` + `admin-deposit.html` | User says "I sent a bank transfer", admin approves, balance is credited |
| Money out | `withdraw.html` + `admin-withdraw.html` | User requests withdrawal, admin approves/rejects |
| Referrals | `referral.html` | Commission credited when a referred user invests |
| Admin | `admin.html`, `admin-users.html` | Manage users, deposits, withdrawals |
| Backend | Firebase project `easypay-6bce8` (Auth + Firestore) | All user/balance data lives there — **none of it is in this repo** |
| Security rules | `firestore.rules` | Who is allowed to read/write balances. Two admin emails hard-coded |

Useful things that **are** worth keeping: the design/UI, login/registration,
the manual deposit-approval flow, the withdrawal-request flow, the admin
panels, and the Firestore security rules structure. Roughly 70% of the code
can be reused for a legitimate product.

## 2. The problem with running it as-is (do not take new deposits on these plans)

The current plans promise, in 30 days:

| You pay | Promised daily | After 30 days you get back | Return |
|---|---|---|---|
| ₦1,000 | ₦100/day | ₦4,000 | +300% in one month |
| ₦2,000 | ₦200/day | ₦8,000 | +300% |
| ₦3,000 | ₦300/day | ₦12,000 | +300% |
| ₦5,000 | ₦234/day | ₦12,020 | +140% |
| ₦10,000 | ₦434/day | ₦23,020 | +130% |
| ₦20,000 | ₦867/day | ₦46,010 | +130% |

No legal business earns 130–300% every month, every month, reliably. There
are only two ways such a system pays early users: (a) new users' deposits pay
old users (a Ponzi structure — it collapses and people lose money, and
operating unlicensed investment schemes is illegal in Nigeria), or
(b) it simply stops paying. Either way the person whose name/Gmail is on the
business — you — carries the blame and the debt. **Freeze new deposits on
these plans until we pivot.**

## 3. FIRST: reclaim ownership (before building anything)

The code is worthless if the developer still controls the backend. Check —
in this order — who owns each of these today:

- [ ] **Firebase project `easypay-6bce8`** — who is Owner in console.cloud.google.com?
      If it's the developer, create a **new Firebase project under your own
      Google account** and we re-point the code (the config is copy-pasted in
      every HTML file, so this is a mechanical change). Do not rely on his.
- [ ] **Admin Gmail accounts** — `easypay27.ng@gmail.com` (business, hopefully
      yours) and `anointedchidi7@gmail.com` (hard-coded as admin in
      `firestore.rules` and every admin page). If the second one is the
      developer's, he can still enter the admin panel and approve
      withdrawals to himself. It must be removed everywhere.
- [ ] **GitHub repo** `EasyPay-ng/easypay` — who owns the org? You need Owner role.
- [ ] **Domain & hosting** (wherever the `.html` files are deployed).
- [ ] **Cloudinary account** — the logo/images (`dq7fpxfbc`) are hosted there.
- [ ] **Telegram** `@easypayngn` linked on the site.
- [ ] **Live liabilities** — are there real users with balances/deposits in
      Firestore right now? Export the `users`, `deposits`, `withdrawals`
      collections (Firebase console → Firestore → Export) before touching
      anything. If people are owed money, that list is your payout list.

Until this is confirmed, treat the Firebase project as compromised: rotate
who has access, then we'll swap in a project you fully control.

## 4. What we can turn it into — options

### Option A (recommended): Savings Club / Digital Ajo
Keep the wallet, kill the gambling math.
- Plans become **savings goals**: "Save ₦50,000 toward rent in 90 days",
  "Daily ajo ₦1,000 for 30 days", group/esusu circles where members take
  turns receiving the pooled pot — fully recorded in the app.
- Users deposit their **own** money (same manual-transfer + admin-approval
  flow already built) and withdraw **their own** money. No promised returns,
  no "₦100/day profit" — so the app can never owe money it doesn't have.
- Money made from: a small transparent admin/contribution fee per group or
  per withdrawal, or a monthly "club" fee. Typical ajo collectors already
  take a cut, so people understand this model.
- Reuse: ~70% (auth, dashboard, deposit, withdraw, admin panels). Remove:
  daily-credit auto-earnings in `dashboard.html`, the "% returns" marketing,
  referral commissions (or replace with a small flat thank-you fee).
- Effort: days, not months. No licence needed to run a record-keeping/
  savings-circle tool for your own members (do not pool/hold public funds
  without advice — the fee-for-service/record model is the safe lane).

### Option B: POS Agent / Trader Ledger ("customer balance book")
Turn it into a private tool for POS agents, traders, or money lenders:
each customer has a balance, the agent records deposits, withdrawals,
loans and repayments; admin panel already fits this.
- Income: sell/subscribe it to agents (₦1,000–3,000/month each is the
  going rate for agent tools).
- Reuse: ~60% (dashboard, transactions, admin-users). Strip the public
  marketing site entirely — login-only product.
- Best if you personally know many POS agents/traders who'd pay.

### Option C: Landing page + waitlist only
Keep `index.html` design, remove sign-up/invest, collect WhatsApp/email
sign-ups for a future product. Fastest option (hours), but makes no money
by itself and wastes the working dashboard/admin code.

### Option D: Clean it up and sell the template
Strip Firebase keys/admin emails, genericise the branding, sell as a
"wallet dashboard template". Lowest return, saturated market, and buyers
mostly use such templates for the same unsustainable plans — not
recommended.

## 5. Recommended next steps

1. You confirm §3 ownership (especially Firebase + the two admin Gmails).
2. Pick A or B above.
3. We rebuild on **your own** Firebase project: rebrand, remove
   `handleDailyCredit` auto-earnings, rewrite `terms.html` honestly
   (no guaranteed returns), replace plan cards with savings goals,
   fix the hard-coded admin emails to only yours.
4. Export any existing user balances first; communicate honestly with
   those users about the change and repay/record what's owed.
5. Relaunch small: 20–50 trusted users from your own circle first.

## 6. Things already in the code that must change, whichever option

- `ADMIN_EMAILS` hard-coded in 5 files + `firestore.rules` → only your email.
- Firebase config copy-pasted in every page → one shared config file.
- Anyone logged in can currently edit their own `balance` from the browser
  console in some flows (`firestore.rules` only checks it's a number) →
  balances must only be moved by admin/server-side code. This needs a
  proper fix before real money touches it again.
- Referral commission auto-credit in `referral.html` → review/remove.
- All "guaranteed daily returns" copy in `index.html` / `invest.html`.

---

## 7. UPDATE 2026-12-30 — Pivot built (Savings Club v1)

Owner confirmed: they own the project, direction = **Savings Club / Digital Ajo**.
The rebuild is done in this branch. Tests: `node --test tests/*.test.cjs` → 28 passing
(includes new `tests/savings-club.test.cjs` guarding against the old promises returning).

### What changed
- **`index.html`** — rebranded to EasyPay Savings Club. Investment-return cards replaced
  with savings goals (Emergency Fund, Rent, School Fees…) and ajo circles (pot = members ×
  contribution, explained honestly). **Fake animated counters (3,082 users / ₦1,087,000)
  removed** — they were not real statistics.
- **`invest.html`** (filename kept so existing links work) — now "Savings Goals & Ajo Circles":
  - Personal goals: pick a target, set your own contribution amount/frequency, first
    contribution moves from your balance into `savingGoal`. Add more any time from the
    dashboard; move it all back to balance any time. **No earnings are ever created.**
  - Ajo circles: join a template circle (5/10/20 members). No money taken on joining —
    `ajoCircle` is saved as *pending*, admin confirms slot/turn order, fee shown upfront.
- **`dashboard.html`** — `handleDailyCredit` (auto-crediting daily earnings) **deleted**.
  Shows goal progress, ajo circle, add-to-goal, withdraw-savings-to-balance.
  Members with an old `investment` see a wind-down card: return **principal only**,
  no promised earnings added.
- **`referral.html`** — commission auto-credit **deleted**. Now invite-tracking only:
  who joined with your code and whether they started saving. Pre-existing
  `referralBalance` (legacy) can still be moved to main balance.
- **`register.html`** — free ₦10 welcome balance removed (new accounts start at ₦0).
- **`withdraw.html`, `admin-users.html`, `admin-withdraw.html`** — "Plan" labels now show
  savings goal / ajo circle first, falling back to old-plan names for legacy records.
- **`terms.html`** — rewritten (v3.0): savings + ajo explained, "no guaranteed returns",
  old plans discontinued, fees shown upfront, not-a-bank retained.
- **Security — former developer removed everywhere:**
  - Admin email `anointedchidi7@gmail.com` removed from all admin pages, `login.html`,
    `firestore.rules`, and terms contact. Only `easypay27.ng@gmail.com` remains.
  - Deposit account in `deposit.html` was the developer's **personal** Opay account
    (in the name Onyeka Annointed Chidi) — replaced with a `0000000000` placeholder
    + setup warning. **You must insert your own account (see checklist below).**
  - WhatsApp number in `contact.html` was also his — removed; placeholder link left
    with an HTML comment for your own number.
  - Test fixtures updated to match (owner admin email; ₦0 signup balance).

### ⚠️ Owner checklist — only you can do these (before taking anyone's money)
1. **Deposit account:** in `deposit.html`, replace account number `0000000000`, bank name,
   and account name with **your own** business account, then delete the red "Setup needed"
   banner. Until then, do not accept transfers.
2. **WhatsApp:** in `contact.html`, replace `href="#"` with `https://wa.me/234YOURNUMBER`.
   Also check who owns the WhatsApp group linked from `dashboard.html`
   (`chat.whatsapp.com/IkdKPmEPinXBgt21GBYBws`) and the Telegram `@easypayngn` — if they
   are his, create new ones under your accounts and update the links.
3. **Deploy the new rules:** run `firebase deploy --only firestore:rules`.
   Until you deploy, the *live* Firebase project still runs the old rules (which still
   list the developer as admin) even though the code no longer does.
4. **Firebase console:** confirm **you** are Owner of project `easypay-6bce8` (IAM →
   remove the former developer), and change any passwords/settings he knows.
5. **Existing members:** export `users`/`deposits`/`withdrawals` first. Send the wind-down
   message below, then let members use the dashboard's "return my money" button for old
   plan principal. Decide case-by-case (from your records) if anyone was misled.
6. **Ajo admin fee:** the app currently takes no automatic fee and tells members any fee
   "will be shown before the circle starts". Decide your fee (e.g. a flat amount per
   cycle), collect it manually, and state it to the group before round 1. Update
   `invest.html`/`terms.html` wording with the actual amount once decided.
7. **Test end-to-end with ₦100:** register a test account → submit deposit → approve it
   in `admin-deposit.html` → start a goal → add funds → withdraw savings to balance →
   request bank withdrawal → approve in `admin-withdraw.html`.
8. **Phase 2 (before scaling):** add Cloud Functions so balances can only be changed
   server-side. Today a determined member could still edit their own Firestore doc
   from the browser — the rules limit *which fields* they can touch, not the amount.

### Suggested message to existing members
> Hello everyone, update from EasyPay: we have changed from the old daily-earnings
> plans to a **Savings Club** (savings goals + ajo circles). The old plans promised
> returns we cannot honestly pay, so they are closed. Any money you put in is still
> yours: log in and tap "Return my money to balance" on your dashboard to get your
> principal back, then withdraw to your bank as usual. From now on EasyPay will only
> help you save your own money towards goals — no promised returns. Thank you for
> understanding, and sorry for the change.

### Known limitations of v1 (honest list)
- One active savings goal + one ajo circle per member (by design — keeps records clear).
- Ajo rotation payouts are coordinated by the admin (slot confirmation), not automated.
- No Cloud Functions yet (see checklist #8); deposits/withdrawals remain manual
  bank-transfer + admin approval, as before.
- Firebase config is still duplicated in each page (kept intentionally so the
  existing test harness continues to work); consolidate in a later refactor.

---

## 8. UPDATE 2026-12-30 — User-created Ajo Teams (7 / 14 / 30-day cycles)

Owner clarified the intended model: **contribution teams** where users create the
team, members contribute on a cycle, and **one member packs (receives) the pot
every round**. The fixed template circles from v1 are replaced by real teams:

### How it works now
- **Create a team** (`invest.html` → “Create an Ajo Team”): team name, team size
  (2–20 members), contribution per round (₦), cycle length — **7, 14 or 30 days** —
  and the creator's own packing position. Live preview shows the pot
  (members × contribution) and total cycle length (members × cycle days).
- **Invite members:** “Copy Invite Link” produces `invest.html?join=TEAMID`;
  opening it jumps straight to the join dialog for that team.
- **Join a team:** browse open (forming) teams, or use an invite link, and pick a
  free position (1…team size). Your position = the round in which you pack.
- **Start the team** (creator/admin, from “My Teams”): requires ≥2 members and
  positions running 1…N with no gaps. The pot is recalculated from the members
  who actually start, so starting early with fewer members than target is safe.
- **Packing rounds:** while active, the creator/admin taps
  “Mark #n … as packed — ₦pot” after actually handing over/transferring the money.
  The member is recorded as packed, progress (x of N packed + who is next) shows
  on the team card and on each member's dashboard, and the team completes when
  everyone has packed once.
- **Leave team:** members can leave a not-yet-started team (freeing their position);
  a sole-member owner leaving deletes the empty team.
- **Dashboard** (`dashboard.html` → “My Ajo Teams”): every team the member belongs
  to, with pot, cycle, their position, joined count, and packing progress.
  Members can belong to several teams; the old single `ajoCircle` field is kept
  as a denormalised shortcut for the admin panels.

### Data & rules
- New Firestore collection `teams/{teamId}` + `members/{uid}` subcollection
  (position, username, packed flag). `memberIds` array on the team doc powers
  “my teams” queries and prevents double-joining.
- `firestore.rules` updated: signed-in users can browse/join; only the team
  owner/admin can change team terms, start the team, or record packing; a joining
  member may only append themselves to `memberIds`. Cycle must be 7, 14 or 30.
- **Deploy the rules again** (`firebase deploy --only firestore:rules`) or team
  creation will fail against the live project (the page shows a hint if so).

### Honest limits (unchanged in spirit)
- Money still moves outside the app (bank transfer / cash among members, as with
  traditional ajo); EasyPay records who should pack, in what order, and when the
  owner confirms it happened. No automatic payouts, no held funds, no returns.
- Positions are first-come by chosen slot; races on the last free slot resolve
  as “position just taken — pick another”.
- Admins manage teams they own/are in; there is no global admin team-moderation
  screen yet (phase 2).

---

## 9. UPDATE 2026-12-30 — Owner constraint: fully online, no physical interaction → EasyFlyer

Owner rejected the savings-club-only direction and all subscription/ledger ideas,
and clarified: **"just not related to me physically interacting"** — the product
must be fully online, self-serve, with no face-to-face selling, deliveries or
meeting users. Owner also has no existing audience yet.

### Chosen direction: EasyFlyer (WhatsApp status / Instagram flyer maker)
- `flyer.html` (new): type business name/headline/details/price/WhatsApp number,
  pick a template, live canvas preview, download PNG in WhatsApp Status (9:16),
  Instagram square (1:1) or portrait (4:5) sizes. Designs can be saved/reloaded/
  deleted (`flyers` Firestore collection, owner-only rules added).
- Templates: 2 free (Classic Green, Big Sale Alert) + 4 premium (Royal Gold,
  Fresh Food, Tech Dark, Salon Glow). Premium preview is free; downloading a
  premium flyer offers a **one-time ₦500 unlock of ALL premium templates**
  charged from the member's EasyPay wallet (`premiumFlyers` flag, no watermark
  ever after). Top-ups reuse the existing bank-transfer + admin-approval deposit flow.
- Free downloads carry a small "Made with EasyFlyer by EasyPay" mark — every
  shared status is an advert, which is how a no-audience product gets its first
  users (sellers sharing flyers in WhatsApp/IG). Owner promotes only online
  (posts flyer demos in seller groups / on status), never in person.
- `index.html` is now the EasyFlyer landing page; dashboard's third quick action
  is now **Flyers**, linking to the maker. Savings Club / ajo code remains in place
  underneath (not deleted) so the pivot is reversible.
- Tests: `tests/flyer.test.cjs` (templates, ₦500 wallet unlock, canvas download,
  owner-scoped saved designs, homepage/dashboard links). Suite: 33 passing.

### Owner next steps for EasyFlyer
1. Deploy latest rules again: `firebase deploy --only firestore:rules`
   (adds the `flyers` collection; without it, "Save Design" will fail — downloading
   still works).
2. Do the earlier owner checklist (own deposit account in `deposit.html`, own
   WhatsApp number, Firebase ownership) — wallet top-ups fund premium unlocks.
3. Make 3 demo flyers for popular seller types (food seller, fashion, data seller),
   post them in 2–3 online seller WhatsApp/Telegram groups with the line
   "Make yours free — link in bio", and pin your own EasyFlyer link on your status.
4. Honest competition note: Canva is free — EasyFlyer wins on speed (1 minute),
   WhatsApp-status sizing, and Nigerian seller templates/prices in ₦. If free
   users share widely but nobody buys premium, add Paystack later and/or a
   ₦300 "remove watermark for this one flyer" micro-option.

---

## 10. UPDATE 2026-12-30 — EasyFlyer related additions

Added on top of EasyFlyer v1 (all still fully online, no physical interaction):
- **Product/business photo upload** — circle-cropped photo drawn on the flyer
  (local file only, never uploaded to a server; price badge overlaps it like a sticker).
- **Price-list mode** — "Flyer style: Price list" renders the Details box as an
  item/price panel (one item per line, `Item - ₦price`), for food/data sellers.
- **Location / offer-valid line** — optional 📍 line above the WhatsApp button.
- **Headline ideas button** — rotates seller headline presets (sale, new stock, awoof…).
- **Share button** — Web Share API with the PNG file on supported devices,
  falls back to download.
- **4 more templates** (now 10): Birthday Bash (free), New Stock Alert,
  House for Rent, Class & Lessons (premium pack unchanged at ₦500 one-time).
- Saved designs now also persist location + flyer style. Tests: 34 passing.
  (Fixed during this update: an unescaped apostrophe in a headline preset that
  the module syntax check caught.)

### Related ideas NOT yet built (pick next, if ever)
- QR code of the seller's WhatsApp chat on the flyer (scan-to-chat).
- Brand kit: save business name/logo/colours once, auto-fill every flyer.
- Community gallery: opt-in public showcase of member flyers (free ads for sellers).
- "Remove watermark for this one flyer — ₦200" micro-payment beside the ₦500 pack.
- Occasion packs: burial tribute (respectful), church programme, wedding invitation flyer.
- Bulk sizes export (download status + square in one tap).

---

## 11. UPDATE 2026-12-30 — EasyFlyer: all related additions built

Owner said "add all" for the related-features list. Built in `flyer.html` (+ `gallery.html`):

- **WhatsApp QR code** — optional toggle (on by default); draws a scan-to-chat QR
  (wa.me link, 0→234 normalisation) in the flyer's top-right corner using the
  qrcodejs library (cdnjs). If the library is unavailable/blocked, the flyer
  simply renders without a QR (graceful fallback).
- **Brand Kit** — business name, WhatsApp, location, two brand colours and a logo
  (resized locally to a small JPEG data URL) saved once on the user doc
  (`brandKit`). Auto-fills the form on every login; "Apply to this flyer" fills
  the form, sets the logo as the photo and selects the new **My Brand Kit**
  template, whose background uses the saved colours.
- **Community Gallery** (`gallery.html`, public) — "Publish to Gallery" stores a
  JPEG thumbnail + business/headline/template in the new `gallery` collection.
  Rules: public read, owner-only create/delete. Homepage hero links to it.
- **Single-flyer pass — ₦200** — `singleCredits` on the user doc. At download/share
  (and bulk export) non-premium users are offered: ₦500 all-premium unlock, or a
  ₦200 single pass (buy-or-spend logic in `ensureDownloadAccess`), or proceed
  watermarked on free templates. The pass renders that one download watermark-free.
- **Occasion templates** (all premium pack): Wedding Invite, Church Programme,
  Burial Tribute (muted/respectful). Template count: 14 (3 free + brand kit free).
- **Download All Sizes** — renders Status + Square + Portrait in one tap
  (one access check for the batch; browsers may ask to allow multiple downloads).

Tests: `tests/flyer.test.cjs` extended; suite 35 passing, all module scripts parse.
Owner reminder (unchanged): deploy `firestore.rules` again for gallery + saved designs.

---

## 12. UPDATE 2026-12-30 — EasyFlyer: presets, fonts, duplicate, download counter, gallery delete

- **Category presets** (`fCategory`): Food seller (price-list + Fresh Food template),
  Fashion, Data/phones, Salon/beauty, Birthday/event — one tap fills template, font,
  headline, details/offer and price badge (business name/WhatsApp untouched).
- **Font styles** (`fFont`): Modern Poppins, Elegant Playfair Display serif,
  Bold Oswald poster — applied to all canvas text via `FONT_MAP`, persisted per design,
  redrawn once webfonts load.
- **Duplicate design** button on saved cards (copies fields, resets download count).
- **Download counter** per saved design (`downloads` via Firestore `increment`):
  +1 on download/share, +3 on bulk export; shown on the saved card. Counter only
  tracks designs that were saved/loaded (`currentFlyerId`), never the wallet.
- **Gallery self-delete:** signed-in owners see "Delete my post" on their own
  gallery cards (`gallery.html`, rules already owner-delete).
- Tests: 36 passing, all module scripts parse.

### Bigger things still not built (need owner accounts / backend phase)
- Animated **video flyer** (canvas recording → MP4/WebM status video).
- **Photo collage** (up to 4 product photos on one flyer).
- **Paystack/Flutterwave checkout** for premium/single passes + **Cloud Functions**
  to lock wallet balances server-side — both need the owner's payment/Firebase
  server accounts and a function deploy; the manual bank-transfer approval flow
  remains the working fallback until then (see section 7 checklist #8).

---

## 13. UPDATE 2026-12-30 — Something different: EasyPay Ask (anonymous message box)

Owner asked for "something different" from flyer tweaks. Built a separate,
fully online, viral module instead of more flyer features:

- **`ask.html` (public, no login)** — `ask.html?u=USERNAME` shows the owner's
  public profile (name/avatar initial/brand colours from `publicProfiles`) and an
  anonymous message box (max 500 chars, 10s client cooldown). With no `?u=`, it
  shows a username lookup. Messages are stored with a server timestamp; the
  sender is never identified or stored.
- **Dashboard inbox** (`#inboxSection`) — copy-my-link button, open/close inbox
  toggle (`acceptingMessages` on the user doc mirrored to `publicProfiles`),
  latest 20 messages with delete. Only the owner (matched by username) can read.
- **Rules** — `publicProfiles/{username}`: public read, owner write (username
  verified against the user doc). `messages/{id}`: anyone may create (strict
  shape/size + server-time check), immutable, only the addressed owner/admin
  may read or delete.
- **Go-live caveat:** deploy `firestore.rules` again, and each user must open
  their dashboard once so `ensurePublicProfile()` creates their public mirror
  (that's what makes their ask link work). Premium users (existing
  `premiumFlyers`) get their link page in Brand Kit colours with no footer.
- Tests: `tests/anon-ask.test.cjs`; suite 39 passing, all module scripts parse.

---

## 14. UPDATE 2026-12-30 — Something else: EasyBio link-in-bio pages

Owner asked for "something else" (different from flyer tweaks and from Ask).
Built **EasyBio** — a public link page per user, reusing the `publicProfiles`
mirror from EasyPay Ask:

- **`bio.html?u=USERNAME` (public, no login)** — avatar initial, business name,
  @username, optional bio line, and up to 8 big link buttons (first highlighted)
  in Brand Kit colours. Only http(s) links render. Premium profiles hide the footer.
  No `?u=` shows a username lookup.
- **Dashboard editor** (`#bioSection`) — copy/view public link, bio-line input,
  add/remove up to 8 label+URL rows (URLs auto-prefixed with https:// and validated),
  Save writes `bioLinks`+`bioText` to the user doc and mirrors them to
  `publicProfiles` (rules now also cap `links` at 8). Sensible starter rows are
  prefilled on first open (WhatsApp placeholder + their Ask link).
- `ensurePublicProfile()` now also seeds `links`/`bioText` into the mirror.
- Tests: `tests/bio.test.cjs`; suite 42 passing, all module scripts parse.
  (One test-file regex escaping bug was caught by the suite and fixed — product code unaffected.)
- Go-live: deploy latest `firestore.rules` (links cap) as usual.

---

## 15. UPDATE 2026-12-30 — Something different again: Naija Trivia game

Owner asked for "something else / something different" after the Ask + Bio builds.
Built a genuinely different product category — an **entertainment game** (no tools,
no money movement, no login required to play):

- **`game.html` (public, playable instantly)** — pick a category (🇳🇬 Naija, ⚽ Football,
  🔬 Science, 📖 Bible, or 🎲 All Mix), answer 10 shuffled questions from a bank of
  **48 authored questions** (12 per category, verified count in tests), 20-second
  timer per question with a draining bar, scoring = 100 + time bonus (+25 streak
  bonus from 3-in-a-row), instant correct/wrong reveal, end screen with score,
  correct count, best streak and phone-local best (localStorage).
- **Share score** (Web Share API → clipboard fallback) — the viral loop: players
  challenge friends with their score text.
- **Optional leaderboard** — playing never requires an account; logged-in players
  can save their score to `quizScores` (public read rules added; graceful empty
  state until rules are deployed). Start/end screens show the top 10.
- Homepage hero gained a 🎮 Play Trivia button. Tests: `tests/game.test.cjs`;
  suite 45 passing, all module scripts parse.
- Possible later (not built): daily mixed challenge seeded by date shared by all
  players, premium categories via the existing wallet pass system, head-to-head
  friend challenges with per-friend links.

## 16. Shareable Event Countdown Pages (2026-12-30, branch arena/27ec1657-easypay)
- New standalone `countdown.html`: a live ticking countdown (days/hours/minutes/seconds, pulse each second, "It's here!" state at zero) driven entirely by link parameters (title/date/msg/color) - no login, no database.
- Maker on the same page: 5 occasion presets (wedding, birthday, exam, business launch, New Year), custom title/date-time/message, 5 colour themes; generates a shareable link with Copy, WhatsApp share, Open and a QR code of the link.
- Created countdowns are kept in localStorage (`easypay_countdowns`, max 10) with copy/open/delete - a simple "my countdowns" list on the phone.
- No params = live demo counting to next New Year. Homepage hero links to it beside Trivia. No Firestore rules needed.
- To do (owner): none technical; demo it in WhatsApp Status with a real event link.

## 17. EasyPay Market — users earn 80%, owner earns 20% (2026-12-30)
- New `market.html`: public marketplace where users sell digital products (template packs, notes, CV docs...). Search + category chips, seller name, price, "Seller keeps 80%" on every card. Browsing needs no login.
- Buy flow: signed-in buyer pays from wallet in a Firestore transaction (debit buyer, sales+1, purchase doc `purchases/{productId}_{buyerUid}` status pending with sellerCut=floor(price*0.8), commission=rest). No self-buy, no duplicate buys.
- Admin approval (`admin-sales.html`, linked from Admin hub): Approve credits seller 80% to wallet (batch) and marks paid; Reject refunds buyer in full. Owner's 20% stays with EasyPay (top-ups already land in owner's account) and the page totals commission earned/pending.
- Delivery lives in `productDeliveries/{productId}` separate from public listing; rules allow read only by seller, admin, or buyer whose purchase status=='paid'. Before approval buyers see it as pending in My Purchases.
- Dashboard `#marketSection`: list product (title/price ₦100–50,000 multiples of 5/category/desc/delivery), my listings with delete, my sales with credited vs pending earnings, link to withdraw.
- Rules: products public read + strict create; purchases validate price/title/seller against live product and commission within 15–25% (target 20%); updates to purchases admin-only. Deploy rules (see checklist) before marketplace works live.
- Honest-money note: earnings come only from real product sales — no deposit/invite commissions (old referral commissions remain off). Future: Cloud Functions to move balance changes server-side (existing phase-2 TODO) before scaling payouts.

## 18. Market Affiliates — referrers earn 10% + 10% (2026-12-30)
- Each sale now pays four ways. Affiliate cuts (10% of price to the seller's referrer, 10% to the buyer's referrer) are funded half from the seller's 80% and half from EasyPay's 20%: seller keeps 80% (no referrers) / 75% (one side) / 70% (both), owner keeps 20% / 15% / 10%. Owner always earns; referrers always get their full 10%.
- Referral linkage reuses the existing system: a user's referral code is their username; each user doc's `referral` field stores their referrer's code (entered at signup or via register.html?ref=USERNAME invite links from referral.html).
- Listings stamp sellerReferrerCode (+ resolved sellerReferrerUid via publicProfiles) at creation; purchases snapshot both sides' referrer codes/uids and amounts (refSellerAmt/refBuyerAmt) inside the buy transaction, with a split preview in the confirm dialog.
- Admin approval recomputes the authoritative split (resolving codes to uids via the users collection, so a referrer without a publicProfiles mirror still gets paid), then credits seller + both referrers in one batch and stores the final amounts. Admin Sales table shows both affiliate lines and the owner's final cut.
- Dashboard Market section shows affiliate earnings (from referrals' sales + from their purchases) for paid sales.
- Rules: products validate/immutably stamp sellerReferrerCode; purchases validate codes against the product and the buyer's own doc, amounts are 0 or floor(price/10), and sellerCut+commission+refSellerAmt+refBuyerAmt == price with commission 10-25% and sellerCut 60-80% of price. Referrers may read sales they earn from. Deploy rules as usual.

## 19. Affiliate cuts funded from the owner's share (supersedes §18 funding)
- Per owner's instruction, both 10% affiliate cuts now come entirely from EasyPay's (owner's) 20% share. The seller always keeps the full 80% (rules now require sellerCut*5 == price*4; prices are multiples of 5 so this is exact).
- Owner's per-sale remainder: 20% with no referrers, 10% with one side referred, ₦0 when both the seller's and buyer's referrers are paid on the same sale.
- Updated in market.html splitAmounts + hero/card copy, admin-sales.html computeSplit + copy, dashboard Market copy ("affiliate cuts never touch your share"), and firestore.rules bounds (commission >= 0, <= 25% tolerance; four-way sum unchanged).
