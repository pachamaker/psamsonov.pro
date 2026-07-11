# NextUp Landing & Comparison Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship an EN-only NextUp product landing at `/nextup/` and a `NextUp vs InYourFace` comparison page at `/nextup/vs-inyourface/`, both linking to the App Store, before launch traffic starts.

**Architecture:** A dedicated Hugo content section `nextup` with its **own** layouts (`layouts/nextup/`) and stylesheet (`assets/css/nextup.css`), fully isolated from the CV site's layouts. Content copy lives in one data file (`data/nextup.yaml`) so both pages stay DRY and the two launch-time values (App Store URL, Formspree endpoint) are a single edit.

**Tech Stack:** Hugo Extended ≥ 0.145, plain HTML/CSS (no JS framework), Formspree for the email form. Deployed by building `public/` and uploading to the existing nginx VPS (out of scope for this plan — done by the site owner).

---

## Context an implementer needs

- Site config `hugo.toml`: bilingual (`content/en`, `content/ru`), `defaultContentLanguageInSubdir=false` (English lives at the root, so `content/en/nextup/` → `/nextup/`), `relativeURLs=true`, `canonifyURLs=true`, `disableKinds=["taxonomy"]`.
- The CV site uses `layouts/_default/*` + `layouts/partials/layout/head.html` (which **hardcodes** `<title>`). **Do not modify those** — the nextup section gets its own `baseof.html` with its own `<head>`, so the CV site is untouched.
- Existing files `content/en/nextup-privacy.md` and `content/en/nextup-support.md` (+ RU pairs) render `/nextup/privacy/` and `/nextup/support/` via `url:` front-matter overrides. They are **separate files**, not part of the new `nextup/` section — no collision with the section's `/nextup/` index.
- Build & check locally:
  ```bash
  cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro"
  hugo --minify --baseURL "https://psamsonov.pro/"
  ```
  The HTML minifier strips attribute quotes — when asserting output, grep for **visible text**, not attribute syntax.
- Branch: work continues on `feat/nextup-landing` (already created; the design spec is committed there).

## File structure (what each file owns)

| File | Responsibility |
|---|---|
| `data/nextup.yaml` | All copy: hero, features, comparison rows + the 2 launch-swap values |
| `assets/css/nextup.css` | "Calm Pro" theme, scoped to `body.nx`; responsive rules |
| `layouts/nextup/baseof.html` | Standalone shell: `<head>` (dynamic title/meta/OG + css), nav, main block, footer |
| `layouts/partials/nextup/nav.html` | Minimal product nav (Features · vs InYourFace · Buy) |
| `layouts/partials/nextup/footer.html` | Footer (Privacy · Support · © · psamsonov.pro) |
| `layouts/nextup/list.html` | Landing page (hero → features → mini-comparison → email) |
| `layouts/nextup/single.html` | Comparison page (full table + narrative + CTA) |
| `content/en/nextup/_index.md` | Landing front-matter (SEO title/description) |
| `content/en/nextup/vs-inyourface.md` | Comparison front-matter + narrative prose |
| `static/images/nextup/overlay.gif` | Hero media (provided by owner) |

---

## Task 1: Content data file

**Files:**
- Create: `data/nextup.yaml`

- [ ] **Step 1: Write the data file**

