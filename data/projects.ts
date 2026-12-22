import type { ImageAsset } from "@/lib/utils";
import { siteConfig } from "@/data/site-config";

/**
 * PROJECTS DATA — every card, filter, /work/[slug] page, sitemap entry and SEO tag reads from here.
 *
 * TO ADD A PROJECT: append one object to `projects`. Nothing else needs to change.
 * TO ADD REAL SCREENSHOTS: set `thumbnail` and/or `gallery` (files in /public/images/projects/...).
 *   Until then, clearly-labelled illustrative CSS mockups (`mockups`) are shown.
 * RULES: only list technologies that are verified. `technologies` is optional — when it is
 *   missing (TestWatt), no stack is displayed. `liveUrl` must only ever be a verified public URL.
 */

export type ProjectStatus = "live" | "private";
export type ProjectVisibility = "public" | "private";

/** Filter tabs on /work. A project appears under every key in its `filters`. */
export type ProjectFilterKey = "live" | "private" | "fullstack" | "business" | "education" | "property" | "gaming";

export const projectFilters: Array<{ key: ProjectFilterKey | "all"; label: string }> = [
  { key: "all", label: "All Projects" },
  { key: "live", label: "Live Projects" },
  { key: "private", label: "Private Projects" },
  { key: "fullstack", label: "Full-Stack Applications" },
  { key: "business", label: "Business Websites" },
  { key: "education", label: "Education Platforms" },
  { key: "property", label: "Property Management" },
  { key: "gaming", label: "Gaming Platforms" },
];

/** Illustrative CSS visuals (see components/projects/ProjectVisual.tsx). NOT real screenshots. */
export type MockupKind =
  | "portal" | "analytics" | "extension" | "industrial" | "corporate"
  | "exam" | "property" | "gaming" | "admin";

export type CaseStudySection = {
  title: string;
  body?: string;
  points?: string[];
};

export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: string;
  /** Card / featured supporting text. */
  shortDescription: string;
  /** Paragraphs shown at the top of the case study. */
  overview: string[];
  /** Heading for the overview block (defaults to "Project Overview"). */
  overviewTitle?: string;
  status: ProjectStatus;
  statusLabel: string;
  visibility: ProjectVisibility;
  featured: boolean;
  filters: ProjectFilterKey[];
  /** Verified public URL only. Omit for private projects. */
  liveUrl?: string;
  liveLabel?: string;
  /** Short note shown next to the live link / private label. */
  accessNote?: string;
  /** Description of the contribution (an activity, not a job title). */
  role: string;
  /** How the project was delivered, e.g. a previous professional engagement. Keep it accurate. */
  engagement?: string;
  /** Engagement period, only when supplied. */
  duration?: string;
  client?: string;
  /** Optional: omit when not verified (TestWatt). */
  technologies?: string[];
  features?: string[];
  responsibilities: string[];
  /** Ordered case-study sections rendered on the detail page. */
  sections: CaseStudySection[];
  /** Approved real screenshots — leave undefined until provided. */
  thumbnail?: ImageAsset;
  gallery?: ImageAsset[];
  /** Illustrative mockups; the first one is used as the card thumbnail + hero visual. */
  mockups: MockupKind[];
  /** Set false to hide the "Interface Concepts" mockup gallery on the detail page (thumbnail/hero still use mockups[0]). */
  showMockupGallery?: boolean;
  seo: { title: string; description: string };
}

