# E-Nat — Full-Page Animated Liquid Glass Portfolio

> Premium personal developer portfolio built with **React + Vite**, **Framer Motion**, and a strict monochrome **Liquid Glass** aesthetic. Features section-by-section full-page scrolling, smooth slide transitions, and responsive motion design.

---

## 🌟 Visual Identity & Design System

- **Strict Monochrome Palette**: Constructed exclusively with `#000000`, `#FFFFFF`, and neutral greys. Strictly zero colorful accents or gradients.
- **Dual Themes**:
  - **Light Mode**: Pure white background (`#FFFFFF`), solid black typography (`#000000`), subtle translucent glass layers, and thin neutral borders.
  - **Dark Mode**: Obsidian background (`#050505`), crisp white typography (`#FFFFFF`), and soft grey glass reflections.
  - **Anti-FOUC Initialization**: Persists in `localStorage` (`enat_portfolio_theme`) and respects `prefers-color-scheme`.
- **Liquid Glass Aesthetics**: `backdrop-filter: blur(16px - 24px)`, delicate inner highlights (`box-shadow: inset 0 1px 1px ...`), ambient monochrome floating fluid background, and interactive 3D folder tilt.

---

## 🚀 Full-Page Scroll & Section Architecture

### 1. Controlled Slide Experience
- Each major section occupies approximately `100vh` on desktop like a presentation slide.
- Native CSS Scroll Snapping (`scroll-snap-type: y mandatory` on desktop, `proximity` on mobile).
- Smooth keyboard navigation (`ArrowDown`, `ArrowUp`, `PageDown`, `PageUp`, `Home`, `End`).
- Minimal monochrome **Scroll Progress Indicator** on the right side with one-click section navigation.

### 2. Sections
1. **Home (`#home`)**:
   - Word-by-word heading reveal for `"Hi, I'm E-Nat."`.
   - Staggered status badges (`4th Year`, `Looking for Job`).
   - Floating 3D liquid-glass portfolio folder with mouse tilt.
   - Interactive CTA button (`View My Work →`).
2. **About Me & My Skills (`#about` / `#skills`)**:
   - Slide-in heading `"About Me ↘"`.
   - Progressive reveal of narrative paragraphs.
   - Circular monochrome glass skill cards with staggered entrance and hover scaling/rotation across 4 categories (Frontend, Mobile, Backend, DevOps).
3. **Featured Projects (`#projects`)**:
   - Staggered project cards with thumbnail zoom and category filter tabs.
   - Subtle 3D tilt on card hover and staggered tech stack tags.
4. **Why Me / Experience (`#why-me`)**:
   - 4 Value Pillars (*Clean Architecture & UI*, *Modern Frontend Engineering*, *DevOps & Practical Tooling*, *High Ownership & Teamwork*).
   - Milestone timeline highlighting software developer internship experience and 4th-year study at ACLEDA University of Business.
5. **Contact (`#contact`)**:
   - Direct communication pills (Email, LinkedIn, GitHub).
   - Liquid glass contact form with input validation and feedback toast.
   - Minimalist glass footer.

---

## 💻 How to Run Locally

```powershell
# Start local development server
npm.cmd run dev

# Run production build (verified error-free)
npm.cmd run build

# Preview production build
npm.cmd run preview
```
