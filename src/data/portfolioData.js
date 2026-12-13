const cleanEnv = (value) => (typeof value === "string" ? value.trim() : "");

const isValidHttpUrl = (value) => {
  if (!value) return false;
  try {
    const parsed = new URL(value);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return false;
    }
    // Reject bare domain roots such as https://github.com/ when no profile path is set
    return parsed.pathname !== "/" && parsed.pathname.length > 1;
  } catch {
    return false;
  }
};

const contactEmail = cleanEnv(import.meta.env.VITE_CONTACT_EMAIL);
const resumeUrl = cleanEnv(import.meta.env.VITE_RESUME_URL);
const githubUrl = cleanEnv(import.meta.env.VITE_GITHUB_URL);
const linkedinUrl = cleanEnv(import.meta.env.VITE_LINKEDIN_URL);

export const SITE_CONFIG = {
  brandShort: "CP",
  brandName: "Creative Portfolio",
  contactEmail,
  resumeUrl,
  socialLinks: [
    ...(isValidHttpUrl(githubUrl) ? [{ label: "GitHub", href: githubUrl, type: "github" }] : []),
    ...(isValidHttpUrl(linkedinUrl) ? [{ label: "LinkedIn", href: linkedinUrl, type: "linkedin" }] : []),
  ],
};

export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export const SKILLS = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "Bootstrap",
  "Git",
  "GitHub",
  "Responsive Design",
];

export const CAPABILITIES = [
  {
    id: "development",
    title: "Development",
    description: "Building responsive, accessible, and maintainable web interfaces with modern React architecture.",
  },
  {
    id: "design",
    title: "Creative Design",
    description: "Crafting structured layouts, balanced typography, and cohesive visual systems.",
  },
  {
    id: "responsive",
    title: "Responsive Design",
    description: "Delivering consistent usability across mobile, tablet, and desktop viewports.",
  },
];

export const PROJECTS = [
  {
    number: "01",
    name: "Nexus LMS",
    category: "Learning Management System",
    scope: "Web Platform Interface",
    description:
      "A modern learning platform interface designed to make online education simple, structured, and engaging.",
    tech: "React · Tailwind CSS · JavaScript",
    techList: ["React", "Tailwind CSS", "JavaScript"],
    image: "/images/nexus.jpg",
    highlights: [
      "Modular course overview cards with clear progress indicators and visual hierarchy.",
      "Responsive navigation and dashboard metrics structured for desktop and tablet study flows.",
      "Component-driven UI patterns built for predictable state updates and fast rendering.",
    ],
  },
  {
    number: "02",
    name: "CampusFix",
    category: "Campus Management",
    scope: "Issue Tracking Interface",
    description:
      "A campus issue reporting interface connecting students, maintenance teams, and administrators.",
    tech: "React · CSS · JavaScript",
    techList: ["React", "CSS3", "JavaScript"],
    image: "/images/campusfix.jpg",
    highlights: [
      "Streamlined intake workflow for categorizing, prioritizing, and tracking facility requests.",
      "High-contrast status analytics view enabling rapid triage across operational teams.",
      "Mobile-first layout tailored for quick on-the-go submissions and updates.",
    ],
  },
  {
    number: "03",
    name: "Personal CRM",
    category: "Productivity Application",
    scope: "Relationship Workspace Concept",
    description:
      "A clean dashboard concept built to organize contacts, follow-ups, and ongoing collaborations.",
    tech: "HTML · CSS · JavaScript",
    techList: ["HTML5", "CSS3", "JavaScript"],
    image: "/images/crm.jpg",
    highlights: [
      "Focused contact directory and activity timeline designed to reduce visual clutter.",
      "Lightweight semantic markup paired with custom CSS grid and flex layouts.",
      "Clear categorization for follow-up reminders, notes, and workspace status.",
    ],
  },
];

