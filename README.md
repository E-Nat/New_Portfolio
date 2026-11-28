# E-Nat — Advanced Animated Liquid Glass Portfolio

> Premium personal developer portfolio built with **React + Vite**, **Motion for React (`motion/react`)**, and a strict monochrome **Liquid Glass** aesthetic. Features cinematic entrance animations, interactive custom cursor & spotlight, mouse parallax, 3D hover physics, and full-page section-by-section scrolling.

---

## 🌟 Visual Identity & Design System

- **Strict Monochrome Palette**: Exclusively constructed using `#000000`, `#FFFFFF`, and neutral greys. Strictly zero colorful accents or gradients.
- **Dual Themes**:
  - **Light Mode**: Pure white background (`#FFFFFF`), solid black typography (`#000000`), subtle translucent glass layers, and thin neutral borders.
  - **Dark Mode**: Obsidian background (`#050505`), crisp white typography (`#FFFFFF`), and soft grey glass reflections.
  - **Anti-FOUC Initialization**: Persists in `localStorage` (`enat_portfolio_theme`) and respects `prefers-color-scheme`.
- **Liquid Glass Aesthetics**: `backdrop-filter: blur(16px - 28px)`, delicate inner highlights (`box-shadow: inset 0 1px 1px ...`), ambient monochrome floating fluid background, and interactive 3D folder tilt.

---

## ✨ Advanced Animation & Interactive Hover Systems

### 1. Interactive Custom Cursor & Spotlight (Desktop)
- **Sharp Dot & Spring Ring**: Follows the cursor with smooth spring damping.
- **Contextual Hover Expansion**: Ring expands over clickable navigation links, social icons, and buttons.
- **Project Card Badge**: Morphs into an interactive monochrome badge reading **`VIEW PROJECT`** when hovering over project cards.
- **Soft Ambient Spotlight**: Circular radial gradient softly illuminates monochrome glass layers behind the cursor.
- **Mobile & Reduced Motion**: Automatically disabled on touch screens and when `prefers-reduced-motion` is active.

### 2. Cinematic Hero Opening & Mouse Parallax
- **Masked Letter-by-Letter Reveal**: Heading `"Hi, I'm E-Nat."` reveals each letter moving upward from behind an `overflow: hidden` clipping mask with spring physics.
- **Multi-Layer Parallax**: Content and the 3D portfolio folder shift at opposing speeds as the mouse moves across the hero section, returning smoothly to center when the cursor leaves.
- **Sliding Arrow Swap**: Primary CTA button (`View My Work`) features an expanding monochrome fill and a diagonal arrow icon swap on hover.

### 3. Realistic 3D Tilt & Glass Physics
- **Portfolio Glass Folder**: Dynamic 3D tilt calculated from cursor position with a moving radial reflection sheen.
- **Project Cards**: Perspective 3D tilt, subtle card lift (`-6px`), image scale transitions, and diagonal arrow hover animations.
- **Skill Cards**: Pointer-following glass reflection sheen, circular icon hover scaling with 4° spring tilt, and border brightness changes.

### 4. Navigation Innovations
- **Vertical Rolling Text**: Navigation links roll vertically on hover, replacing the resting label with an animated replica.
- **Animated LayoutId Glass Pill**: A floating glass capsule smoothly glides behind the active navigation item as you scroll or click.

---

## 🚀 Sections & Slide Architecture

1. **Home (`#home`)**: Hero introduction, letter-by-letter reveal, 3D floating folder, and mouse parallax.
2. **About Me & My Skills (`#about` / `#skills`)**: Slide-in heading, progressive paragraph reveal, and circular monochrome glass tech icons across 4 categories (Frontend, Mobile, Backend, DevOps).
3. **Projects (`#projects`)**: Featured project cards with category filters, 3D tilt, and "VIEW PROJECT" cursor interactions.
4. **Why Me / Experience (`#why-me`)**: 4 Value Pillars (*Clean Architecture & UI*, *Modern Frontend Engineering*, *DevOps & Practical Tooling*, *High Ownership & Teamwork*) and student-developer milestone timeline.
5. **Contact (`#contact`)**: Direct communication cards, glass contact form, and footer.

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
