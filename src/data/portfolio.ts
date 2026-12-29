export interface ProjectItem {
  title: string;
  description: string;
  tags: string[];
  demoUrl: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface JourneyStep {
  title: string;
  details: string;
}

export interface TrophyGroup {
  title: string;
  items: string[];
}

export interface HeroSign {
  name: string;
  id: string;
  color: string;
}

export const SITE_INFO = {
  brand: "guruprasath.in",
  name: "Guruprasath M",
  leadHighlight: "Full stack developer from Hosur.",
  leadBody:
    "I build web apps with React, Next.js and Nest.js, and I'm open to full-time roles.",
  resumeUrl: "https://guruprasath.in/Resume.pdf",
  footerText: "Guruprasath M, Hosur, Tamil Nadu",
};

export const RAINBOW_COLORS = [
  "#ff4d6d",
  "#ff8a1f",
  "#ffc21a",
  "#2fbf71",
  "#22b8cf",
  "#5c7cfa",
  "#a45cf0",
];

export const HERO_SIGNS: HeroSign[] = [
  { name: "Projects", id: "projects", color: "#ff6b8b" },
  { name: "Skills", id: "skills", color: "#4cc38a" },
  { name: "Journey", id: "journey", color: "#ffa23a" },
  { name: "Contact", id: "contact", color: "#5aa9ff" },
];

export const PROJECTS: ProjectItem[] = [
  {
    title: "Front Desk System",
    description:
      "Hospital front desk app for appointments, doctor schedules and patient records, with JWT sign-in.",
    tags: ["Nest.js", "MongoDB", "REST API", "JWT"],
    demoUrl: "https://alloclinic.vercel.app",
  },
  {
    title: "WeApp",
    description:
      "Real-time weather dashboard handling 1,000+ API calls a day.",
    tags: ["React.js", "OpenWeatherMap", "Figma"],
    demoUrl: "https://weapp-two.vercel.app",
  },
  {
    title: "CREYO",
    description:
      "Freelancing platform connecting skilled people with work. Grand Finalist, Smart India Hackathon 2024.",
    tags: ["Next.js", "Figma", "Vercel"],
    demoUrl: "https://creyo-get2work.vercel.app",
  },
  {
    title: "Web3 Marketplace",
    description:
      "Tokenized trading of digital assets tied to real-world products.",
    tags: ["Next.js", "Web3", "Figma"],
    demoUrl: "https://seller-bartex.vercel.app",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "Python", "C"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "HTML5", "CSS3", "Figma"],
  },
  {
    category: "Backend and data",
    items: ["Nest.js", "MongoDB", "MySQL", "REST API", "JWT"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "Vercel", "CorelDRAW"],
  },
  {
    category: "Still exploring",
    items: ["AWS", "Docker", "Kubernetes", "CI/CD"],
  },
];

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    title: "10th, St. Joseph Matriculation School, Hosur",
    details: "2019–2020, 88%",
  },
  {
    title: "12th, St. Joseph Matriculation School, Hosur",
    details: "2021–2022, 73%",
  },
  {
    title: "B.E. Computer Science, Sri Sairam College of Engineering",
    details: "2022–2026, Anekal, Bangalore. CGPA 7.68",
  },
  {
    title: "Full Stack Developer Intern, Gleamator Technologies",
    details:
      "February to May 2026, Bangalore. Built and maintained production web applications.",
  },
  {
    title: "Associate System Engineer, TCS",
    details:
      "October 2026 – Present. Working as an Associate System Engineer at Tata Consultancy Services.",
  },
];

export const TROPHIES: TrophyGroup[] = [
  {
    title: "Achievements",
    items: [
      "Grand Finalist, Smart India Hackathon 2024",
      "700+ problems solved on SkillRack",
      "Completed the FOP Challenge on HackerRank",
      "Organized the ADVAYA 2K25 Hackathon, Bangalore",
    ],
  },
  {
    title: "Certifications",
    items: [
      "AWS Cloud Practitioner Essentials",
      "HTML5, CSS3, SQL Developer and UX, Infosys Springboard",
      "Postman API, LetsUpgrade",
      "Speaks Telugu, English, Tamil and Kannada",
    ],
  },
];

export const CONTACT_INFO = {
  prompt: "Hiring, or have something to build? Write to me.",
  email: "guruprasathm.dev@gmail.com",
  phoneDisplay: "+91 75501 22892",
  phoneHref: "tel:+917550122892",
  links: [
    { label: "GitHub", url: "https://github.com/guruprasath1234" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/guruprasath-m-2552b4248",
    },
    { label: "Behance", url: "https://www.behance.net/guruprasath-m" },
  ],
};
