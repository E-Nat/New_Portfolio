/**
 * Skills & Personal Data Configuration
 */

export const skillsPathway = {
  tag: "03 // Pathway",
  title: "MY TECH JOURNEY",
  arrow: "↘",
  subtitle: "Technologies and tools I use to build digital experiences.",
  stages: [
    {
      id: "frontend",
      number: "01",
      title: "Frontend Development",
      side: "left",
      centerIcon: "layout",
      summary: "Crafting responsive interfaces, interactive motion systems, and component-driven UI.",
      technologies: [
        { name: "HTML5", icon: "html5" },
        { name: "CSS3", icon: "css3" },
        { name: "JavaScript", icon: "javascript" },
        { name: "React", icon: "react" },
        { name: "Tailwind CSS", icon: "tailwindcss" }
      ]
    },
    {
      id: "mobile",
      number: "02",
      title: "Mobile Development",
      side: "right",
      centerIcon: "smartphone",
      summary: "Building cross-platform mobile applications with clean layout consistency.",
      technologies: [
        { name: "Flutter", icon: "flutter" },
        { name: "Dart", icon: "dart" }
      ]
    },
    {
      id: "backend",
      number: "03",
      title: "Backend & Database",
      side: "left",
      centerIcon: "database",
      summary: "Engineering structured APIs, domain logic, and relational persistence layers.",
      technologies: [
        { name: "Java", icon: "java" },
        { name: "Spring Boot", icon: "springboot" },
        { name: "C#", icon: "csharp" },
        { name: ".NET", icon: "dotnet" },
        { name: "ASP.NET Core", icon: "aspnetcore" },
        { name: "SQL Server", icon: "sqlserver" },
        { name: "Entity Framework Core", icon: "efcore" }
      ]
    },
    {
      id: "devops",
      number: "04",
      title: "DevOps & Tools",
      side: "right",
      centerIcon: "terminal",
      summary: "Containerization, CI/CD automation, infrastructure provisioning, and quality tooling.",
      technologies: [
        { name: "Docker", icon: "docker" },
        { name: "Jenkins", icon: "jenkins" },
        { name: "Kubernetes", icon: "kubernetes" },
        { name: "Ansible", icon: "ansible" },
        { name: "Linux", icon: "linux" },
        { name: "Git", icon: "git" },
        { name: "GitHub", icon: "github" },
        { name: "SonarQube", icon: "sonarqube" },
        { name: "Nexus", icon: "nexus" },
        { name: "Nginx", icon: "nginx" }
      ]
    }
  ]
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
    institution: "ACLEDA University of Business",
    year: "4th Year (Senior Student)",
    location: "Phnom Penh, Cambodia",
    period: "2023 – Present"
  },
  socialLinks: {
    github: "https://github.com/E-Nat",
    linkedin: "https://www.linkedin.com/in/sokny-enat-293307377/",
    email: "soknyenat1@gmail.com",
    telegram: "https://t.me/e_nat13",
    telegramHandle: "@e_nat13"
  },
  aboutMe: {
    intro: "I'm a fourth-year Computer Science & Engineering student with a passion for building modern web applications and exploring software development technologies.",
    background: "I enjoy turning ideas into functional digital experiences through clean UI, thoughtful design, and practical development. I continuously improve my technical skills by working on personal projects, university projects, and exploring new technologies.",
    goals: "I'm currently looking for internship and job opportunities where I can grow as a developer, contribute to real-world projects, and learn from an experienced team."
  }
};