```yaml
# NextUp landing content. EN-only.
# ── Swap these two before sending traffic ──────────────────
appStoreURL: "#"           # → real App Store product URL when the app is approved
formspreeEndpoint: "#"     # → https://formspree.io/f/XXXXXXXX after creating the form
# ───────────────────────────────────────────────────────────

hero:
  badge: "The InYourFace alternative"
  h1: "Buy once. Never miss a meeting."
  subhead: "A fullscreen overlay that makes it impossible to miss your next call. No subscription. No network. Just $14.99, forever."
  cta: "Download on the App Store"
  price: "$14.99 · lifetime"
  media: "images/nextup/overlay.gif"
  mediaAlt: "NextUp fullscreen meeting overlay on macOS"

features:
  - title: "Overlay on every monitor"
    body: "One panel per display — the alert covers them all, so you can't miss it."
  - title: "One-tap Join"
    body: "NextUp finds the meeting link (Zoom, Meet, Teams, Webex) and joins in a click."
  - title: "Zero network"
    body: "No account, no analytics, no tracking. Your calendar never leaves your Mac."
  - title: "Five languages"
    body: "English, Russian, German, French, and Japanese out of the box."

# Full comparison — used on both pages. `win: true` = NextUp is objectively better.
comparison:
  - label: "Price"
    nextup: "$14.99 one-time"
    rival: "$69 lifetime · $3.99/mo · $24.99/yr"
    win: true
  - label: "Pricing model"
    nextup: "Buy once, own forever"
    rival: "Subscription or $69 lifetime"
    win: false
  - label: "Built for"
    nextup: "The unmissable fullscreen overlay"
    rival: "Fullscreen alerts"
    win: false
  - label: "Overlay on every monitor"
    nextup: "✓"
    rival: "✓"
    win: false
  - label: "Privacy"
    nextup: "Zero network · no account · no tracking"
    rival: "License activation, cross-device"
    win: true
  - label: "One-tap Join"
    nextup: "✓"
    rival: "✓"
    win: false
  - label: "Platforms"
    nextup: "Mac"
    rival: "Mac, Windows, iOS, Watch"
    win: false

# Subset of comparison labels shown in the landing mini-table
miniComparison:
  - "Price"
  - "Pricing model"
  - "Privacy"
```

- [ ] **Step 2: Verify the build still passes**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && hugo --minify --baseURL "https://psamsonov.pro/" 2>&1 | grep -Ei "error|warn" || echo "clean"
```
Expected: `clean` (a data file alone renders nothing yet).

- [ ] **Step 3: Commit**

```bash
git add data/nextup.yaml
git commit -m "feat(nextup): add landing content data file"
```

---

## Task 2: Calm Pro stylesheet

**Files:**
- Create: `assets/css/nextup.css`

- [ ] **Step 1: Write the stylesheet**

```css
/* NextUp product pages — "Calm Pro" theme. Scoped to body.nx. */
:root{
  --nx-bg:#0b1220; --nx-bg2:#131c31; --nx-card:#141f38; --nx-border:#24304d;
  --nx-text:#dbe3f4; --nx-muted:#8ba0c9; --nx-accent:#4f7cff;
  --nx-win:#5fd38a; --nx-win-bg:#12301f; --nx-white:#f4f7ff; --nx-maxw:1040px;
}
*{box-sizing:border-box}
body.nx{margin:0;background:var(--nx-bg);color:var(--nx-text);line-height:1.55;
  font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Segoe UI",Roboto,sans-serif;
  -webkit-font-smoothing:antialiased}
body.nx a{color:inherit;text-decoration:none}
.nx-btn{display:inline-block;background:var(--nx-white);color:#0b1220;font-weight:600;
  border-radius:10px;padding:12px 20px;font-size:15px;border:none;cursor:pointer;
  transition:transform .15s ease}
.nx-btn:hover{transform:translateY(-1px)}
.nx-btn-sm{padding:7px 14px;font-size:13px}
.nx-price{color:var(--nx-muted);font-size:14px}

/* nav */
.nx-nav{display:flex;align-items:center;justify-content:space-between;
  max-width:var(--nx-maxw);margin:0 auto;padding:20px 24px}
