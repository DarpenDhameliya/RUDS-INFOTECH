import { siteConfig } from "@/data/site-config";

/**
 * COMPANY COPY — About content for the company.
 * Keep it factual: no employee numbers, company history, office locations or years in business.
 */
export const company = {
  about: {
    eyebrow: "ABOUT US",
    heading: "Your Technology Partner for Building Better Digital Experiences.",
    paragraphs: [
      `At ${siteConfig.brandName}, we focus on developing modern websites, custom applications and business-focused software solutions.`,
      "We combine technical expertise, thoughtful planning and practical engineering to create digital products that are reliable, scalable and easy to use.",
      "Our goal is to help businesses simplify operations, improve their digital presence and achieve their technology objectives.",
    ],
    focusAreas: [
      { title: "Understanding Business Requirements", text: "We start by learning your goals, users and workflows before proposing a solution.", icon: "target" },
      { title: "Building Practical Solutions", text: "We build software around real-world requirements, without unnecessary complexity.", icon: "workflow" },
      { title: "Modern Technology", text: "We use reliable, modern technologies that keep products maintainable and scalable.", icon: "cpu" },
      { title: "Quality Development", text: "Clean code, structured development and testing of the flows that matter.", icon: "badge-check" },
      { title: "Clear Communication", text: "Transparent updates and straightforward conversations throughout the project.", icon: "message-square" },
      { title: "Long-Term Support", text: "Ongoing improvements, fixes and technical support after launch.", icon: "life-buoy" },
    ],
  },
};
