# E-Nat — Personal Developer Portfolio

> Modern, minimalist monochrome developer portfolio built with **React + Vite**, featuring **Liquid Glass / Glassmorphism** design principles and clean architecture.

---

## 🌟 Visual Identity & Design System

- **Strict Monochrome Color Palette**: Exclusively constructed using pure black (`#000000`), pure white (`#FFFFFF`), and refined neutral greys. Strictly zero colorful accents or gradients.
- **Dual Themes**:
  - **Light Mode**: Clean white background (`#FFFFFF`), deep black typography (`#000000`), ultra-subtle grey glass surfaces, and thin neutral borders.
  - **Dark Mode**: Deep obsidian background (`#050505`), pure white typography (`#FFFFFF`), frosted glass surfaces, and soft grey highlights.
- **Liquid Glass Effects**:
  - `backdrop-filter: blur(16px - 24px)`
  - Thin translucent neutral borders (`rgba(255,255,255,0.1)` / `rgba(0,0,0,0.08)`)
  - Delicate inner highlights (`box-shadow: inset 0 1px 1px ...`)
  - Smooth floating 3D folder visual with interactive mouse tilt
  - Ambient monochrome liquid background flow
  - Anti-FOUC initialization script with `localStorage` persistence and automatic `prefers-color-scheme` fallback

---

## 🚀 Key Sections & Requirements

1. **Floating Translucent Navigation Bar**:
   - Centered floating glass pill.
   - Smooth scroll spy navigation: *Home, About, Projects, Skills, Contact*.
   - Responsive mobile drawer menu with backdrop blur.
   - **No logo** and **no name** in navbar.
   - Working Light/Dark theme toggle button on the right.
2. **Hero Section**:
   - **Left**:
     - Badge: `CSE Student`
     - Main heading: `Hi, I'm E-Nat.`
     - Subtitle: `Computer Science & Engineering Student`
     - Status badges: `4th Year` & `Looking for Job`
     - Interest: `Interested in Web Development`
     - Primary button: `View My Work →` (smooth scrolls to `#projects`)
     - Configurable social links: *GitHub, LinkedIn, Email*
     - Completely removed Download CV button as required.
   - **Right**:
     - Elegant Liquid Glass 3D floating folder displaying `My Portfolio` and `Portfolio`.
     - Frosted glass depth, reflective sheen, and subtle floating animation.
3. **About Me**:
   - Highlights 4th-year status at ACLEDA University of Business (Phnom Penh, Cambodia).
   - Core focus on clean code, web engineering, and component architecture.
   - Interactive profile card and key statistic badges.
4. **Projects**:
   - Filterable categories: *All, Web Development, Mobile*.
   - Project cards featuring thumbnails, descriptions, tech stack pills, source code and live demo links.
   - Data separated in `src/data/projects.js`.
5. **Skills**:
   - Showcase of core technologies: HTML, CSS, JavaScript, React, Tailwind CSS, Flutter, Dart, Java, Git, Docker.
   - Organized into *Frontend & Web Development*, *Mobile & Core Languages*, and *Tools, DevOps & Databases*.
6. **Contact**:
   - Direct links for Email, GitHub, and LinkedIn.
   - Interactive message form UI with input validation and feedback toast.
7. **Footer**:
   - Clean monochrome glass footer with copyright and smooth "Back to top" button.

---

## 🛠️ Project Structure

```
New_Portfolio/
├── public/
│   └── assets/
│       ├── profile.png
│       └── projects/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── ThemeToggle.jsx
│   │   ├── Hero.jsx
│   │   ├── FolderVisual.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectCard.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   ├── LiquidBackground.jsx
│   │   └── Icons.jsx
│   ├── data/
│   │   ├── projects.js
│   │   └── skills.js
│   ├── styles/
│   │   ├── variables.css
│   │   ├── global.css
│   │   ├── navbar.css
│   │   ├── hero.css
│   │   ├── folder.css
│   │   ├── sections.css
│   │   └── liquid-background.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## 💻 How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```
