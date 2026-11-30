# Akira Toriyama (1955 – 2024) — Tribute Page

A bilingual (FR/EN), responsive editorial tribute page dedicated to **Akira Toriyama**, the legendary Japanese manga artist and character designer behind *Dragon Ball*, *Dr. Slump*, *Dragon Quest*, *Chrono Trigger*, and *Sand Land*.

This project was developed as part of the **Oasis Infobyte Internship Program – Web Development and Designing (OIBSIP), Level 2 – Task 2**.

---

## Screenshots

### Desktop Version
![Desktop Preview 1](screenshots/Desktop1.png)
![Desktop Preview 2](screenshots/Desktop2.png)

### Mobile Version
<div align="center">
  <img src="screenshots/mobile1.png" alt="Mobile Preview 1" width="380" />
  <img src="screenshots/mobile2.png" alt="Mobile Preview 2" width="380" />
</div>

---

## Project Overview

The objective of this project is to craft a respectful, passionate, and visually engaging tribute page in a **Manga Editorial** aesthetic. It combines archival photography and official artwork sourced from Wikipedia and Wikimedia Commons with smooth GSAP ScrollTrigger animations, interactive work/milestone modals, and a tribute audio player.

### Key Features Implemented:
- **Hero Portrait & Smooth Scroll Parallax:** Features a prominent archival portrait of Akira Toriyama (1982) with reversible GSAP ScrollTrigger parallax and reading progress bar.
- **Bilingual Internationalization (i18n):** Instant switching between French (`FR`) and English (`EN`) persisted in `localStorage`.
- **Dark & Light Themes:** *Collector Ink & Amber* (Dark) and *Manga Paper & Sumi Ink* (Light) themes with alternating section background colors (`.section-band`) and `localStorage` persistence.
- **Four-Paragraph Biography & Quote Block:** Detailed biographical chapters covering Toriyama's career from advertising design to *Bird Studio*, paired with a distinct styled quote block.
- **Interactive Works & Career Milestones Modal:** Clickable cards in both *Landmark Works* and *Career Milestones* open an accessible detail modal with full synopsis, role, and cultural impact.
- **Filterable & Illustrated Timeline:** Category filters (`All`, `Manga`, `Animation & Games`, `Honors`) with archival cover thumbnails for each milestone.
- **Tribute Wall & Candle Counter:** Interactive candle counter and persistent message wall stored in `localStorage`.
- **Tribute OST Audio Player:** Plays the *Dragon Ball GT — SSJ4 Sad Theme* MP3 (`assets/goku-ssj4-sad.mp3`) with synchronized header/hero controls and a Web Audio API piano fallback.
- **Accessibility:** Keyboard-navigable cards, `:focus-visible` outlines, ARIA dialog attributes, and `prefers-reduced-motion` support.

---

## Tech Stack

- **HTML5:** Semantic structure (`<header>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`, `<blockquote>`, ARIA roles).
- **CSS3:** Custom properties, CSS Grid, Flexbox, manga-panel ink shadows, CSS radial screentone pattern, and responsive media queries.
- **JavaScript (Vanilla ES6+) & GSAP:** Object-oriented controller (`ToriyamaTributeApp`), GSAP 3 + ScrollTrigger animations, i18n dictionary, modal system, `localStorage` persistence, and HTML5/Web Audio API playback.

---

## Project Structure

```text
WebDev-L2-TributePage/
│
├── assets/             # Archival photos, official covers/logos, and tribute OST MP3
├── screenshots/        # Desktop and Mobile previews
│   ├── Desktop1.png
│   ├── Desktop2.png
│   ├── mobile1.png
│   └── mobile2.png
│
├── index.html          # Semantic HTML structure and accessible modal
├── style.css           # Dark/Light themes, manga editorial styling, and responsive rules
├── script.js           # GSAP ScrollTrigger, i18n (FR/EN), modals, filters, tributes, and audio
└── README.md           # Project documentation
```

---

## Getting Started

No compilation, bundler, or external package installation is required.

1. Clone the repository:
   ```bash
   git clone https://github.com/Moonligh226/OIBSIP.git
   ```
2. Navigate into the task folder:
   ```bash
   cd OIBSIP/WebDev-L2-TributePage
   ```
3. Open `index.html` in your web browser or launch it via VS Code Live Server.

---

## Author

**Moonligh226**  
Developed for the **Oasis Infobyte Internship Program (OIBSIP)**  
Track: *Web Development & Designing*  
Official Hashtag: `#oasisinfobyte`

---

## Acknowledgements

- **Oasis Infobyte** – For organizing this practical internship program.
- **Wikipedia & Wikimedia Commons** – For archival photography and historical reference material.
- **GSAP (GreenSock)** – For ScrollTrigger scroll-driven animation tooling.
