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
    title: "SrokSmart",
    subtitle: "Role: Frontend Developer — React",
    statusBadge: "IN DEVELOPMENT",
    description: "A location-based public service and smart multi-modal transit platform designed to help users discover nearby public services and explore intelligent transit guidance.",
    image: "/assets/projects/sroksmart-logo.png",
    imageMode: "logo",
    category: "Web Application · Smart City & Transit",
    filterCategory: "Web Development",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Vite", "Lucide React"],
    areasLabel: "My Responsibilities",
    areas: [
      "React frontend development",
      "Responsive UI implementation",
      "User-facing feature development",
      "Frontend integration with backend services where implemented"
    ],
    team: [
      { name: "E-Nat", role: "Frontend Developer, React" },
      { name: "pagesamethxu-cmyk", role: "Backend Lead, Java / Spring Boot", github: "https://github.com/pagesamethxu-cmyk" },
      { name: "panha7586-svg", role: "Backend Developer", github: "https://github.com/panha7586-svg" },
      { name: "Sreyoun22", role: "Frontend Developer", github: "https://github.com/Sreyoun22" }
    ],
    isPrivateRepo: true,
    githubUrl: null,
    liveUrl: null,
    featured: true
  },
  {
    id: 4,
    title: "Good Food Good Mood",
    subtitle: "Food Website",
    courseLabel: "COURSE PROJECT",
    statusBadge: "COMPLETED",
    description: "A web development project completed as part of the iSTAD Web Development Course, demonstrating practical application of web development skills.",
    training: "iSTAD Training Center — Web Development Course",
    image: "/assets/projects/good-food-good-mood.png",
    imagePosition: "left center",
    category: "Web Development",
    technologies: ["React", "React Router", "Tailwind CSS", "Framer Motion", "CSS3", "Vite"],
    githubUrl: null,
    liveUrl: "https://goodfoodgoodmoood.netlify.app/",
    demoLabel: "View Website",
    featured: false
  },
  {
    id: 5,
    title: "School Management Information System",
    subtitle: "Full-Stack Web Application",
    description: "Comprehensive educational administration portal featuring student enrollment records, attendance tracking, faculty course allocation, and automated grading analytics.",
    image: "/assets/projects/school-management-hero.jpg",
    category: "Web Development",
    technologies: ["React", "JavaScript", "Spring Boot", "MySQL", "Tailwind CSS"],
    githubUrl: "https://github.com/E-Nat/school-management-system",
    liveUrl: "https://school-mis.example.com",
    featured: true
  },
  {
    id: 6,
    title: "Web-i-Chi",
    subtitle: "Web Design",
    image: "/assets/projects/web-i-chi.png",
    imagePosition: "62% center",
    category: "Web Design",
    technologies: ["Angular"],
    githubUrl: "https://github.com/E-Nat/web-I",
    liveUrl: "https://web-i-chi.vercel.app/#/",
    demoLabel: "Demo",
    featured: false
  },
  {
    id: 7,
    title: "Vibe Drink",
    subtitle: "Web Design",
    image: "/assets/projects/vibe-drink.png",
    imagePosition: "72% center",
    category: "Web Design",
    technologies: ["React"],
    githubUrl: "https://github.com/E-Nat/VIBE_DRINK",
    liveUrl: "https://vibedrink.netlify.app/",
    demoLabel: "Demo",
    featured: false
  },
  {
    id: 8,
    title: "Nexus Animation",
    subtitle: "Web Design",
    image: "/assets/projects/nexus-animation.png",
    imagePosition: "center center",
    category: "Web Design",
    technologies: ["Angular"],
    githubUrl: "https://github.com/E-Nat/NEXUS",
    liveUrl: "https://nexusanimation.netlify.app/",
    demoLabel: "Demo",
    featured: false
  },
  {
    id: 9,
    title: "Vibe Tea & Craft Beverage Experience",
    subtitle: "E-Commerce & Digital Ordering Web App",
    description: "Modern web storefront with liquid-smooth interactive menus, custom sweetness/topping builders, cart checkout flows, and responsive mobile optimization.",
    image: "/assets/projects/vibe-drink-craft.jpg",
    category: "Web Development",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Docker", "Git"],
    githubUrl: "https://github.com/E-Nat/VIBE_DRINK",
    liveUrl: "https://vibe-craft.example.com",
    featured: false
  },
  {
    id: 10,
    title: "Good Food Artisan Kitchen & Dining",
    subtitle: "Digital Menu & Reservation System",
    description: "High-performance restaurant web experience featuring dynamic menu management, table booking inquiries, and fast load times with minimalist aesthetic.",
    image: "/assets/projects/good-food-special.png",
    category: "Web Development",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    githubUrl: "https://github.com/E-Nat/react-food-project",
    liveUrl: "https://good-food.example.com",
    featured: false
  },
  {
    id: 11,
    title: "Campus Mobile Companion",
    subtitle: "Cross-Platform Mobile Application",
    description: "Native cross-platform mobile client built for high responsiveness, offline caching, push notifications, and seamless campus scheduling integration.",
    image: "/assets/projects/vibe-black-tea.png",
    category: "Mobile",
    technologies: ["Flutter", "Dart", "REST API", "Firebase"],
    githubUrl: "https://github.com/E-Nat/Jobby",
    liveUrl: "https://github.com/E-Nat/Jobby",
    featured: false
  },
  {
    id: 12,
    title: "Have Been Together",
    subtitle: "Web Design · Private Project",
    statusBadge: "PRIVATE",
    description: "A personal website created as a private project, exploring interactive web experiences, relationship memories, animations, and responsive design.",
    image: "/assets/projects/have-been-together.png",
    isBlurredPreview: true,
    category: "Web Design / Personal Project",
    filterCategory: "Web Design",
    technologies: ["React", "JavaScript", "CSS", "Animations", "Responsive Design"],
    isPrivateRepo: true,
    githubUrl: null,
    liveUrl: null,
    featured: false
  }
];

export const projectCategories = ["All", "Web Development", "Web Design", "Mobile"];
