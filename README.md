# Teaching to Transform — Website

A Christ-centered nonprofit missionary scholarship website for Caleb Meer. Built with Next.js 16, Tailwind CSS, and StPageFlip (`page-flip`).

## Concept

The homepage is a wooden table with four vintage LIFE-magazine-style covers scattered on it. Each cover is a clickable CTA. Clicking opens the magazine with a realistic page-curl animation (StPageFlip). There is no persistent nav bar — only a hamburger icon (top-right) as a fallback.

---

## Development

```bash
npm run dev     # localhost:3000
npm run build   # production build
npm run lint    # ESLint check
```

---

## Placeholders Checklist

Every item below needs real content before launch.

### Photos
- [ ] Drop `cover-donate.webp` into `/public/photos/` (Caleb's portrait)
- [ ] Drop `cover-scholarship.webp` into `/public/photos/` (student photo)
- [ ] Drop `cover-newsletter.webp` into `/public/photos/`
- [ ] Drop `cover-info.webp` into `/public/photos/`
- [ ] In each magazine cover usage, replace the `background: linear-gradient(...)` with `<Image src="/photos/cover-[name].webp" ... />` — look for the comment `{/* PHOTO SWAP */}` in `src/components/MagazineCover.tsx`

### Logo
- [ ] Replace `T·2·T` text wordmark with real logo `<Image>` when final logo is ready — look for `{/* LOGO SWAP */}` comment in `src/components/MagazineCover.tsx`

### Body Copy — all marked with `{/* PLACEHOLDER */}` comments
- [ ] `src/components/magazines/DonateMagazine.tsx` — Page 1: Caleb's personal story (3 paragraphs, warm/first-person)
- [ ] `src/components/magazines/DonateMagazine.tsx` — Page 2: Mission continued (2 paragraphs, faith-forward, ends with CTA)
- [ ] `src/components/magazines/ScholarshipMagazine.tsx` — Page 1: Scholarship program description (who it serves, eligibility, what it covers)
- [ ] `src/components/magazines/InfoMagazine.tsx` — Page 1 (About): Who Caleb is, founding story, faith foundation (3 paragraphs)
- [ ] `src/components/magazines/InfoMagazine.tsx` — Page 2 (Belief): Faith statement, explicit and Christ-centered (2 paragraphs)

### Scripture
- [ ] Replace `"[Scripture quote — client to provide]" — Book Chapter:Verse` in every `MagazineFooter` (appears in all 4 magazine files)
- [ ] Replace `"[Scripture verse — client to provide]" — Book Chapter:Verse` in `InfoMagazine.tsx` Page 2 (Belief)

### External Services
- [ ] **Formspree** — In `src/components/magazines/InfoMagazine.tsx` (`InfoContact`), replace `PLACEHOLDER` in `https://formspree.io/f/PLACEHOLDER` with your real Formspree form ID — look for `{/* FORMSPREE */}` comment
- [ ] **Brevo** — In `src/components/magazines/NewsletterMagazine.tsx`, replace the dashed placeholder `<div>` with your Brevo subscription form embed code — look for `{/* BREVO EMBED */}` comment

### URLs
- [ ] **Scholarship URL** — Replace `href="#"` with your real Equipnet scholarship URL in:
  - `src/components/HamburgerNav.tsx` (SCHOLARSHIP nav link)
  - `src/components/magazines/ScholarshipMagazine.tsx` (SPONSOR A STUDENT button)
- [ ] **Newsletter URL** — Replace `href="#"` with your real Brevo hosted newsletter page URL in:
  - `src/components/HamburgerNav.tsx` (NEWSLETTER nav link)

### Metadata
- [ ] Update copyright year in `MagazineFooter` (all 4 magazine files) if needed — currently `2024`
- [ ] Update `Vol. 1 · 2024` volume label if needed — default prop in `src/components/MagazineCover.tsx`

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx          — Google Fonts, metadata
│   ├── page.tsx            — Homepage: table + 4 magazines + hamburger
│   └── globals.css         — CSS vars, film grain, base reset
└── components/
    ├── MagazineViewer.tsx  — StPageFlip modal wrapper (client-side only)
    ├── MagazineCover.tsx   — Single cover card (homepage + page 0 of each magazine)
    ├── HamburgerNav.tsx    — Hamburger icon + slide-out drawer
    ├── TornEdge.tsx        — SVG torn paper divider
    └── magazines/
        ├── DonateMagazine.tsx
        ├── ScholarshipMagazine.tsx
        ├── NewsletterMagazine.tsx
        └── InfoMagazine.tsx

public/
└── photos/                 — DROP YOUR .webp FILM PHOTOS HERE
    ├── cover-donate.webp
    ├── cover-scholarship.webp
    ├── cover-newsletter.webp
    └── cover-info.webp
```

---

## Design System

| Token | Value |
|---|---|
| `--olive` | `#3D5A3E` |
| `--cream` | `#F5F0E8` |
| `--cream-dark` | `#EDE7D9` |
| `--terracotta` | `#C07B4A` |
| `--amber` | `#D4A843` |
| `--charcoal` | `#2A2A2A` |
| `--charcoal-light` | `#3D3530` |

**Fonts:** Zilla Slab (headings) · Libre Baskerville (body) · Special Elite (labels/captions)
