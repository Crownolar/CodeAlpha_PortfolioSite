# ARCHKODE Portfolio

> An ARCHKODE Project · Foundation first.

A professional portfolio site built with vanilla HTML, CSS, and JavaScript. No frameworks. No shortcuts. Just clean, intentional front-end craft.

Built as part of the **CodeAlpha Frontend Development Internship**.

---

## Live Demo

[archkode-port.vercel.app](https://archkode-port.vercel.app)

---

## Features

- **Data-driven rendering** — all skills and projects are defined as JavaScript arrays; `renderSkills()` and `renderProjects()` build the DOM dynamically — no hardcoded HTML for repeating content
- **ARCHKODE brand system** — full application of brand tokens, wordmark split (`ARCH` / `KODE`), and brand stamps across nav, hero, project cards, and footer
- **Custom cursor** — a gold orb trails the mouse with lerp smoothing; expands on hoverable elements with a fill and border transition
- **Typewriter hero** — cycles through four phrases with configurable type and delete speeds and pause durations
- **Scroll reveal** — `IntersectionObserver` triggers staggered fade-up, fade-left, and fade-right animations as sections enter the viewport
- **Tilt cards** — project cards rotate on `mousemove` using 3D perspective transforms, resetting smoothly on `mouseleave`
- **Magnetic buttons** — interactive elements shift toward the cursor on hover with a configurable pull strength
- **Skill bar animation** — progress bars animate to their data-defined width when scrolled into view
- **Counter animation** — hero stats count up from zero when they enter the viewport
- **Section dot navigator** — fixed right-side dots highlight the active section and scroll to target on click
- **Scrolled header** — transparent nav gains a blurred, dark background after 30px of scroll
- **Mobile hamburger menu** — full-screen overlay nav with animated open/close transitions
- **EmailJS contact form** — real email delivery with loading state, success confirmation, and error fallback
- **ARCHKODE stamp** — CodeAlpha projects (`Noor`, `Cornerstone`) carry a branded stamp in their project cards
- **Responsive layout** — single-column stacking on mobile, two-column grid on desktop

---

## Folder Structure

```
CODEALPHA_PORTFOLIOSITE/
├── assets/
│   ├── Leadcap-profile.png
│   ├── fred.png
│   ├── Corenet.png
│   ├── Profile.png
│   ├── port.png
│   ├── archkodePf.png
│   ├── Noor.png
│   ├── Cornerstone.png
│   ├── Taskflow.png
│   ├── wapp.png
│   └── Etracker.png
├── css/
│   └── style.css
├── js/
│   └── script.js
├── index.html
└── README.md
```

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 |
| Styling | CSS3 — Grid, Flexbox, CSS Variables, Keyframe Animations |
| Logic | Vanilla JavaScript (ES6+) |
| Email | EmailJS (CDN) |
| Icons | Font Awesome 6 |
| Fonts | Playfair Display · DM Mono · Space Grotesk · Inter (Google Fonts) |

No component frameworks. No build tools. No CSS preprocessors.

---

## Design System

This project is the **primary expression** of the ARCHKODE brand token system:

```css
:root {
  --ak-arch:  #f0ece4;  /* primary text — cream    */
  --ak-kode:  #c9a96e;  /* accent — gold            */
  --ak-bg:    #0a0a0a;  /* background — deep black  */
  --ak-muted: #7a7570;  /* secondary text — warm grey */
}
```

The wordmark anatomy is the core typographic move — **ARCH** in Playfair Display bold (the craft, the artistry) paired with **KODE** in DM Mono light (the technical precision). Always rendered with weight contrast. Never the same weight.

```css
.pfBrandArch { font-family: 'Playfair Display', serif;  font-weight: 700; color: #f0ece4; }
.pfBrandKode { font-family: 'DM Mono', monospace;       font-weight: 300; color: #c9a96e; }
```

All CSS classes follow the `pf` prefix camelCase convention (`pfSkillsCard`, `pfProjectImg`, `pfMagBtn`) — maintained consistently across all three files.

---

## Data Layer

All repeating content lives as JavaScript arrays in `script.js`. To update the portfolio, edit the data — never the HTML.

**Skills** — each object defines `name`, `level` (0–100), `icon` (Font Awesome class), and `desc`:

```js
const skills = [
  { name: "React.js", level: 90, icon: "fa-brands fa-react", desc: "..." },
  // ...
];
```

**Projects** — each object defines the full card:

```js
const projects = [
  {
    title: "LEADcap",
    desc: "...",
    image: "./assets/Leadcap-profile.png", // or null for gradient fallback
    gradient: null,                         // CSS gradient string if no image
    iconClass: null,                        // FA icon class if no image
    tags: ["Featured", "Public Health"],
    tech: ["React.js", "Tailwind CSS"],
    github: "https://github.com/...",
    live: "https://...",
    featured: true,    // spans full grid width
    archkode: false,   // true adds the ARCHKODE stamp
  },
  // ...
];
```

---

## How It Works

**Rendering** — `renderSkills()` and `renderProjects()` run immediately on script load, before any interaction code. They map over their respective arrays, build HTML strings via template literals, and inject them into `#skillsGrid` and `#projectsGrid`. Stagger delays are computed from the array index so order in the data controls animation sequence.

**Project visuals** — `buildProjectVisual(project)` checks for `project.image`. If present, it renders an `<img>` tag with `object-fit: cover`. If null, it renders a gradient `<div>` with a Font Awesome icon — used for Noor and Cornerstone which carry the ARCHKODE stamp.

**Scroll reveal** — a single `IntersectionObserver` watches all `.revealUp`, `.revealLeft`, and `.revealRight` elements. On intersection it adds `.visible` (which sets `opacity: 1` and `transform: none`), then unobserves. After `renderSkills()` and `renderProjects()` inject new elements, `observeReveal()` is called again to register the dynamically created cards.

**Cursor** — the orb position uses linear interpolation (`orbX += (mouseX - orbX) * 0.1`) inside a `requestAnimationFrame` loop, creating the smooth trailing lag. The dot follows the raw mouse position directly for precision.

**EmailJS** — credentials live in a single `EJS` config object at the top of the form section. `emailjs.send()` receives a `templateParams` object whose keys map to `{{variables}}` in the EmailJS template. The button shows a spinner during the request and restores its original HTML on both success and failure.

---

## Getting Started

No installation or build step required.

```bash
# Clone the repository
git clone https://github.com/Crownolar/CodeAlpha_PortfolioSite.git

# Open in browser
open index.html
```

Or simply open `index.html` directly in any modern browser.

> **Note:** The contact form requires valid EmailJS credentials in the `EJS` config object inside `script.js` to send real emails.

---

## Responsive Behaviour

| Breakpoint | Layout |
|------------|--------|
| > 900px | Two-column about grid · Two-column project grid · Inline nav |
| ≤ 900px | Single-column stacking · Hamburger menu · Dots hidden |
| ≤ 560px | Stacked hero actions · Compressed stats row |

---

## Author

**Oriade Yusuf** · [ARCHKODE](https://archkode-port.vercel.app)

Frontend Engineer · CodeAlpha Intern · Building with intention, not shortcuts.

---

*An ARCHKODE Project · Foundation first.*