.nx-logo{font-weight:700;color:#fff;font-size:17px}
.nx-nav nav{display:flex;align-items:center;gap:22px;font-size:14px;color:var(--nx-muted)}
.nx-nav nav a:hover{color:#fff}

/* hero */
.nx-hero{max-width:var(--nx-maxw);margin:0 auto;padding:56px 24px 40px;
  display:grid;grid-template-columns:1.05fr 1fr;gap:40px;align-items:center}
.nx-badge{display:inline-block;font-size:12px;letter-spacing:.06em;text-transform:uppercase;
  color:var(--nx-accent);border:1px solid var(--nx-border);border-radius:20px;padding:4px 12px}
.nx-hero h1{font-size:44px;line-height:1.08;letter-spacing:-.02em;color:var(--nx-white);margin:18px 0 0}
.nx-sub{color:var(--nx-muted);font-size:17px;margin:16px 0 24px;max-width:34ch}
.nx-cta-row{display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.nx-center{justify-content:center;margin-top:28px}
.nx-hero-media img{width:100%;border-radius:14px;border:1px solid var(--nx-border);display:block}

/* features */
.nx-features{max-width:var(--nx-maxw);margin:0 auto;padding:40px 24px;
  display:grid;grid-template-columns:repeat(4,1fr);gap:22px}
.nx-feature h3{color:var(--nx-white);font-size:17px;margin:0 0 8px}
.nx-feature p{color:var(--nx-muted);font-size:14px;margin:0}

/* comparison table */
.nx-mini,.nx-vs{max-width:var(--nx-maxw);margin:0 auto;padding:40px 24px}
.nx-mini h2,.nx-vs h1{color:var(--nx-white);font-size:28px;letter-spacing:-.01em}
.nx-table-wrap{overflow-x:auto;border:1px solid var(--nx-border);border-radius:12px;margin:18px 0}
.nx-table{width:100%;border-collapse:collapse;font-size:14px}
.nx-table th,.nx-table td{padding:12px 14px;text-align:left;border-top:1px solid #1c2740}
.nx-table thead th{background:var(--nx-bg2);color:var(--nx-muted);border-top:none}
.nx-table .nx-col{background:var(--nx-card);color:#fff;
  border-left:2px solid var(--nx-accent);border-right:2px solid var(--nx-accent)}
.nx-table thead .nx-col{color:#fff;font-weight:700}
.nx-table .nx-win{background:var(--nx-win-bg);color:var(--nx-win);font-weight:700;
  border-left:2px solid var(--nx-win)}
.nx-rowlabel{color:var(--nx-muted)}
.nx-link{color:var(--nx-accent);font-size:15px}
.nx-prose{color:var(--nx-muted);font-size:16px;max-width:60ch;margin:8px 0 0}
.nx-prose strong{color:var(--nx-white)}

/* email */
.nx-email{max-width:var(--nx-maxw);margin:0 auto;padding:40px 24px 20px}
.nx-email h2{color:var(--nx-white);font-size:24px}
.nx-form{display:flex;gap:12px;margin-top:16px;max-width:460px;flex-wrap:wrap}
.nx-form input{flex:1;min-width:200px;background:#0e1830;border:1px solid var(--nx-border);
  border-radius:10px;padding:12px 14px;color:var(--nx-text);font-size:15px}

/* footer */
.nx-footer{border-top:1px solid var(--nx-border);margin-top:40px}
.nx-footer-inner{max-width:var(--nx-maxw);margin:0 auto;padding:24px;display:flex;
  justify-content:space-between;align-items:center;color:var(--nx-muted);font-size:14px;flex-wrap:wrap;gap:12px}
.nx-footer-inner nav{display:flex;gap:20px}
.nx-footer-inner a:hover{color:#fff}

/* responsive */
@media (max-width:820px){
  .nx-hero{grid-template-columns:1fr;padding-top:36px}
  .nx-hero h1{font-size:34px}
  .nx-features{grid-template-columns:1fr 1fr}
}
@media (max-width:480px){
  .nx-features{grid-template-columns:1fr}
  .nx-hero h1{font-size:30px}
  .nx-nav nav{gap:14px}
}
```

- [ ] **Step 2: Commit** (the CSS is compiled only when a layout references it in Task 3; nothing to assert yet)

```bash
git add assets/css/nextup.css
git commit -m "feat(nextup): add Calm Pro stylesheet"
```

---

## Task 3: Landing page (shell + partials + list layout + content)

This task produces the first rendering page at `/nextup/`.

**Files:**
- Create: `layouts/nextup/baseof.html`
- Create: `layouts/partials/nextup/nav.html`
- Create: `layouts/partials/nextup/footer.html`
- Create: `layouts/nextup/list.html`
- Create: `content/en/nextup/_index.md`

- [ ] **Step 1: Write the standalone shell** — `layouts/nextup/baseof.html`

```html
<!DOCTYPE html>
<html lang="{{ .Site.Language.Lang }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  {{ $title := .Title }}{{ with .Params.seo_title }}{{ $title = . }}{{ end }}
  <title>{{ $title }}</title>
  {{ with .Params.description }}<meta name="description" content="{{ . }}">{{ end }}
  <link rel="canonical" href="{{ .Permalink }}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{{ $title }}">
  {{ with .Params.description }}<meta property="og:description" content="{{ . }}">{{ end }}
  <meta property="og:url" content="{{ .Permalink }}">
  <meta property="og:image" content="{{ .Site.Data.nextup.hero.media | absURL }}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="{{ "favicon.png" | relURL }}">
  {{ $css := resources.Get "css/nextup.css" | minify | fingerprint }}
  <link rel="stylesheet" href="{{ $css.RelPermalink }}">
</head>
<body class="nx">
  {{ partial "nextup/nav.html" . }}
  <main>{{ block "main" . }}{{ end }}</main>
  {{ partial "nextup/footer.html" . }}
</body>
</html>
```

- [ ] **Step 2: Write the nav partial** — `layouts/partials/nextup/nav.html`

```html
<header class="nx-nav">
  <a class="nx-logo" href="{{ "nextup/" | relLangURL }}">⏰ NextUp</a>
  <nav>
    <a href="{{ "nextup/" | relLangURL }}#features">Features</a>
    <a href="{{ "nextup/vs-inyourface/" | relLangURL }}">vs InYourFace</a>
    <a class="nx-btn nx-btn-sm" href="{{ .Site.Data.nextup.appStoreURL }}">Buy</a>
  </nav>
</header>
```

- [ ] **Step 3: Write the footer partial** — `layouts/partials/nextup/footer.html`

```html
<footer class="nx-footer">
  <div class="nx-footer-inner">
    <span>© {{ now.Year }} Pavel Samsonov</span>
    <nav>
      <a href="{{ "nextup/privacy/" | relLangURL }}">Privacy</a>
      <a href="{{ "nextup/support/" | relLangURL }}">Support</a>
      <a href="{{ .Site.BaseURL }}">psamsonov.pro</a>
    </nav>
  </div>
</footer>
```

- [ ] **Step 4: Write the landing layout** — `layouts/nextup/list.html`

```html
{{ define "main" }}
{{ $d := .Site.Data.nextup }}
<section class="nx-hero">
  <div class="nx-hero-copy">
    <span class="nx-badge">{{ $d.hero.badge }}</span>
    <h1>{{ $d.hero.h1 }}</h1>
    <p class="nx-sub">{{ $d.hero.subhead }}</p>
    <div class="nx-cta-row">
      <a class="nx-btn" href="{{ $d.appStoreURL }}">{{ $d.hero.cta }}</a>
      <span class="nx-price">{{ $d.hero.price }}</span>
    </div>
  </div>
  <div class="nx-hero-media">
    <img src="{{ $d.hero.media | relURL }}" alt="{{ $d.hero.mediaAlt }}">
  </div>
</section>

<section class="nx-features" id="features">
  {{ range $d.features }}
  <div class="nx-feature">
    <h3>{{ .title }}</h3>
    <p>{{ .body }}</p>
  </div>
  {{ end }}
</section>

<section class="nx-mini">
  <h2>NextUp vs InYourFace</h2>
  <div class="nx-table-wrap">
    <table class="nx-table">
      <thead><tr><th></th><th class="nx-col">NextUp</th><th>InYourFace</th></tr></thead>
      <tbody>
        {{ range $d.comparison }}
          {{ if in $d.miniComparison .label }}
          <tr>
            <td class="nx-rowlabel">{{ .label }}</td>
            <td class="nx-col {{ if .win }}nx-win{{ end }}">{{ .nextup }}</td>
            <td>{{ .rival }}</td>
          </tr>
          {{ end }}
        {{ end }}
      </tbody>
    </table>
  </div>
  <a class="nx-link" href="{{ "nextup/vs-inyourface/" | relLangURL }}">Full comparison →</a>
</section>

<section class="nx-email">
  <h2>Get notified about updates &amp; the iOS app</h2>
  <form action="{{ $d.formspreeEndpoint }}" method="POST" class="nx-form">
    <input type="email" name="email" placeholder="you@example.com" required>
    <button type="submit" class="nx-btn">Notify me</button>
  </form>
</section>
{{ end }}
```

- [ ] **Step 5: Write the landing content** — `content/en/nextup/_index.md`

```markdown
---
title: "NextUp — Buy once, never miss a meeting"
seo_title: "NextUp — Buy once, never miss a meeting | InYourFace alternative for Mac"
description: "Lifetime fullscreen meeting reminder for Mac. $14.99 once, no subscription, zero network. The InYourFace alternative."
---
```

- [ ] **Step 6: Build**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && hugo --minify --baseURL "https://psamsonov.pro/" 2>&1 | grep -Ei "error|warn" || echo "clean"
```
Expected: `clean`.

- [ ] **Step 7: Assert the landing rendered correctly**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && \
for s in "Buy once. Never miss a meeting." "The InYourFace alternative" "Overlay on every monitor" "Zero network" "Full comparison" "Notify me"; do \
  grep -qF "$s" public/nextup/index.html && echo "OK: $s" || echo "MISSING: $s"; done && \
grep -qF "<title>NextUp — Buy once, never miss a meeting | InYourFace alternative for Mac</title>" public/nextup/index.html && echo "OK: title" || echo "MISSING: title"
```
Expected: all lines print `OK:`.

- [ ] **Step 8: Commit**

```bash
git add layouts/nextup/baseof.html layouts/partials/nextup/ layouts/nextup/list.html content/en/nextup/_index.md
git commit -m "feat(nextup): add product landing page at /nextup/"
```

---

## Task 4: Comparison page `/nextup/vs-inyourface/`

**Files:**
- Create: `layouts/nextup/single.html`
- Create: `content/en/nextup/vs-inyourface.md`

- [ ] **Step 1: Write the comparison layout** — `layouts/nextup/single.html`

```html
{{ define "main" }}
{{ $d := .Site.Data.nextup }}
<section class="nx-vs">
  <h1>{{ .Title }}</h1>
  <div class="nx-table-wrap">
    <table class="nx-table">
      <thead><tr><th></th><th class="nx-col">⏰ NextUp</th><th>InYourFace</th></tr></thead>
      <tbody>
        {{ range $d.comparison }}
        <tr>
          <td class="nx-rowlabel">{{ .label }}</td>
          <td class="nx-col {{ if .win }}nx-win{{ end }}">{{ .nextup }}</td>
          <td>{{ .rival }}</td>
        </tr>
        {{ end }}
      </tbody>
    </table>
  </div>
  <div class="nx-prose">{{ .Content }}</div>
  <div class="nx-cta-row nx-center">
    <a class="nx-btn" href="{{ $d.appStoreURL }}">{{ $d.hero.cta }}</a>
    <span class="nx-price">{{ $d.hero.price }}</span>
  </div>
</section>
{{ end }}
```

- [ ] **Step 2: Write the comparison content** — `content/en/nextup/vs-inyourface.md`

```markdown
---
title: "NextUp vs InYourFace"
seo_title: "NextUp vs InYourFace: lifetime meeting reminder for Mac"
description: "InYourFace went subscription. NextUp is a one-time $14.99 alternative with the same unmissable overlay and zero network."
---

InYourFace pioneered the fullscreen meeting alert — then moved to a subscription
(plus a $69 lifetime license). NextUp gives you the same unmissable overlay for a
**one-time $14.99**, with zero network access and no account.

Both apps cover every monitor and join your call in one tap. InYourFace still wins
on platform breadth today — Windows, iOS, and Apple Watch — while NextUp is
Mac-first (iOS is on the roadmap). If you live on a Mac and want to own your
meeting reminder outright, NextUp is the cheaper, more private choice.

_Competitor pricing verified on inyourface.app/pricing, 2026-07-11._
```

- [ ] **Step 3: Build**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && hugo --minify --baseURL "https://psamsonov.pro/" 2>&1 | grep -Ei "error|warn" || echo "clean"
```
Expected: `clean`.

- [ ] **Step 4: Assert the comparison page rendered**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && \
for s in "License activation, cross-device" "Buy once, own forever" "Mac, Windows, iOS, Watch" "the cheaper, more private choice" "verified on inyourface.app"; do \
  grep -qF "$s" public/nextup/vs-inyourface/index.html && echo "OK: $s" || echo "MISSING: $s"; done && \
grep -qF "<title>NextUp vs InYourFace: lifetime meeting reminder for Mac</title>" public/nextup/vs-inyourface/index.html && echo "OK: title" || echo "MISSING: title"
```
Expected: all `OK:`.

- [ ] **Step 5: Commit**

```bash
git add layouts/nextup/single.html content/en/nextup/vs-inyourface.md
git commit -m "feat(nextup): add vs-InYourFace comparison page"
```

---

## Task 5: Hero media asset

The GIF is provided by the owner. This task places it and confirms it's wired.

**Files:**
- Create: `static/images/nextup/overlay.gif`

- [ ] **Step 1: Place the file**

Copy the provided GIF to `static/images/nextup/overlay.gif`. (Directory is created by placing the file.)

- [ ] **Step 2: Build and confirm the image is referenced and present**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && hugo --minify --baseURL "https://psamsonov.pro/" && \
test -f public/images/nextup/overlay.gif && echo "OK: asset copied" || echo "MISSING: asset" && \
grep -qF "images/nextup/overlay.gif" public/nextup/index.html && echo "OK: referenced" || echo "MISSING: reference"
```
Expected: `OK: asset copied` and `OK: referenced`.

- [ ] **Step 3: Commit**

```bash
git add static/images/nextup/overlay.gif
git commit -m "feat(nextup): add hero overlay GIF"
```

- [ ] **Step 4 (optional, non-blocking): lighter hero media**

If page weight matters, convert to MP4 + WebM (`< 2 MB`) and swap the `<img>` in `layouts/nextup/list.html` for:
```html
<video autoplay loop muted playsinline poster="{{ "images/nextup/overlay.jpg" | relURL }}"
       class="nx-hero-video">
  <source src="{{ "images/nextup/overlay.webm" | relURL }}" type="video/webm">
  <source src="{{ "images/nextup/overlay.mp4" | relURL }}" type="video/mp4">
</video>
```
Add `.nx-hero-video{width:100%;border-radius:14px;border:1px solid var(--nx-border);display:block}` to `assets/css/nextup.css`. Keep the GIF as a social-preview fallback. Commit separately.

---

## Task 6: Full verification, mobile check, and launch checklist

- [ ] **Step 1: Clean full build**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && hugo --minify --baseURL "https://psamsonov.pro/" 2>&1 | tail -12
```
Expected: build table prints, no `ERROR`/`WARN` lines.

- [ ] **Step 2: Confirm all four URLs generated**

Run:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && \
ls public/nextup/index.html public/nextup/vs-inyourface/index.html \
   public/nextup/privacy/index.html public/nextup/support/index.html && echo "OK: all pages"
```
Expected: `OK: all pages`.

- [ ] **Step 3: Mobile layout check at 375px**

Serve locally and inspect the landing at mobile width for horizontal overflow:
```bash
cd "/Users/pesamsonov/Documents/My Projects/psamsonov.pro" && hugo server --baseURL "http://localhost:1313/" &
```
Open the Browser pane at `http://localhost:1313/nextup/`, resize the viewport to 375×812, and verify:
- No horizontal page scroll (the comparison table scrolls inside its own `.nx-table-wrap`, the body does not).
- Hero stacks (copy above media), features become one column.
- Nav and footer wrap cleanly.

Stop the server when done (`kill %1`).

- [ ] **Step 4: Launch checklist (do NOT commit placeholders as final)**

Before sending traffic, the owner must set the two values in `data/nextup.yaml`:
- `appStoreURL` → real App Store URL (app "approved in days").
- `formspreeEndpoint` → `https://formspree.io/f/XXXXXXXX` (create a free Formspree form pointing to `support@psamsonov.pro`).

Then rebuild, redeploy `public/` to the VPS, and confirm both live URLs return 200 with a working App Store button.

- [ ] **Step 5: Final commit (if the optional video or any tweak was added)**

```bash
git add -A && git commit -m "chore(nextup): finalize landing verification"
```

---

## Deployment (out of scope, owner action)

Deploy is the existing manual flow: `hugo --minify`, then upload `public/` to the nginx VPS webroot. Verify:
- `https://psamsonov.pro/nextup/` and `https://psamsonov.pro/nextup/vs-inyourface/` return 200.
- App Store button works; email form submits to Formspree.
- Open the PR from `feat/nextup-landing` into `main` per the repo's one-feature-one-PR workflow.
```
