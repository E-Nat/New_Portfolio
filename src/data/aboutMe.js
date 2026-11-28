/**
 * Consolidated About Me Data Configuration
 * Strictly public information: professional strengths, academic background,
 * and relevant software development experience.
 * Private documents, student ID, GPA, and personal records are omitted.
 */

export const aboutMeData = {
  sectionTag: "About Me",
  title: "About Me ↘",
  
  // PART 01 — INTRODUCTION
  intro: {
    heading: "Computer Science & Engineering Student",
    paragraphs: [
      "I'm a fourth-year Computer Science & Engineering student passionate about web development and software engineering.",
      "I enjoy building practical applications, exploring new technologies and turning ideas into functional digital experiences.",
      "I'm currently looking for opportunities to grow as a developer, contribute to real-world projects and collaborate with experienced teams."
    ]
  },

  // PART 02 — MY STRENGTHS
  strengths: [
    {
      id: "ui-arch",
      number: "01",
      title: "Clean UI & Architecture",
      icon: "layout",
      description: "Crafting structured, modular React codebases with thoughtful component hierarchies, accessible semantics, and fluid user interactions."
    },
    {
      id: "frontend",
      number: "02",
      title: "Modern Frontend Development",
      icon: "code",
      description: "Deep focus on React, modern ES6+ JavaScript, Tailwind CSS, responsive systems, and performant state synchronization."
    },
    {
      id: "backend",
      number: "03",
      title: "Backend Development & API Integration",
      icon: "cpu",
      description: "Designing and integrating RESTful APIs and backend services using Java and Spring Boot, emphasizing clean data contracts and reliability."
    },
    {
      id: "teamwork",
      number: "04",
      title: "Teamwork & Collaboration",
      icon: "users",
      description: "Demonstrated leadership through campus tech platforms, rapid problem-solving, and a dedication to learning alongside experienced engineers."
    }
  ],

  // PART 03 — EXPERIENCE & EDUCATION
  timeline: [
    {
      id: "intern",
      role: "Software & Web Developer Intern",
      organization: "University Tech Lab",
      period: "2025 – Present",
      type: "Experience",
      description: "Engineering responsive web portal modules, integrating RESTful backend services, and optimizing frontend performance."
    },
    {
      id: "community",
      role: "Head of Community Domain",
      organization: "GenLink KH Campus Platform",
      period: "2024 – 2025",
      type: "Leadership",
      description: "Spearheaded frontend architecture for student event feeds, interactive forums, and youth campus communication tools."
    },
    {
      id: "degree",
      role: "B.S. in Computer Science & Engineering",
      organization: "Undergraduate Program",
      period: "2023 – Present (4th Year)",
      type: "Education",
      description: "Senior undergraduate studying software engineering, database systems, distributed systems, and computer networks."
    },
    {
      id: "learning",
      role: "Continuous Technical Learning",
      organization: "Self-Directed & Project-Based",
      period: "Ongoing",
      type: "Growth",
      description: "Deepening practical expertise through hands-on full-stack development, modern frameworks, and architectural best practices."
    }
  ]
};
