import { unsplash, type ImageAsset } from "@/lib/utils";

/** HOME PAGE COPY - edit text for the homepage sections here. */

export const hero = {
  eyebrow: "SOFTWARE DEVELOPMENT & DIGITAL SOLUTIONS",
  headingLead: "We Build Digital Solutions",
  headingAccent: "That Move Businesses Forward.",
  description:
    "From modern business websites to powerful web applications and custom software, we help businesses transform their ideas into scalable, reliable and high-performing digital experiences.",
  primaryCta: { label: "Start Your Project", href: "/contact" },
  secondaryCta: { label: "Explore Our Work", href: "/work" },
  capabilities: ["Custom Web Development", "Business Applications", "E-commerce Solutions", "Backend Development"],
  floatingTags: ["React.js", "Next.js", "Node.js", "MongoDB"],
};

/** Technology strip under the hero. Icons are keys from components/ui/Icon.tsx. */
export const technologies: Array<{ name: string; icon: string }> = [
  { name: "React.js", icon: "atom" },
  { name: "Next.js", icon: "triangle" },
  { name: "Node.js", icon: "hexagon" },
  { name: "Express.js", icon: "server" },
  { name: "MongoDB", icon: "leaf" },
  { name: "PostgreSQL", icon: "database" },
  { name: "MySQL", icon: "table" },
  { name: "Redux", icon: "boxes" },
];

export const whyChooseUs: Array<{ title: string; text: string; icon: string }> = [
  { title: "Business-Focused Approach", text: "We understand your requirements before deciding how to build your solution.", icon: "target" },
  { title: "Modern Technology", text: "We use reliable and modern development technologies to create maintainable digital products.", icon: "cpu" },
  { title: "Complete Web Expertise", text: "Frontend, backend, database and deployment handled by one team.", icon: "layers" },
  { title: "Clear Communication", text: "We believe in transparent communication, structured development and regular project updates.", icon: "message-square" },
];

export const developmentProcess = {
  eyebrow: "HOW WE WORK",
  heading: "How We Turn Ideas into Working Solutions.",
  steps: [
    { title: "Discovery and Consultation", text: "We understand your business, requirements, challenges and goals." },
    { title: "Planning and Architecture", text: "We define the product structure, technical approach and system architecture." },
    { title: "Design and Development", text: "We design the user experience and build your solution using suitable modern technologies." },
    { title: "Testing and Quality Assurance", text: "We test functionality, responsiveness and important application flows." },
    { title: "Deployment and Ongoing Support", text: "We prepare the product for launch and assist with ongoing improvements." },
  ] as Array<{ title: string; text: string }>,
};

export const aboutStudio = {
  // REPLACE: workspace / team photo (placeholder workspace image for now).
  image: { src: unsplash("1522202176988-66273c2fd55f", 1400), alt: "Modern software development workspace" } satisfies ImageAsset,
  // Overlay cards on the About image.
  capabilities: [
    { title: "Custom Web Development", text: "Websites, applications and dashboards", icon: "monitor" },
    { title: "Production Deployment", text: "Linux servers, SSL and hosting", icon: "cloud" },
  ],
};
