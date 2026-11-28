/**
 * About Me Data Configuration (Section 02)
 * Compact editorial introduction and four monochrome information cards.
 */

export const aboutMeData = {
  sectionTag: "About Me",
  heading: "Beyond the code ↘",
  intro: [
    "Turning ideas into meaningful digital experiences.",
    "I enjoy exploring how technology can solve real problems and make everyday experiences better."
  ],
  cards: [
    {
      id: "education",
      number: "01",
      category: "Education",
      icon: "graduation",
      type: "primary",
      title: "Computer Science & Engineering",
      subtitle: "ACLEDA University of Business"
    },
    {
      id: "experience",
      number: "02",
      category: "Experience",
      icon: "briefcase",
      type: "primary",
      title: "Software & Web Developer Intern",
      subtitle: "ACLEDA University of Business"
    },
    {
      id: "training",
      number: "03",
      category: "Training",
      icon: "terminal",
      type: "list",
      entries: [
        {
          title: "DevOps Engineering",
          meta: "iSTAD Training Center · 2025"
        },
        {
          title: "Basic Web Development",
          meta: "iSTAD Training Center · 2025"
        }
      ]
    },
    {
      id: "interests",
      number: "04",
      category: "Interests",
      icon: "compass",
      type: "tags",
      items: ["Web Development", "UI/UX", "Software Engineering"]
    }
  ]
};
