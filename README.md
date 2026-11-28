# E-Nat — 3D Animated Liquid Glass Developer Portfolio

> Premium personal developer portfolio built with **React + Vite**, **Motion for React (`motion/react`)**, and a strict monochrome **Liquid Glass** aesthetic. Features cinematic entrance animations, interactive custom cursor & spotlight, mouse parallax, full-page scrolling, and a **Cinematic 3D Warp Carousel** in the Projects section.

---

## 🌟 Visual Identity & Design System

- **Strict Monochrome Palette**: Exclusively constructed using `#000000`, `#FFFFFF`, and neutral greys. Strictly zero colorful accents or gradients.
- **Dual Themes**:
  - **Light Mode**: Pure white background (`#FFFFFF`), solid black typography (`#000000`), subtle translucent glass layers, and thin neutral borders.
  - **Dark Mode**: Obsidian background (`#050505`), crisp white typography (`#FFFFFF`), and soft grey glass reflections.
  - **Anti-FOUC Initialization**: Persists in `localStorage` (`enat_portfolio_theme`) and respects `prefers-color-scheme`.
- **Liquid Glass Aesthetics**: `backdrop-filter: blur(16px - 28px)`, delicate inner highlights (`box-shadow: inset 0 1px 1px ...`), ambient monochrome floating fluid background, and interactive 3D folder tilt.

---

## 🌀 Cinematic 3D Warp Carousel (Section 03 — Projects)

Adapted from the WarpCarousel 3D ring principles:
- **Realistic 3D Depth**: Depth retreat using `translateZ(-260px)`, 3D perspective Y-axis rotation (`rotateY(-28deg)` / `28deg`), and scaling transitions.
- **Fluid Transition Flow**:
  - The active card is centered, fully sharp, prominent, and interactive.
  - Adjacent cards peek from the 3D wings in realistic perspective without cluttering the screen.
  - On navigation, the current card swings backward into depth while the approaching card rotates toward the viewer and smoothly scales up to center.
- **Multimodal Interaction**:
  - **Previous / Next Buttons**: Monochrome circular glass buttons with spring feedback.
  - **Mouse Drag**: Natural drag physics on desktop with velocity and momentum settling.
  - **Touch Swipe**: Responsive swipe gesture on mobile and tablets.
  - **Keyboard Navigation**: Press `ArrowLeft` or `ArrowRight` to transition projects.
  - **Direct Peeking Click**: Clicking a partially visible side card instantly brings it to center.
- **Editorial Project Card Layout**: Screenshot showcase with category tag, project counter (`#01`, `#02`, etc.), large title, subtitle, full description, tech stack tags, and direct `Code` & `Demo` action buttons.

---

## ✨ Advanced Animation & Interactive Systems

1. **Interactive Custom Cursor & Spotlight (Desktop)**:
   - Sharp inner dot and spring-following outer ring.
   - Morphs into an interactive badge reading **`VIEW PROJECT`** when hovering over project cards.
   - Soft circular spotlight illuminating the monochrome layers.
2. **Cinematic Hero Opening & Mouse Parallax**:
   - Masked letter-by-letter reveal for `"Hi, I'm E-Nat."`.
   - Content and 3D portfolio folder shift in opposing directions based on cursor position.
   - Primary CTA button (`View My Work`) with expanding monochrome fill and sliding arrow swap.
3. **Vertical Rolling Text Navigation**:
   - Nav items roll vertically on hover and feature a floating glass indicator (`layoutId="activeNavIndicator"`).
4. **Full-Page Presentation Slides**:
   - 5 presentation slides (`Home`, `About & Skills`, `Projects`, `Why Me`, `Contact`) with controlled scroll snapping on desktop and natural scrolling on mobile.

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
