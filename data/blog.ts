/**
 * BLOG DATA — every post on /blog and /blog/[slug] (and the sitemap) comes from here.
 * TO ADD A POST: append an object to `posts`. Newest first is handled automatically by date.
 *
 * RULES: educational, evergreen content. No invented statistics, client results, quotes or guarantees,
 * and no prices. `services` lists the service slugs (data/services.ts) the post links to.
 * Update `updated` when you edit a post.
 */
export type PostBlock =
  | { type: "h2"; text: string }
  | { type: "p"; text: string }
  | { type: "ul"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  /** <title> tag, no brand suffix (keep under 60 characters). Defaults to `title`. */
  metaTitle?: string;
  /** Meta description / card text (aim for ~150 characters). */
  description: string;
  category: string;
  /** ISO dates. */
  published: string;
  updated?: string;
  services: string[];
  body: PostBlock[];
};

const p = (text: string): PostBlock => ({ type: "p", text });
const h2 = (text: string): PostBlock => ({ type: "h2", text });
const ul = (...items: string[]): PostBlock => ({ type: "ul", items });

export const posts: BlogPost[] = [
  {
    slug: "how-much-does-a-business-website-cost",
    metaTitle: "How Much Does a Business Website Cost?",
    title: "How Much Does a Business Website Cost? What Actually Drives the Price",
    description:
      "There is no single price for a business website. Learn what drives development cost, what a quote should include and how to compare offers.",
    category: "Website Development",
    published: "2026-12-25",
    services: ["website-development", "ecommerce-development"],
    body: [
      p("“How much does a website cost?” is one of the most common questions we hear, and the honest answer is: it depends on what the website has to do. A five-page brochure site and a platform with accounts, payments and an admin area are both “websites”, but they are completely different projects. This guide explains what drives the price so you can compare quotes sensibly."),
      h2("Start with the goal, not the page count"),
      p("Before anything else, decide what the site is for. Do you want enquiries, bookings, online sales or simply credibility? A site that exists to generate enquiries needs clear service pages, trust signals and a good contact flow. A site that sells needs a catalogue, checkout and payment handling. The goal decides the features, and the features decide the cost."),
      h2("The main cost drivers"),
      ul(
        "Number and type of pages: a handful of standard pages costs far less to build than dozens of templated product or content pages.",
        "Design depth: a clean design built from reusable components is quicker than fully custom illustration, animation and bespoke interactions.",
        "Functionality: contact forms are simple; search, user accounts, bookings, payments and integrations each add real work.",
        "Content: who writes the text and prepares images? Waiting for content is the most common cause of delay.",
        "Migration: moving an existing site means redirects, content transfer and protecting search rankings you have already earned.",
        "Hosting, domain and third-party services: these are usually separate recurring costs, not part of development.",
      ),
      h2("Template, custom build or something in between?"),
      p("Templates are inexpensive and quick, and they are a reasonable choice for a simple presence. Their limits appear when you need a layout the template does not support, strong performance, or features that do not exist as plugins. A custom build with a framework such as Next.js costs more to start but gives you control over structure, speed and search-friendliness, and it is easier to extend later. The right choice depends on how long you expect to use the site and how much it matters to your business."),
      h2("What a good quote should include"),
      p("Be cautious of a quote that is a single number with no breakdown. A useful quote lists the pages and features included, who provides content, how many rounds of revisions are covered, what happens after launch, and who owns the finished work. It should also state what is not included, such as hosting fees, paid plugins or writing."),
      h2("Questions to ask any developer"),
      ul(
        "Will the site be responsive and tested on real devices?",
        "How is the site built for search engines: metadata, sitemap, structured data, speed?",
        "Can I update content myself, or do I need you for every change?",
        "What support is available after launch, and how is it charged?",
        "Who owns the code and design when the project is complete?",
      ),
      h2("Cheap can become expensive"),
      p("The lowest quote is not always the lowest cost. A site that loads slowly, breaks on phones or cannot be edited will cost you in lost enquiries and in rebuilding. At the same time, the highest quote is not automatically the best. Look for clear communication, relevant examples of past work and a developer who asks good questions about your business before naming a price."),
      h2("How we estimate"),
      p("We do not publish a price list. After you tell us your goals, pages and any special features, we ask follow-up questions and prepare an estimate based on scope. You can read more about our approach on our website development page, and you are welcome to contact us with your requirements."),
    ],
  },
  {
    slug: "custom-software-vs-off-the-shelf",
    metaTitle: "Custom Software vs Off-the-Shelf: How to Decide",
    title: "Custom Software vs Off-the-Shelf: How to Decide for Your Business",
    description:
      "Buy ready-made software or build custom? A practical framework for comparing cost, fit, flexibility and long-term ownership.",
    category: "Business Software",
    published: "2026-12-25",
    services: ["business-software-solutions", "custom-web-application-development"],
    body: [
      p("At some point most growing businesses reach the same question: do we keep adapting an existing tool, or do we build software that fits how we work? Neither answer is always right. This article gives you a way to decide."),
      h2("When off-the-shelf software is the better choice"),
      p("If a mainstream product already does what you need, buy it. You get a product that has been tested by many users, regular updates, and support, and you can be running within days. This is especially true for generic needs such as accounting, email or basic project tracking. Building your own version of a solved problem is rarely worth it."),
      h2("Signs you may need custom software"),
      ul(
        "Your team keeps working around the tool with spreadsheets, copy-paste and manual re-entry.",
        "Your process is a source of competitive advantage and generic software would flatten it.",
        "You pay for many features you never use while the one you need is missing.",
        "You need to connect several systems that do not talk to each other.",
        "Software is part of what you sell, such as a customer portal or a platform.",
      ),
      h2("Compare the real costs"),
      p("Off-the-shelf software usually has lower upfront cost but ongoing per-user or per-feature fees, and workarounds have a hidden cost in staff time. Custom software has higher upfront cost, but you own the result, there are no per-seat licences set by someone else, and it can be shaped to the process. Compare costs over several years, not just the first invoice, and include the time your team spends on workarounds."),
      h2("Consider flexibility and control"),
      p("With ready-made tools you depend on the vendor’s roadmap: features can change, prices can rise and products can be discontinued. With custom software you decide what to build next. The trade-off is responsibility: someone must maintain it. That is why support and maintenance should be part of the plan from the beginning."),
      h2("A middle path: start small"),
      p("You do not have to choose all or nothing. A common approach is to keep using existing tools for generic needs and build only the part that is unique, then connect them through integrations. Another is to build a focused first version that solves the most painful process, learn from real use and expand. This reduces risk and gives you something useful early."),
      h2("A simple checklist"),
      ul(
        "Write down the process in plain steps and mark where it hurts.",
        "Check whether any existing product covers at least most of it.",
        "Estimate the multi-year cost of both routes, including staff time.",
        "Decide who will maintain the software afterwards.",
        "Pick the smallest useful first step.",
      ),
      p("If you would like a second opinion, we are happy to look at your process and tell you honestly whether custom software makes sense. Even if the answer is to buy something, that conversation can save you money."),
    ],
  },
  {
    slug: "nextjs-for-business-websites",
    metaTitle: "Why We Use Next.js for Business Websites",
    title: "Why We Use Next.js for Business Websites",
    description:
      "What Next.js is, how it helps with speed and SEO, and when a business website should use it instead of a plain React app or a template.",
    category: "Frontend Development",
    published: "2026-12-25",
    services: ["website-development", "frontend-development"],
    body: [
      p("Next.js is a framework built on React, and it is the foundation of many modern websites, including our own. If you are choosing technology for a business site, here is what it offers and where it fits."),
      h2("React in one minute"),
      p("React is a library for building interfaces from small reusable pieces called components. It is excellent for interactive applications. On its own, however, a typical React app sends mostly empty HTML to the browser and builds the page with JavaScript, which can be slower to display and harder for search engines to read."),
      h2("What Next.js adds"),
      ul(
        "Pre-rendering: pages can be generated as HTML before the visitor arrives, so content appears quickly and is readable by search engines.",
        "Routing: pages are organised through the file structure, which keeps larger sites tidy.",
        "Image and font optimisation: tools to serve appropriately sized images and avoid layout jumps.",
        "Metadata tools: straightforward control of titles, descriptions, canonical URLs and social sharing tags per page.",
        "Backend routes: small server-side endpoints, for example to handle a contact form, without a separate server.",
      ),
      h2("Why this matters for SEO and speed"),
      p("Search engines and visitors both prefer pages that load quickly and show real content immediately. Pre-rendered pages help with both. Next.js does not guarantee rankings, which also depend on content quality and competition, but it removes common technical obstacles."),
      h2("When Next.js is a good fit"),
      ul(
        "Company and service websites where search visibility matters.",
        "Content-heavy sites such as blogs, documentation and case studies.",
        "E-commerce catalogues with many product pages.",
        "Applications that combine public pages with a logged-in area.",
      ),
      h2("When something simpler is enough"),
      p("A one-page site that rarely changes can be plain HTML and CSS. An internal tool behind a login, where search visibility is irrelevant, may not need server rendering. We choose technology to match the project, not to follow a trend."),
      h2("What it means for you as the owner"),
      p("Practically, a Next.js site should feel fast, be easier for search engines to understand, and be built from components that make future changes cheaper. Ask your developer how pages are rendered, how metadata is managed and how you would add a new page. Good answers to those questions are a sign of a well-structured site."),
      p("Our frontend and website services both use React.js and Next.js. If you are not sure whether it fits your project, tell us what you need and we will give you an honest recommendation."),
    ],
  },
  {
    slug: "how-to-choose-a-web-development-company",
    metaTitle: "How to Choose a Web Development Company",
    title: "How to Choose a Web Development Company: A Practical Checklist",
    description:
      "Eight things to check before hiring a web development company: relevant work, communication, process, ownership, support and the red flags to avoid.",
    category: "Buying Guide",
    published: "2026-12-25",
    services: ["website-development", "custom-web-application-development"],
    body: [
      p("Hiring a development company is a significant decision, and it is difficult to judge technical work if you are not a developer. These practical checks help you compare companies fairly."),
      h2("1. Look at relevant work"),
      p("Ask to see projects similar to yours and, where possible, visit the live websites. Does it load quickly on your phone? Is it easy to navigate? Case studies should explain what was built and the company’s own contribution. Be wary of portfolios you cannot verify."),
      h2("2. Check how they communicate"),
      p("The way a company handles your first enquiry predicts the project. Do they ask thoughtful questions about your business, or send a generic price? Are replies clear, and do they explain technical terms in plain language?"),
      h2("3. Understand the process"),
      p("A good company can describe the steps: discovery, planning, building, review, launch and support. You should know when you will see progress and how feedback is handled. A vague process often produces surprises."),
      h2("4. Ask about technology choices"),
      p("A reasonable developer can explain why they would use a particular stack for your project, and what the alternatives are. Be careful if one tool is recommended for every problem."),
      h2("5. Get clarity on ownership"),
      p("Confirm in writing who owns the code, design and content when the project is paid for, and what third-party licences are involved. Our own approach to this is described in our Terms and Conditions, and any serious company should be willing to put it in an agreement."),
      h2("6. Ask about support after launch"),
      p("Software needs maintenance. Ask who fixes bugs, how changes are requested and charged, and who looks after hosting and security. A company that disappears after delivery leaves you exposed."),
      h2("7. Compare quotes like for like"),
      ul(
        "Are the same pages and features included in each quote?",
        "Who provides content and images?",
        "How many revisions are covered?",
        "Are hosting, domains and plugins included or separate?",
      ),
      h2("8. Watch for red flags"),
      ul(
        "Guaranteed top search rankings or instant results.",
        "Pressure to sign immediately, or prices that vanish tomorrow.",
        "No written scope or agreement.",
        "Refusal to explain how the work will be done.",
        "Portfolio items that cannot be shown or checked.",
      ),
      h2("Finally, trust your judgement"),
      p("Choose a team that listens, explains clearly and is honest about what it can and cannot do. A good fit matters as much as a good price. If you would like to talk through your project with us, you are welcome to get in touch."),
    ],
  },
  {
    slug: "postgresql-vs-mongodb",
    metaTitle: "PostgreSQL vs MongoDB: Which Should You Use?",
    title: "PostgreSQL vs MongoDB: Which Database Should Your Application Use?",
    description:
      "A plain-English comparison of PostgreSQL and MongoDB: how each stores data, where each shines and how to choose for your web application.",
    category: "Database Design",
    published: "2026-12-25",
    services: ["database-design-and-integration", "custom-web-application-development", "backend-and-api-development"],
    body: [
      p("Choosing a database early shapes everything that follows, so it deserves a little thought. PostgreSQL and MongoDB are two of the most popular options, and they work quite differently."),
      h2("How they store data"),
      p("PostgreSQL is a relational database. Data lives in tables with defined columns, and tables are linked by relationships, for example customers, orders and payments. MongoDB is a document database. Data is stored as flexible JSON-like documents, and a document can contain nested information without a fixed table structure."),
      h2("Where PostgreSQL shines"),
      ul(
        "Structured data with clear relationships, such as accounts, subscriptions, invoices and records.",
        "Situations where consistency is critical, for example money or inventory.",
        "Reporting that combines information from many tables.",
        "Rules enforced by the database itself, such as required fields and unique values.",
      ),
      h2("Where MongoDB shines"),
      ul(
        "Data whose shape varies between items, such as catalogue entries with different attributes.",
        "Content-style data read as a whole, like articles or game listings.",
        "Early-stage products where the structure is still changing.",
        "Storing nested data together instead of spreading it across tables.",
      ),
      h2("Common misconceptions"),
      p("It is often said that one is “faster” or “more scalable”. In practice, both can serve large applications, and performance depends mostly on good design and indexes. Another myth is that a document database needs no design. Poorly structured documents can become slow and inconsistent in the same way that poorly designed tables do."),
      h2("What about MySQL?"),
      p("MySQL is another relational database, widely supported and a strong choice for many applications. For most business applications the practical choice is between a relational database such as PostgreSQL or MySQL, and a document database such as MongoDB."),
      h2("How to choose"),
      ul(
        "List the main things your application tracks and how they relate.",
        "If relationships and consistency dominate, lean relational.",
        "If records vary widely in shape and are mostly read as one unit, consider documents.",
        "Think about the reports you will need next year, not only the screens you need now.",
        "Consider what your team already knows well.",
      ),
      p("We have used PostgreSQL, MySQL and MongoDB across different projects, and we pick based on the data rather than habit. If you are unsure, our database design service starts with a short review of your data and reports before recommending anything."),
    ],
  },
  {
    slug: "why-website-maintenance-matters",
    metaTitle: "Why Website Maintenance Matters After Launch",
    title: "Why Website and Application Maintenance Matters After Launch",
    description:
      "Launching is only the start. What website and application maintenance includes, what skipping it risks and how to plan support.",
    category: "Maintenance & Support",
    published: "2026-12-25",
    services: ["application-maintenance-and-support", "website-development"],
    body: [
      p("Many owners treat launch day as the finish line. In reality, a website or application is closer to a vehicle than a book: it works best when it is looked after. Here is what maintenance involves and why it pays off."),
      h2("What maintenance actually means"),
      ul(
        "Fixing bugs that appear when real people use the product.",
        "Updating libraries and frameworks as security issues and improvements are released.",
        "Keeping servers configured, patched and secured, including SSL certificates.",
        "Making small improvements and adding features as the business changes.",
        "Checking that forms, payments and integrations still work.",
      ),
      h2("What happens when you skip it"),
      p("Problems build quietly. A certificate expires and visitors see a security warning. A third-party service changes its interface and a form stops sending emails without anyone noticing. An outdated library gets a known vulnerability. Each issue is small on its own, but together they erode trust and can be expensive to fix when they all surface at once."),
      h2("Security is a continuing job"),
      p("Software is rarely attacked because of a clever trick; more often it is because something known and fixable was left unpatched. Regular updates, careful handling of credentials and secure server configuration cut down a large share of avoidable risk."),
      h2("Performance and search"),
      p("Search engines favour fast, working pages. Images grow, content accumulates and small changes can slow a site over time. Occasional checks help you catch problems before visitors, or search engines, do."),
      h2("Plan for support from the start"),
      p("The simplest approach is to decide, before the project ends, who will look after the product. Questions worth answering early:"),
      ul(
        "Who fixes issues, and how do you report them?",
        "Who is responsible for hosting, backups and SSL renewal?",
        "How are new features requested and estimated?",
        "Is support ongoing or ad hoc, and how is it charged?",
      ),
      h2("What if the original developer is gone?"),
      p("This is common. A new team can review the code and the deployment, document how it works and take over safely. It is much easier when the code is organised and the setup is understood, which is why we write code so that others can continue it."),
      h2("Small, regular attention beats emergency repairs"),
      p("Regular care is almost always cheaper than rescue work. If you would like help looking after an existing website or application, our maintenance and support service covers fixes, improvements, integrations and server configuration."),
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((x) => x.slug === slug);
}

export function sortedPosts() {
  return [...posts].sort((a, b) => b.published.localeCompare(a.published));
}

export function getPostsForService(serviceSlug: string) {
  return sortedPosts().filter((x) => x.services.includes(serviceSlug));
}

export function getRelatedPosts(slug: string, limit = 3) {
  const current = getPost(slug);
  if (!current) return [];
  return sortedPosts()
    .filter((x) => x.slug !== slug)
    .sort((a, b) => b.services.filter((s) => current.services.includes(s)).length - a.services.filter((s) => current.services.includes(s)).length)
    .slice(0, limit);
}

export function postWordCount(post: BlogPost) {
  return post.body.reduce((n, b) => n + (b.type === "ul" ? b.items.join(" ") : b.text).split(/\s+/).length, 0);
}

export function readingMinutes(post: BlogPost) {
  return Math.max(1, Math.round(postWordCount(post) / 220));
}
