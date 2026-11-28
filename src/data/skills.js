/**
 * Skills & Personal Data Configuration
 */

export const skillRows = [
  {
    id: "row-1",
    label: "Core & Application Stack",
    items: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Flutter", icon: "flutter" },
      { name: "Dart", icon: "dart" },
      { name: "Java", icon: "java" },
      { name: "Spring Boot", icon: "springboot" }
    ]
  },
  {
    id: "row-2",
    label: "DevOps, Version Control & Tooling",
    items: [
      { name: "Docker", icon: "docker" },
      { name: "Jenkins", icon: "jenkins" },
      { name: "Kubernetes", icon: "kubernetes" },
      { name: "Ansible", icon: "ansible" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "SonarQube", icon: "sonarqube" },
      { name: "Nexus", icon: "nexus" }
    ]
  }
];

export const skillsHeader = {
  tag: "Tech Stack",
  title: "My Skills",
  arrow: "↘",
  subtitle: "Core technologies and tools I use across web, mobile, backend, and DevOps workflows."
};

export const personalInfo = {
  name: "E-Nat",
  fullName: "Sokny Enat",
  roleBadge: "CSE Student",
  headline: "Hi, I'm E-Nat.",
  subtitle: "Computer Science & Engineering Student",
  statusBadges: ["4th Year", "Looking for Job"],
  interest: "Interested in Web Development",
  education: {
    degree: "Bachelor of Science in Computer Science & Engineering",
    institution: "Undergraduate Program",
    year: "4th Year (Senior Student)",
    location: "Phnom Penh, Cambodia",
    period: "2023 – Present"
  },
  socialLinks: {
    github: "https://github.com/enat-dev",
    linkedin: "https://linkedin.com/in/sokny-enat",
    email: "enat.dev@example.com"
  },
  aboutMe: {
    intro: "I'm a fourth-year Computer Science & Engineering student with a passion for building modern web applications and exploring software development technologies.",
    background: "I enjoy turning ideas into functional digital experiences through clean UI, thoughtful design, and practical development. I continuously improve my technical skills by working on personal projects, university projects, and exploring new technologies.",
    goals: "I'm currently looking for internship and job opportunities where I can grow as a developer, contribute to real-world projects, and learn from an experienced team."
  }
};
