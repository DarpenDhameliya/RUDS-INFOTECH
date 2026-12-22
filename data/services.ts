import { unsplash, type ImageAsset } from "@/lib/utils";

/**
 * SERVICES DATA — company services shown on the home page and /services.
 * `icon` must be a key from components/ui/Icon.tsx. `image` values are placeholders.
 * To offer a new service later, append one object to `services`.
 */
export type Service = {
  slug: string;
  title: string;
  /** Short line used on cards. */
  summary: string;
  /** Long description used on /services. */
  description: string;
  icon: string;
  technologies: string[];
  features: string[];
  image: ImageAsset;
};

export const services: Service[] = [
  {
    slug: "website-development",
    title: "Website Development",
    summary: "Modern and responsive websites that establish a strong digital presence for businesses.",
    description:
      "We design and build responsive, accessible and search-friendly websites, from corporate and service websites to content-driven platforms. Every page is built to work well on desktop, tablet and mobile screens and to be easy to maintain.",
    icon: "monitor",
    technologies: ["React.js", "Next.js", "HTML", "CSS", "JavaScript"],
    features: [
      "Responsive layouts for every screen size",
      "SEO-friendly page structure",
      "Reusable, maintainable components",
      "Contact and inquiry sections",
    ],
    image: { src: unsplash("1498050108023-c5249f4df085"), alt: "Website being built on a laptop" },
  },
  {
    slug: "custom-web-application-development",
    title: "Custom Web Application Development",
    summary: "Powerful web applications, dashboards and management systems built around specific business workflows.",
    description:
      "Customer portals, administrative dashboards and management systems designed around the way your business works. We handle the interface, backend, database and integrations as one coordinated solution.",
    icon: "layers",
    technologies: ["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "PostgreSQL"],
    features: [
      "Customer portals and admin dashboards",
      "Authentication and user management",
      "Workflow-specific features",
      "Third-party integrations",
    ],
    image: { src: unsplash("1551288049-bebda4e38f71"), alt: "Analytics dashboard on a laptop screen" },
  },
  {
    slug: "ecommerce-development",
    title: "E-commerce Development",
    summary: "Scalable online stores with product management, payments, checkout and inventory functionality.",
    description:
      "Custom online stores that go beyond templates: product catalogues, carts, checkout flows, an admin area for products, orders and inventory, and payment gateway integration such as Razorpay.",
    icon: "shopping-cart",
    technologies: ["Next.js", "React.js", "Node.js", "MongoDB", "Razorpay"],
    features: [
      "Product catalogue and search",
      "Cart and checkout flow",
      "Admin dashboard for products, orders and inventory",
      "Payment gateway integration",
    ],
    image: { src: unsplash("1556742049-0cfed4f6a45d"), alt: "Online payment on an e-commerce checkout" },
  },
  {
    slug: "backend-and-api-development",
    title: "Backend and API Development",
    summary: "Secure backend systems, REST APIs and database architecture that power modern applications.",
    description:
      "Reliable server-side foundations: application logic, authentication, file and email handling and well-structured REST APIs, built with Node.js and Express.js and integrated with services such as payment gateways and Google APIs.",
    icon: "server",
    technologies: ["Node.js", "Express.js", "REST APIs", "MongoDB", "PostgreSQL", "MySQL"],
    features: [
      "Structured, documented REST APIs",
      "Authentication and authorization",
      "Third-party API integration",
      "Chrome Extension backends",
    ],
    image: { src: unsplash("1555066931-4365d14bab8c"), alt: "Backend source code on a monitor" },
  },
  {
    slug: "business-software-solutions",
    title: "Business Software Solutions",
    summary: "Custom platforms that simplify operations, organize information and improve business efficiency.",
    description:
      "When off-the-shelf tools don't fit, we build software around your processes: management systems, workflow tools and reporting that keep information organized and remove manual effort.",
    icon: "workflow",
    technologies: ["React.js", "Node.js", "PostgreSQL", "Google API"],
    features: [
      "Management systems and dashboards",
      "Role-based access and user management",
      "Reporting and data views",
      "Integrations with the tools you already use",
    ],
    image: { src: unsplash("1460925895917-afdab827c52f"), alt: "Business analytics dashboard on a laptop" },
  },
  {
    slug: "application-maintenance-and-support",
    title: "Application Maintenance and Support",
    summary: "Ongoing improvements, bug fixes, integrations and technical support.",
    description:
      "Software needs care after launch. We support existing web applications with fixes, updates, new features and integrations, and handle production hosting and server configuration so your product stays live and secure.",
    icon: "life-buoy",
    technologies: ["Linux", "Ubuntu", "Nginx", "PM2", "SSL / HTTPS", "VPS Hosting"],
    features: [
      "Bug fixes and improvements",
      "New features and integrations",
      "Server configuration and SSL setup",
      "Technical support for existing projects",
    ],
    image: { src: unsplash("1581291518857-4e27b48ff24e"), alt: "Workstation for application maintenance and support" },
  },
  {
    slug: "frontend-development",
    title: "Frontend Development",
    summary: "Modern interfaces built with React.js and Next.js.",
    description:
      "Interactive, component-based interfaces with React.js and Next.js, using Redux for state management where an application needs it. Clean component structure keeps the frontend easy to extend as your product grows.",
    icon: "atom",
    technologies: ["React.js", "Next.js", "Redux", "JavaScript", "HTML", "CSS"],
    features: [
      "Component-based UI architecture",
      "Redux state management",
      "REST API integration",
      "Responsive, accessible interfaces",
    ],
    image: { src: unsplash("1461749280684-dccba630e2f6"), alt: "Frontend code on a monitor" },
  },
  {
    slug: "database-design-and-integration",
    title: "Database Design and Integration",
    summary: "Structured database solutions using MongoDB, PostgreSQL and MySQL.",
    description:
      "Database architecture chosen to fit your data: relational schemas with indexes and SQL views for efficient querying, or flexible document models, integrated cleanly with your backend.",
    icon: "database",
    technologies: ["MongoDB", "PostgreSQL", "MySQL"],
    features: [
      "Relational schema design",
      "Index optimization",
      "SQL views for efficient querying",
      "Database integration with your backend",
    ],
    image: { src: unsplash("1519389950473-47ba0277781c"), alt: "Team reviewing database and application design" },
  },
];

/** Services shown as cards on the home page (all of them, in order). */
export const overviewServices: Service[] = services;
