/**
 * About Me Data — Section 02
 * Connected-circle editorial layout data.
 */
export const aboutMeData = {
  sectionTag: 'About Me / 02',
  heading: 'Beyond the code ↘',
  subtitle: 'Turning ideas into meaningful digital experiences.',
  intro: [
    'I enjoy exploring how technology can solve real problems and make everyday experiences better. My interests include web development, intuitive user interfaces, and software engineering.',
    'I like turning ideas into functional applications, learning new technologies, solving technical problems, and collaborating with others to build practical digital solutions.',
  ],
  nodes: [
    {
      id: 'education',
      num: '01',
      label: 'Education',
      icon: 'graduation',
      type: 'list',
      title: 'Computer Science & Engineering',
      org: 'ACLEDA University of Business',
      meta: '2023 – Present',
      items: [
        'Software Engineering',
        'Database Systems',
        'Web Development',
        'CS Fundamentals',
      ],
    },
    {
      id: 'experience',
      num: '02',
      label: 'Experience',
      icon: 'briefcase',
      type: 'experience',
      title: 'Software & Web Developer Intern',
      org: 'ACLEDA University of Business',
      desc: 'Contributing to software and web application development, working with frontend interfaces, backend integration, database systems, and collaborative development workflows.',
      items: [
        'Responsive web development',
        'Frontend implementation',
        'Backend & database integration',
        'REST API integration',
        'Git & GitHub collaboration',
        'Debugging & troubleshooting',
      ],
    },
    {
      id: 'training',
      num: '03',
      label: 'Training & Courses',
      icon: 'terminal',
      type: 'courses',
      courses: [
        { title: 'DevOps Engineering',     meta: 'iSTAD Training Center · 2025' },
        { title: 'Basic Web Development',  meta: 'iSTAD Training Center · 2025' },
      ],
    },
    {
      id: 'interests',
      num: '04',
      label: 'Development Interests',
      icon: 'compass',
      type: 'tags',
      title: 'Technology & Development',
      tags: [
        'Frontend Development',
        'Mobile App Dev',
        'Backend Development',
        'UI/UX Design',
        'Software Engineering',
        'DevOps & CI/CD',
      ],
    },
  ],
};
