# E-Nat — Personal Developer Portfolio

> Premium personal developer portfolio built with **React + Vite**, **Motion for React (`motion/react`)**, and a strict monochrome **Liquid Glass** aesthetic. Features full-page presentation scrolling, cinematic entrance animations, interactive custom cursor & spotlight, mouse parallax, 3D Warp Carousel projects, and a full-screen **Editorial Contact Section** with floating portrait and animated SVG curve.

---

## 🌟 Visual Identity & Design System

- **Strict Monochrome Palette**: Exclusively constructed using `#000000`, `#FFFFFF`, and neutral greys. Strictly zero colorful accents or gradients.
- **Dual Themes**:
  - **Light Mode**: Pure white background (`#FFFFFF`), solid black typography (`#000000`), subtle translucent glass layers, and thin neutral borders.
  - **Dark Mode**: Obsidian background (`#050505`), crisp white typography (`#FFFFFF`), and soft grey glass reflections.
  - **Anti-FOUC Initialization**: Persists in `localStorage` (`enat_portfolio_theme`) and respects `prefers-color-scheme`.
- **Liquid Glass Aesthetics**: `backdrop-filter: blur(16px - 28px)`, delicate inner highlights (`box-shadow: inset 0 1px 1px ...`), ambient monochrome floating fluid background, and interactive 3D card physics.

---

## 🎯 5 Presentation Sections

1. **Home (`#home`)**: Hero introduction with letter-by-letter masked heading entrance, 3D floating folder, and mouse parallax.
2. **About Me & My Skills (`#about` / `#skills`)**: Slide-in heading, progressive paragraph reveal, and circular monochrome glass tech icons across 4 categories (Frontend, Mobile, Backend, DevOps).
3. **Featured Projects (`#projects`)**: 3D Warp perspective carousel with translateZ depth recession, 3D Y-axis rotation, drag/touch gestures, and category filters.
4. **Why Me / Experience (`#why-me`)**: 4 Value Pillars (*Clean Architecture & UI*, *Modern Frontend Engineering*, *DevOps & Practical Tooling*, *High Ownership & Teamwork*) and student-developer milestone timeline.
5. **Section 05 — Final Contact (`#contact`)**:
   - **Main Heading**: `"Let's Build Something."` with staggered line reveals.
   - **Editorial Narrative**: Introduction reflecting 4th-year CSE student status and open job/internship availability.
   - **Vertical Contact List**: Email, GitHub, LinkedIn, and Resume/CV with hover translation (`x: 8px`), icon scale, and diagonal arrow transition.
   - **Floating 3D Portrait Frame**: Profile photo in a thin-bordered glass frame with dynamic 3D tilt tracking cursor position.
   - **Animated SVG Curved Line**: Decorative path drawing smoothly across the lower section toward the portrait frame.
   - **Final Minimal Footer**: Copyright `© 2026 E-Nat.`, `Designed & Developed by E-Nat.`, and smooth `Back to Top` button.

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