export const projects: Project[] = [
  {
    id: "ecomtool",
    slug: "ecomtool",
    engagement: "Selected project experience",
    title: "Ecomtool",
    tagline: "Full-Stack Claims Management Platform",
    category: "SaaS Application / Full-Stack Web Application",
    shortDescription:
      "A full-stack platform featuring claim automation, subscription billing, administrative analytics and Chrome Extension integration.",
    overviewTitle: "Project Introduction",
    overview: [
      "Ecomtool is a full-stack claim management platform designed to help Meesho sellers create, manage and track their claims through a centralized application.",
      "The platform provides a responsive, multi-theme customer portal with claim management, proof image uploads, claim tracking and subscription management.",
      "It also includes an administrative dashboard and a Chrome Extension that integrates with the Meesho seller panel to simplify claim generation and data synchronization.",
    ],
    status: "live",
    statusLabel: "Live Product",
    visibility: "public",
    featured: true,
    filters: ["live", "fullstack"],
    thumbnail: { src: "/images/projects/ecomtool.webp", alt: "Ecomtool website: One Platform to Recover Losses and Scale Your Ecommerce Business" },
    liveUrl: "https://ecomtool.in/",
    liveLabel: "Visit Live Project",
    accessNote:
      "The public website is online. Account-based areas such as the customer portal and admin dashboard are not publicly accessible.",
    role: "Full-Stack Development, Database Architecture, Integration and Deployment",
    technologies: ["React.js", "Node.js", "PostgreSQL", "Razorpay", "Google API", "Chrome Extension", "REST APIs"],
    responsibilities: [
      "Customer portal development",
      "Admin dashboard development",
      "PostgreSQL database architecture",
      "Chrome Extension development",
      "Payment and Google API integrations",
      "Production server, SSL and domain setup",
    ],
    sections: [],
    mockups: ["portal", "analytics", "extension"],
    showMockupGallery: false,
    seo: {
      title: "Ecomtool Case Study | Full-Stack Web Application Development",
      description:
        "Case study of Ecomtool, a full-stack claim management platform for Meesho sellers with a customer portal, admin dashboard, Razorpay billing and a Chrome Extension.",
    },
  },
  {
    id: "testwatt",
    slug: "testwatt",
    engagement: "Selected project experience",
    title: "TestWatt",
    tagline: "Industrial Services Website",
    category: "Corporate Website / Industrial Services Website",
    shortDescription:
      "A business website presenting load bank testing, repair services, equipment upgrades and critical power solutions.",
    overviewTitle: "Project Introduction",
    overview: [
      "TestWatt is a website for a company providing load bank testing and critical power services.",
      "The website presents industrial services and solutions related to backup power system testing, load bank repairs and maintenance, equipment upgrades, training and technical troubleshooting.",
      "It also provides product information and service details to help visitors understand the company's solutions.",
    ],
    status: "live",
    statusLabel: "Live Website",
    visibility: "public",
    featured: true,
    filters: ["live", "business"],
    thumbnail: { src: "/images/projects/testwatt.webp", alt: "TestWatt website: Know your backup power will carry the load" },
    liveUrl: "https://www.testwatt.com/",
    liveLabel: "Visit Live Website",
    role: "End-to-End Website Development and Production Deployment",
    technologies: ["Next.js"],
    responsibilities: [
      "Website creation from the initial stage",
      "Presentation of services, product information and contact / inquiry sections",
      "Production deployment",
    ],
    sections: [
    ],
    mockups: ["industrial", "corporate"],
    showMockupGallery: false,
    seo: {
      title: "TestWatt Website Development | Project Case Study",
      description:
        "Project case study of the TestWatt website, a business website for load bank testing and critical power services, developed and deployed end to end.",
    },
  },
  {
    id: "softstorm-technosys",
    slug: "softstorm-technosys",
    engagement: "Previous professional engagement",
    title: "SoftStorm Technosys",
    tagline: "Corporate Website and Full-Stack Development",
    category: "Corporate Website / Full-Stack Web Development",
    shortDescription:
      "A responsive software services website supported by React.js frontend functionality and Node.js backend services.",
    overview: [
      "SoftStorm Technosys is a software services company website developed with frontend and backend functionality.",
      "The frontend provides responsive layouts, intuitive navigation and an organized user experience.",
      "The backend manages application data, authentication, image handling, email functionality and CRUD operations.",
    ],
    status: "live",
    statusLabel: "Live Website",
    visibility: "public",
    featured: true,
    filters: ["live", "business", "fullstack"],
    thumbnail: { src: "/images/projects/softstorm-technosys.webp", alt: "SoftStorm Technosys website home page" },
    liveUrl: "https://softstorm.in/",
    liveLabel: "Visit Live Website",
    role: "Full-Stack Web Development",
    duration: "January 2023 – December 2023",
    technologies: ["React.js", "Redux", "Node.js", "MongoDB"],
    responsibilities: [
      "Developed the frontend using React.js",
      "Implemented Redux for state management",
      "Developed backend functionality using Node.js",
      "Integrated MongoDB",
      "Implemented data management",
      "Developed authentication functionality",
      "Implemented image handling",
      "Implemented email functionality",
      "Created CRUD operations",
      "Worked on responsive website functionality",
    ],
    sections: [    ],
    mockups: ["corporate", "admin"],
    showMockupGallery: false,
    seo: {
      title: "SoftStorm Technosys Website | Full-Stack Development",
      description:
        "Case study of the SoftStorm Technosys software services website, built with React.js, Redux, Node.js and MongoDB.",
    },
  },
  {
    id: "kracknow",
    slug: "kracknow",
    engagement: "Previous professional engagement",
    title: "Kracknow",
    tagline: "Online Examination and Mock-Test Platform",
    category: "Education Technology / Examination Platform",
    shortDescription:
      "An online examination platform with separate student and administrator panels, mock tests and wallet functionality.",
    overview: [
      "Kracknow is an online examination and mock-test platform designed to provide students with an organized environment for attempting exams and managing their performance.",
      "The platform includes separate student and administrator panels with examination management, mock tests and wallet functionality.",
    ],
    status: "private",
    statusLabel: "Private Project",
    visibility: "private",
    featured: false,
    filters: ["private", "education", "fullstack"],
    accessNote: "No public live link is available for this project.",
    role: "Full-Stack Web Development",
    duration: "January 2023 – December 2023",
    technologies: ["React.js", "Redux", "Node.js", "MySQL"],
    responsibilities: [
      "Built student-facing examination functionality",
      "Implemented mock-test features",
      "Developed student interaction flows",
      "Implemented wallet functionality",
      "Added withdrawal-related functionality for eligible students",
      "Developed examination management functionality",
      "Implemented mock-test management",
      "Built wallet management functionality",
      "Developed administrative controls",
      "Node.js backend development and MySQL database integration",
    ],
    sections: [],
    mockups: ["exam", "admin"],
    showMockupGallery: false,
    seo: {
      title: "Kracknow Examination Platform | Full-Stack Web Development",
      description:
        "Case study of Kracknow, a private online examination and mock-test platform with student and admin panels and wallet functionality, built with React.js, Redux, Node.js and MySQL.",
    },
  },
  {
    id: "realtime-conveyancer",
    slug: "realtime-conveyancer",
    engagement: "Previous professional engagement",
    title: "Realtime Conveyancer",
    tagline: "Property Management Web Application",
    category: "Property Management / Business Web Application",
    shortDescription:
      "A web application for organizing property details, tax information and important property documents in one place.",
    overview: [
      "Realtime Conveyancer is a web application designed to support property-related management workflows.",
      "The platform provides a structured system for organizing property details, tax information and important property documents.",
      "It helps keep property transaction information organized and accessible through a centralized application.",
    ],
    status: "private",
    statusLabel: "Private Project",
    visibility: "private",
    featured: false,
    filters: ["private", "property", "fullstack"],
    accessNote: "No public live link is available for this project.",
    role: "Full-Stack Web Development",
    duration: "January 2024 – December 2024",
    technologies: ["React.js", "Node.js", "PostgreSQL"],
    responsibilities: [
      "Developed the frontend using React.js",
      "Built backend functionality using Node.js",
      "Integrated PostgreSQL",
      "Implemented functionality for managing property-related information",
      "Worked on structured data and document management workflows",
    ],
    sections: [],
    mockups: ["property", "admin"],
    seo: {
      title: "Realtime Conveyancer Property Management App | Full-Stack Development",
      description:
        "Case study of Realtime Conveyancer, a private property management web application for property details, tax information and documents, built with React.js, Node.js and PostgreSQL.",
    },
  },
  {
    id: "zopigames",
    slug: "zopigames",
    engagement: "Selected project experience",
    title: "ZopiGames",
    tagline: "Gaming Website with Admin Panel",
    category: "Gaming Website / Content Management Platform",
    shortDescription:
      "A responsive, SEO-friendly gaming website with an administrative panel for managing games and website content.",
    overview: [
      "ZopiGames is a gaming website that provides a collection of games accessible across desktop, tablet and mobile devices.",
      "The platform includes an administrative panel to manage games and website content.",
      "The application was developed with SEO-friendly website functionality and responsive presentation.",
    ],
    status: "private",
    statusLabel: "Private Project",
    visibility: "private",
    featured: false,
    filters: ["private", "gaming", "fullstack"],
    accessNote: "No public live link is available for this project.",
    role: "Next.js and Full-Stack Development",
    client: "Rud's Infotech",
    technologies: ["Next.js", "MongoDB"],
    responsibilities: [
      "Developed the frontend using Next.js",
      "Created API functionality using Next.js",
      "Integrated MongoDB",
      "Built game management functionality",
      "Developed admin panel features for managing games",
      "Worked on responsive layouts",
      "Implemented SEO-friendly website functionality",
    ],
    sections: [],
    mockups: ["gaming", "admin"],
    seo: {
      title: "ZopiGames Gaming Website | Next.js Development",
      description:
        "Case study of ZopiGames, a private responsive gaming website with an admin panel, built with Next.js and MongoDB for Rud's Infotech.",
    },
  },
];

/** Honest framing shown wherever projects are listed. */
export const workDisclaimer =
  `These are selected project experiences and development case studies. Some were developed during previous professional engagements and are not all projects delivered directly under the ${siteConfig.brandName} brand.`;

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getOtherProjects(): Project[] {
  return projects.filter((p) => !p.featured);
}

/** Other projects ranked by number of shared filter tags. */
export function getRelatedProjects(slug: string, limit = 2): Project[] {
  const current = getProject(slug);
  if (!current) return [];
  const score = (p: Project) => p.filters.filter((f) => current.filters.includes(f)).length;
  return projects
    .filter((p) => p.slug !== slug)
    .sort((a, b) => score(b) - score(a))
    .slice(0, limit);
}
