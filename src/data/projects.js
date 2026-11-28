export const projectsData = [
  {
    id: 1,
    title: "GenLink KH — Youth Community Platform",
    subtitle: "Frontend Developer",
    description: "A platform designed for Cambodian youth, bringing together jobs, events and community features in one digital experience.",
    image: "/assets/projects/genlink-kh-hero.png",
    imagePosition: "72% center",
    category: "Mobile",
    technologies: ["Flutter", "Java", "Spring Boot", "PostgreSQL", "Liquibase", "Docker"],
    areas: [
      "Flutter mobile application",
      "RESTful backend services",
      "PostgreSQL data management",
      "Database versioning with Liquibase",
      "Docker-based development environment"
    ],
    team: [
      { name: "E-Nat", role: "Frontend Developer" },
      { name: "TommyBoizzz", role: "Project Leader", github: "https://github.com/TommmyBoizzz" },
      { name: "RenMakara", role: "Full-Stack Developer", github: "https://github.com/RenMakara" },
      { name: "rabengbek", role: "Figma Designer", github: "https://github.com/rabengbek" }
    ],
    isPrivateRepo: true,
    githubUrl: null,
    liveUrl: "https://genlink-admin.vercel.app/admin",
    demoLabel: "View Admin Demo",
    demoCredit: "Admin web demo · Credit: RenMakara",
    featured: true
  },
  {
    id: 2,
    title: "Garage Management System",
    subtitle: "Role: Backend Developer (PHP)",
    description: "A web-based system designed to support garage operations and management.",
    image: "/assets/projects/garage-live-demo.png",
    imagePosition: "left center",
    category: "Web Application",
    filterCategory: "Web Development",
    technologies: ["PHP", "React", "TypeScript", "Tailwind CSS", "Vite"],
    team: [
      { name: "E-Nat", role: "Backend Developer (PHP)" },
      { name: "Vutteyhak", role: "Project Leader", github: "https://github.com/Vutteyhak" },
      { name: "Alyzacute", role: "Frontend Developer (React)", github: "https://github.com/Alyzacute" },
      { name: "Puthipanha", role: "Frontend Developer", github: "https://github.com/Puthipanha" },
      { name: "Ann-Boy", role: "Backend Developer", github: "https://github.com/Ann-Boy" },
      { name: "crazyphanna-max", role: "QA", github: "https://github.com/crazyphanna-max" }
    ],
    repositories: [
      { label: "Frontend", url: "https://github.com/E-Nat/Garage-Management-system_Frontend" },
      { label: "Backend", url: "https://github.com/E-Nat/Garage-Management-system_Backend" }
    ],
    liveUrl: "https://garagenanagement-system.netlify.app/",
    demoLabel: "View Demo",
    featured: false
  },
  {
    id: 3,
    title: "School Management Information System",
    subtitle: "Full-Stack Web Application",
    description: "Comprehensive educational administration portal featuring student enrollment records, attendance tracking, faculty course allocation, and automated grading analytics.",
    image: "/assets/projects/school-management-hero.jpg",
    category: "Web Development",
    technologies: ["React", "JavaScript", "Spring Boot", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/enat-dev/school-management-system",
    liveUrl: "https://school-mis.example.com",
    featured: true
  },
  {
    id: 4,
    title: "Vibe Tea & Craft Beverage Experience",
    subtitle: "E-Commerce & Digital Ordering Web App",
    description: "Modern web storefront with liquid-smooth interactive menus, custom sweetness/topping builders, cart checkout flows, and responsive mobile optimization.",
    image: "/assets/projects/vibe-drink-craft.jpg",
    category: "Web Development",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Docker", "Git"],
    githubUrl: "https://github.com/enat-dev/vibe-tea-app",
    liveUrl: "https://vibe-craft.example.com",
    featured: false
  },
  {
    id: 5,
    title: "Good Food Artisan Kitchen & Dining",
    subtitle: "Digital Menu & Reservation System",
    description: "High-performance restaurant web experience featuring dynamic menu management, table booking inquiries, and fast load times with minimalist aesthetic.",
    image: "/assets/projects/good-food-special.png",
    category: "Web Development",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/enat-dev/good-food-app",
    liveUrl: "https://good-food.example.com",
    featured: false
  },
  {
    id: 6,
    title: "Campus Mobile Companion",
    subtitle: "Cross-Platform Mobile Application",
    description: "Native cross-platform mobile client built for high responsiveness, offline caching, push notifications, and seamless campus scheduling integration.",
    image: "/assets/projects/vibe-black-tea.png",
    category: "Mobile",
    technologies: ["Flutter", "Dart", "REST API", "Firebase"],
    githubUrl: "https://github.com/enat-dev/campus-mobile",
    liveUrl: "https://github.com/enat-dev/campus-mobile",
    featured: false
  }
];

export const projectCategories = ["All", "Web Development", "Mobile"];
