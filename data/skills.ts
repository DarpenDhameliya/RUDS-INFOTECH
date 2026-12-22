/**
 * TECHNOLOGY EXPERTISE DATA — company capabilities grouped by category, no proficiency percentages.
 * `verified: false` hides an item from the public site until you confirm it
 * (TypeScript is hidden for now — set `verified: true` or delete the flag to show it).
 * `icon` is a key from components/ui/Icon.tsx.
 */
export type Skill = { name: string; icon: string; verified?: boolean };
export type SkillCategory = { category: string; icon: string; items: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend Technologies",
    icon: "monitor",
    items: [
      { name: "React.js", icon: "atom" },
      { name: "Next.js", icon: "triangle" },
      { name: "JavaScript", icon: "braces" },
      { name: "HTML", icon: "code" },
      { name: "CSS", icon: "palette" },
      { name: "Redux", icon: "boxes" },
      { name: "TypeScript", icon: "file-code", verified: false },
    ],
  },
  {
    category: "Backend Technologies",
    icon: "server",
    items: [
      { name: "Node.js", icon: "hexagon" },
      { name: "Express.js", icon: "server" },
      { name: "REST APIs", icon: "network" },
    ],
  },
  {
    category: "Database Technologies",
    icon: "database",
    items: [
      { name: "MongoDB", icon: "leaf" },
      { name: "PostgreSQL", icon: "database" },
      { name: "MySQL", icon: "table" },
    ],
  },
  {
    category: "Infrastructure and Deployment",
    icon: "cloud",
    items: [
      { name: "Linux", icon: "terminal" },
      { name: "Ubuntu", icon: "terminal" },
      { name: "Nginx", icon: "cog" },
      { name: "PM2", icon: "cog" },
      { name: "SSL / HTTPS", icon: "lock" },
      { name: "VPS Hosting", icon: "cloud" },
    ],
  },
  {
    category: "Integrations and Tools",
    icon: "puzzle",
    items: [
      { name: "Razorpay", icon: "credit-card" },
      { name: "Google API", icon: "globe" },
      { name: "Chrome Extension Development", icon: "puzzle" },
    ],
  },
];

/** Icons for technology chips on project pages. Unknown names fall back to a code icon. */
export const technologyIcons: Record<string, string> = {
  "React.js": "atom",
  "Next.js": "triangle",
  Redux: "boxes",
  "Node.js": "hexagon",
  MongoDB: "leaf",
  MySQL: "table",
  PostgreSQL: "database",
  Razorpay: "credit-card",
  "Google API": "globe",
  "Chrome Extension": "puzzle",
  "REST APIs": "network",
};
