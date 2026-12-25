/**
 * SERVICE PAGES — long-form content for /services/[slug]. Keyed by the slug in data/services.ts.
 *
 * RULES: no invented prices, timelines, client numbers or guarantees. Pricing sections describe HOW we
 * estimate, never a figure. `relatedProjects` are slugs from data/projects.ts.
 */
export type ServicePageContent = {
  /** <title> (without the site suffix) and meta description. */
  metaTitle: string;
  metaDescription: string;
  /** Opening paragraphs under the page heading. */
  intro: string[];
  whoFor: { title: string; text: string };
  /** What is delivered. */
  deliverables: Array<{ title: string; text: string }>;
  /** Numbered delivery steps. */
  process: Array<{ title: string; text: string }>;
  /** Why these technologies. */
  techNotes: string[];
  /** How the project is scoped and estimated. */
  pricing: { intro: string; factors: string[]; outro: string };
  faqs: Array<{ question: string; answer: string }>;
  relatedProjects: string[];
};

export const servicePages: Record<string, ServicePageContent> = {
  "website-development": {
    metaTitle: "Website Development Services | Responsive, SEO-Friendly Websites",
    metaDescription:
      "Custom website development with React.js and Next.js: responsive, fast, search-friendly business websites. Process, pricing approach and FAQs.",
    intro: [
      "Your website is usually the first thing a potential customer sees, and it has to do several jobs at once: explain what you do, build trust, load quickly on a phone, appear in search results and make it easy to get in touch. We design and build websites that do all of this, using React.js and Next.js with clean HTML and CSS underneath.",
      "We do not start from a generic template. We start from what your business sells, who you sell it to and what you want a visitor to do next, and we shape the structure, content hierarchy and design around that. The result is a website you can maintain and extend, not one you have to rebuild in two years.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Service companies, manufacturers, consultants, startups and growing businesses that need a professional corporate or service website, or an existing website that is slow, hard to update or not performing in search.",
    },
    deliverables: [
      { title: "Responsive layouts", text: "Every page is designed to work on mobile, tablet and desktop screens, not just scaled down from a desktop design." },
      { title: "Search-friendly structure", text: "Semantic HTML, a logical heading hierarchy, page titles, descriptions, canonical URLs, a sitemap and structured data so search engines can understand each page." },
      { title: "Reusable components", text: "Pages are assembled from reusable components, so adding a page or changing a section does not mean rewriting code." },
      { title: "Contact and inquiry flows", text: "Inquiry forms that validate input and send enquiries to your inbox, plus clear calls to action so visitors know what to do next." },
      { title: "Performance and accessibility", text: "Optimised images, sensible loading, keyboard-friendly navigation and readable contrast, because a slow or hard-to-use site loses visitors." },
    ],
    process: [
      { title: "Discovery", text: "We learn about your business, audience, services and goals, and review any existing website, content and branding." },
      { title: "Structure and content plan", text: "We agree the pages, navigation and the message of each page before any design work, so the build does not drift." },
      { title: "Design and build", text: "We build the pages as working, responsive code, so you review the real website rather than static pictures." },
      { title: "Review and refine", text: "You review on real devices. We apply feedback, check responsiveness, accessibility and search basics, and test forms end to end." },
      { title: "Launch and handover", text: "We deploy to production with your domain and HTTPS, and explain how the site is structured so it can be maintained and extended." },
    ],
    techNotes: [
      "We build with React.js and Next.js because they let us deliver fast, search-friendly pages while keeping the code organised into components. Next.js can pre-render pages, which helps load speed and lets search engines read your content without waiting for scripts to run.",
      "For styling we use modern CSS and component-level design, and we keep the markup clean HTML so the site stays accessible. We choose technology to fit the job: a five-page company website does not need the same architecture as a large content platform.",
    ],
    pricing: {
      intro: "We do not publish a fixed price list, because two websites called “a company website” can be very different projects. We prepare an estimate after understanding your requirements. The main factors are:",
      factors: [
        "The number and type of pages, and whether content is ready or needs to be written",
        "Design depth, including custom visuals, animation and brand work",
        "Functionality such as forms, search, multilingual content or integrations",
        "Whether an existing site needs content migrated or redirects preserved",
        "Deployment, domain and hosting setup",
      ],
      outro: "Tell us what you have in mind through the contact form and we will come back with questions and an estimate based on scope, not a generic quote.",
    },
    faqs: [
      { question: "Will my website work on mobile phones?", answer: "Yes. Responsive layout is part of every page we build, and we check pages on small, medium and large screens before launch." },
      { question: "Can you improve my existing website instead of building a new one?", answer: "Often yes. We can review what you have, and depending on its condition we may improve it, rebuild parts of it or recommend a fresh build. We will explain the trade-offs." },
      { question: "Will the website be ready for search engines?", answer: "We build the technical foundations: clean structure, metadata, sitemap, structured data and fast pages. Rankings also depend on content, competition and time, and no one can honestly guarantee a position." },
      { question: "Can I update the content myself later?", answer: "Content is organised in a clear, centralised way so changes are simple. If you need a content management interface, we can discuss building an admin area for it." },
    ],
    relatedProjects: ["testwatt", "softstorm-technosys", "zopigames"],
  },

  "custom-web-application-development": {
    metaTitle: "Custom Web Application Development | Portals, Dashboards, Management Systems",
    metaDescription:
      "Custom web application development: customer portals, admin dashboards and workflow systems with React.js, Node.js and PostgreSQL or MongoDB.",
    intro: [
      "Some business problems are not solved by a website or by an off-the-shelf tool. You may need a customer portal where clients track their requests, an admin dashboard that replaces a tangle of spreadsheets, or a system that follows the exact steps your team already uses. That is custom web application development.",
      "We build the whole thing as one coordinated solution: the interface people use, the backend that applies your rules, the database that holds the information, and the integrations that connect to the other services you rely on. Because one team owns every layer, features fit together instead of being bolted on.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Businesses and startups with a workflow that existing software handles badly, teams that want to move from spreadsheets and email to a proper system, and founders who need an MVP or first version of a web product.",
    },
    deliverables: [
      { title: "Customer portals", text: "Secure areas where your customers sign in to view information, submit requests, upload documents or manage a subscription." },
      { title: "Admin dashboards", text: "Back-office screens to manage users, content, orders or records, with the views and filters your team actually needs." },
      { title: "Authentication and roles", text: "Sign-in, password handling and role-based access so each person sees and does only what they should." },
      { title: "Workflow features", text: "Logic that mirrors your process: statuses, approvals, notifications, uploads and reporting, designed around how you work." },
      { title: "Integrations", text: "Connections to payment gateways, email, Google services and other APIs that your application depends on." },
    ],
    process: [
      { title: "Understand the workflow", text: "We map who uses the system, what they do today and where time or accuracy is lost, before deciding what to build." },
      { title: "Define scope and a first version", text: "We separate must-have features from nice-to-haves, so a useful first version can ship early and grow." },
      { title: "Design the data and the screens", text: "We model the database and sketch the key screens together, because the shape of your data decides how well the system scales." },
      { title: "Build in working increments", text: "Features are delivered in usable pieces that you can try and comment on, rather than one reveal at the end." },
      { title: "Test, deploy and support", text: "We test the main flows, set up the production server with HTTPS, and stay available for fixes and improvements after launch." },
    ],
    techNotes: [
      "Our usual stack is React.js or Next.js on the frontend and Node.js with Express.js on the backend, backed by PostgreSQL or MongoDB. React gives a responsive, component-based interface; Node.js lets frontend and backend share a language, which keeps a small team productive and the codebase consistent.",
      "PostgreSQL suits structured, relational data such as accounts, subscriptions and records that must stay consistent. MongoDB fits flexible, document-shaped data. We recommend one based on your data, not by habit.",
    ],
    pricing: {
      intro: "Custom applications are estimated after discovery, because the scope drives everything. We look at:",
      factors: [
        "The number of user roles and the screens each one needs",
        "Complexity of business rules, workflows and reporting",
        "Integrations such as payments, email or Google services",
        "Data volume, security needs and any migration from existing systems",
        "Whether you want a smaller first release followed by phases",
      ],
      outro: "Starting with a focused first version is usually the most cost-effective path: you learn from real use before investing in everything on the wish list.",
    },
    faqs: [
      { question: "Why build custom instead of buying existing software?", answer: "Existing tools are cheaper to start with and often right. Custom software makes sense when your process is distinctive, when tools cannot be made to fit, or when software is part of the product you sell." },
      { question: "Can you build an MVP for my startup?", answer: "Yes. We help define a minimal first version that validates your idea, built on a foundation that can grow rather than be thrown away." },
      { question: "Who owns the code?", answer: "Ownership of the delivered work is set out in the project agreement. We discuss and agree it before work starts, as described in our Terms." },
      { question: "Can you add features to an application that already exists?", answer: "Yes. We can review an existing codebase and extend it, fix issues or integrate new services." },
    ],
    relatedProjects: ["ecomtool", "realtime-conveyancer", "kracknow"],
  },

  "ecommerce-development": {
    metaTitle: "E-commerce Development Services | Custom Online Stores with Razorpay",
    metaDescription:
      "Custom e-commerce development with Next.js, Node.js and MongoDB: catalogues, checkout, inventory, admin dashboards and Razorpay payments.",
    intro: [
      "A template store gets you online quickly, but many businesses outgrow it: the checkout cannot be adjusted, the product data does not fit, or the admin area does not match how orders are actually handled. We build custom online stores shaped around your products and your operations.",
      "That covers everything a store needs: a browsable catalogue, search, a cart and checkout, payment gateway integration such as Razorpay, and an admin area where you manage products, orders and inventory without touching code.",
      "A common mistake is to treat an online store as a website with a shopping cart added on. In reality, the quality of the catalogue data, the clarity of the checkout and the reliability of order handling decide whether customers buy and whether your team can fulfil what they order. We plan those operational details at the start, so that launch day is not the first time anyone asks how a refund or a stock correction will be handled.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Brands and retailers selling their own products online, businesses moving from marketplace-only selling to their own store, and companies whose current store platform cannot support the way they sell.",
    },
    deliverables: [
      { title: "Product catalogue and search", text: "Categories, product pages with images and variants, and search and filtering so customers find items quickly." },
      { title: "Cart and checkout", text: "A clear, short checkout flow with address capture, order summary and confirmation, designed to reduce abandoned purchases." },
      { title: "Payment gateway integration", text: "Secure online payments through gateways such as Razorpay, with payment status handled reliably on the server." },
      { title: "Admin dashboard", text: "Screens to manage products, prices, stock, orders and customers in one place." },
      { title: "Order and inventory management", text: "Order statuses and stock levels that stay in step, so you do not sell what you do not have." },
    ],
    process: [
      { title: "Catalogue and operations review", text: "We look at your products, variants, pricing rules, shipping and how orders are fulfilled today." },
      { title: "Store flow design", text: "We plan the customer journey from landing page to confirmation, and the admin journey from new order to dispatch." },
      { title: "Build the storefront and admin", text: "Storefront, backend, database and admin area are built together so data flows cleanly between them." },
      { title: "Payments and testing", text: "We integrate the payment gateway and test successful, failed and cancelled payments, plus the order and stock updates that follow." },
      { title: "Launch and improve", text: "We deploy with HTTPS on production hosting, then refine based on how customers actually use the store." },
    ],
    techNotes: [
      "We build stores with Next.js and React.js for fast, search-friendly product pages, with Node.js and MongoDB handling orders, products and customers. Server-rendered product pages help search engines read your catalogue.",
      "Payment handling is done on the server: the browser never decides that an order is paid. We verify payment results with the gateway before marking an order complete, which prevents a whole class of errors.",
    ],
    pricing: {
      intro: "Store cost varies widely, so we estimate after reviewing your catalogue and operations. The drivers are:",
      factors: [
        "Number of products, variants and categories, and whether data must be imported",
        "Payment methods and gateway configuration",
        "Shipping, tax and discount rules",
        "Admin features, reports and staff roles",
        "Integrations with accounting, courier or marketing tools",
      ],
      outro: "Remember to budget for third-party fees too: payment gateways, domains and hosting have their own charges, which are separate from development.",
    },
    faqs: [
      { question: "Which payment gateways do you integrate?", answer: "Razorpay is the one we have integrated in our own projects. Other gateways can be discussed depending on your market and needs." },
      { question: "Can I manage products and stock myself?", answer: "Yes. The admin dashboard is built so you or your team can add products, change prices, track stock and handle orders without a developer." },
      { question: "Will the store be fast on mobile?", answer: "Mobile is where most shopping happens, so we design the storefront mobile-first and optimise images and loading." },
      { question: "Can you move my store from another platform?", answer: "Often yes. We would review your existing products and order data and plan how to migrate it." },
    ],
    relatedProjects: ["ecomtool", "kracknow"],
  },

  "backend-and-api-development": {
    metaTitle: "Backend & API Development | Node.js, Express.js, REST APIs",
    metaDescription:
      "Backend and REST API development with Node.js and Express.js: secure authentication, database design and third-party integrations.",
    intro: [
      "The part of an application that people never see is often the part that decides whether it works: how data is stored, how users are authenticated, how payments are confirmed and how other systems connect to yours. We build backends and APIs that are structured, secure and ready to grow.",
      "We work with Node.js and Express.js to create REST APIs for web applications and for other clients such as Chrome Extensions, and we integrate the third-party services your product depends on, including payment gateways and Google APIs.",
      "A good backend is mostly invisible when it works and very expensive when it does not. Data that is not validated, permissions that are checked only in the browser, and integrations that fail silently are the typical sources of trouble. We focus on those unglamorous details: predictable behaviour, clear errors and logs, and code that another developer can read and extend later.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Teams with a frontend but no backend, products whose existing API is hard to extend, and businesses that need systems to talk to each other, such as an application connecting to a payment provider or Google services.",
    },
    deliverables: [
      { title: "Structured REST APIs", text: "Consistent, well-organised endpoints with clear request and response formats and meaningful error messages." },
      { title: "Authentication and authorization", text: "Secure sign-in and permission checks so users can only reach what they are allowed to." },
      { title: "Third-party integrations", text: "Payment gateways, Google APIs, email delivery and other services connected reliably, including handling of failures." },
      { title: "File and email handling", text: "Uploads, image handling and transactional email built into the backend." },
      { title: "Chrome Extension backends", text: "Server-side APIs that let a browser extension sync data with a web application securely." },
    ],
    process: [
      { title: "Define what the API must do", text: "We list the data, actions and clients (web, extension, other systems) so the interface matches real needs." },
      { title: "Design data and endpoints", text: "We model the database and design endpoints and permissions before writing code, which avoids costly rework." },
      { title: "Build with validation and security", text: "Input is validated, secrets are kept out of the code, and access is checked on the server for every request." },
      { title: "Integrate and test", text: "We connect external services and test normal flows, failures and edge cases." },
      { title: "Document and deploy", text: "We document how the API works and deploy it to a production server with HTTPS and process management." },
    ],
    techNotes: [
      "Node.js with Express.js is a practical foundation for web backends: it handles many concurrent requests efficiently and uses the same language as the frontend, so teams share knowledge and code conventions.",
      "We pair it with MongoDB, PostgreSQL or MySQL depending on the data. The database choice matters as much as the framework, so we make it deliberately during design rather than defaulting.",
    ],
    pricing: {
      intro: "Backend work is estimated from the surface area of the system. We consider:",
      factors: [
        "The number of endpoints and the complexity of the rules behind them",
        "Authentication model and user roles",
        "Number and quality of third-party integrations",
        "Data migration or an existing API we must remain compatible with",
        "Documentation and testing expectations",
      ],
      outro: "Integrations with poorly documented external services take longer than they appear, which is why we review them early in the estimate.",
    },
    faqs: [
      { question: "Can you build an API for my existing frontend?", answer: "Yes. We can design an API around what your frontend needs or around an interface you already have." },
      { question: "How do you keep the backend secure?", answer: "We validate input, check permissions on the server, protect credentials and run production over HTTPS. Security is built into design, not added at the end." },
      { question: "Can you integrate Google services?", answer: "Yes, we have integrated Google APIs in our own projects and can discuss what your use case needs." },
      { question: "Do you work on an existing backend?", answer: "Yes. We can review, fix and extend existing Node.js backends." },
    ],
    relatedProjects: ["ecomtool", "softstorm-technosys", "kracknow"],
  },

  "business-software-solutions": {
    metaTitle: "Business Software Solutions | Custom Management Systems & Workflow Tools",
    metaDescription:
      "Custom business software: management systems, workflow tools and reporting built around your processes with React.js, Node.js and PostgreSQL.",
    intro: [
      "Many businesses run on a patchwork of spreadsheets, shared folders and message threads. It works until it doesn’t: information gets duplicated, nobody is sure which version is current, and simple questions take hours to answer. Business software replaces that patchwork with one organised system.",
      "We build management systems, workflow tools and reporting views around your actual processes, with sign-in and permissions so the right people see the right information, and connections to the tools you already use.",
      "The most successful business systems start small. Rather than attempting to digitise every process at once, we usually pick the one that causes the most friction, build it well, and let your team’s real experience guide what comes next. This keeps the project manageable, gets value delivered early and avoids building features nobody ends up using.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Operations-heavy businesses such as property, education, services and trade, teams that keep critical information in spreadsheets, and managers who need reliable records and reports.",
    },
    deliverables: [
      { title: "Management systems", text: "Central records for customers, properties, orders, exams, documents or whatever your business manages, with search and filters." },
      { title: "Workflow tools", text: "Statuses, assignments and notifications that move work from one step to the next without chasing people." },
      { title: "Role-based access", text: "Staff, managers and administrators each get the views and permissions that fit their role." },
      { title: "Reporting and data views", text: "Dashboards and tables that answer the questions you ask every week, without manual compiling." },
      { title: "Integrations", text: "Links to Google services and other tools you already use, so you are not retyping data." },
    ],
    process: [
      { title: "Walk through the process", text: "We follow the work as it happens today, who does what, which information is needed and where it gets stuck." },
      { title: "Decide what to automate", text: "Not everything should be software. We pick the steps where a system gives the biggest gain." },
      { title: "Model the information", text: "We design how records relate to each other so reports are accurate and the system can grow." },
      { title: "Build and trial", text: "We deliver working parts for your team to try on real tasks and refine." },
      { title: "Roll out and support", text: "We deploy the system, help your team start using it and keep improving it with real feedback." },
    ],
    techNotes: [
      "We build business systems with React.js, Node.js and PostgreSQL. A relational database is usually the right choice here because business records are structured and must stay consistent, and PostgreSQL handles reporting queries well.",
      "We use Google APIs where they fit, for example to connect documents or accounts your team already uses, so the new system complements current tools instead of competing with them.",
    ],
    pricing: {
      intro: "We estimate business software after we understand the process, because the effort lies in the rules, not the screens. Factors include:",
      factors: [
        "How many types of records and user roles there are",
        "The number of workflow steps and automatic notifications",
        "Reports and exports required",
        "Existing data to import from spreadsheets or other systems",
        "Integrations with other tools",
      ],
      outro: "A phased approach lets you start with the most painful process and add others once the first is working.",
    },
    faqs: [
      { question: "Why not just use ready-made software?", answer: "If a ready-made tool fits, use it. We build custom when tools force awkward workarounds or when your process is part of what makes your business different." },
      { question: "Can you import our existing spreadsheet data?", answer: "Usually yes. We review the data, clean it up as needed and import it into the new system." },
      { question: "Will my team need training?", answer: "We design interfaces to be clear, and we can explain how the system works when it is handed over." },
      { question: "Can the system grow later?", answer: "Yes. A clean data model and component-based code make it practical to add features and processes later." },
    ],
    relatedProjects: ["realtime-conveyancer", "ecomtool", "kracknow"],
  },

  "application-maintenance-and-support": {
    metaTitle: "Application Maintenance & Support | Bug Fixes, Updates, Server Setup",
    metaDescription:
      "Application maintenance and support: bug fixes, new features, integrations, and Linux, Nginx, PM2 and SSL server setup for web apps.",
    intro: [
      "Launching software is the beginning, not the end. Libraries need updates, users find edge cases, requirements change, and servers need looking after. Without attention, a working application slowly becomes fragile.",
      "We support existing web applications with bug fixes, improvements, new features and integrations, and we handle the production side too: server configuration, domain and SSL setup, and keeping the application running.",
      "Good support is not only about reacting to problems. It is also about understanding your application well enough to spot risks before they surface: an outdated dependency, a certificate about to expire or a server that is running without proper process management. We aim to leave every application in a more understandable and more stable state than we found it.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Businesses whose original developer is no longer available, teams with a working application that needs improvements, and owners who want someone responsible for hosting and uptime.",
    },
    deliverables: [
      { title: "Bug fixes and improvements", text: "We reproduce reported problems, fix the cause rather than the symptom and check that nothing else breaks." },
      { title: "New features and integrations", text: "Additional functionality or connections to new services, added to the existing codebase in a consistent way." },
      { title: "Server configuration", text: "Setup and care of Linux and Ubuntu servers, with Nginx as a web server and PM2 to keep Node.js applications running." },
      { title: "SSL and domains", text: "HTTPS certificates and domain configuration so the application is served securely." },
      { title: "Technical support", text: "A knowledgeable person to ask when something behaves unexpectedly." },
    ],
    process: [
      { title: "Review the application", text: "We read the code, check how it is deployed and note risks, so we know what we are looking after." },
      { title: "Agree priorities", text: "Urgent faults come first. We list improvements and agree an order that fits your needs." },
      { title: "Fix and improve in small steps", text: "Changes are made in small, understandable steps, so each can be checked and reversed if needed." },
      { title: "Deploy carefully", text: "We release to the production server in a controlled way and verify the result." },
      { title: "Keep it healthy", text: "We stay available for follow-up fixes, updates and new requirements." },
    ],
    techNotes: [
      "For hosting we work with Linux and Ubuntu servers (including VPS hosting), Nginx as a reverse proxy and web server, PM2 to run and restart Node.js processes, and SSL/HTTPS for secure connections.",
      "We are comfortable with code that someone else wrote. We start by understanding the existing structure and follow its conventions instead of rewriting for the sake of it.",
    ],
    pricing: {
      intro: "Support can be a one-time job or ongoing. We discuss the arrangement with you based on:",
      factors: [
        "The size and condition of the existing codebase",
        "Whether you need one-off fixes or regular ongoing support",
        "How urgent and how frequent the changes are expected to be",
        "Hosting responsibility: whether we manage the server or only the code",
        "Documentation available for the current system",
      ],
      outro: "We will be honest if an application would be better rebuilt than patched, and explain why.",
    },
    faqs: [
      { question: "Can you take over an application built by someone else?", answer: "Yes. We begin with a review of the code and the deployment so we understand what we are taking on." },
      { question: "Do you manage servers?", answer: "We configure and support Linux servers for web applications, including Nginx, PM2 and SSL. Hosting accounts and fees remain yours." },
      { question: "Can you fix a problem on a live site quickly?", answer: "Contact us with the details. We will tell you what we can do and how soon, without overpromising." },
      { question: "Do you add new features during support?", answer: "Yes. Improvements and integrations are part of what we do, alongside fixes." },
    ],
    relatedProjects: ["ecomtool", "testwatt"],
  },

  "frontend-development": {
    metaTitle: "Frontend Development Services | React.js, Next.js & Redux",
    metaDescription:
      "Frontend development with React.js, Next.js and Redux: component-based, responsive, accessible interfaces that integrate cleanly with your REST APIs.",
    intro: [
      "The interface is where your product meets your users. A slow, confusing or broken frontend makes even excellent software feel poor. We build interfaces with React.js and Next.js that are fast, responsive and structured so they stay easy to change as the product grows.",
      "We can build a complete interface from scratch, improve an existing one, or work alongside your backend team, connecting the screens to REST APIs and managing application state with Redux when an application needs it.",
      "Frontend quality shows up in small details: how quickly a page responds, whether a form explains what went wrong, and whether the interface still makes sense on a small screen. These details are rarely visible in a design file, which is why we build with real data and test on real devices throughout, not only at the end of the project.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Product teams that need frontend capacity, businesses whose backend is ready but whose interface is not, and owners of applications whose UI is hard to maintain or inconsistent.",
    },
    deliverables: [
      { title: "Component-based architecture", text: "Interfaces assembled from small, reusable components, so the design stays consistent and changes stay local." },
      { title: "State management", text: "Redux where application state is shared and complex, and simpler approaches where it is not." },
      { title: "REST API integration", text: "Screens that load, create and update data through your API with proper loading and error states." },
      { title: "Responsive interfaces", text: "Layouts that adapt to phones, tablets and desktops." },
      { title: "Accessible interactions", text: "Keyboard support, labels and focus handling so more people can use the product." },
    ],
    process: [
      { title: "Review requirements and designs", text: "We look at what each screen must do, any existing designs and the API we will connect to." },
      { title: "Plan the component structure", text: "We decide the shared components and conventions first, which prevents duplicated, inconsistent UI later." },
      { title: "Build screen by screen", text: "Each screen is built, connected to real data and checked on different devices." },
      { title: "Handle the unhappy paths", text: "Loading, empty, error and validation states are designed deliberately, because they decide how reliable the app feels." },
      { title: "Polish and hand over", text: "We tidy, test the main flows and leave the code organised so your team can continue." },
    ],
    techNotes: [
      "React.js is our main tool for interactive interfaces, and Next.js adds routing, server rendering and performance features when pages need to load fast and be found in search. We use Redux selectively: it is excellent for complex shared state, and unnecessary for simple apps.",
      "We write plain JavaScript, HTML and CSS fundamentals carefully, since frameworks sit on top of them. Good semantics and layout solve many problems without any library.",
    ],
    pricing: {
      intro: "Frontend work is estimated from the screens and behaviour involved. We look at:",
      factors: [
        "The number of unique screens and how interactive they are",
        "Whether designs exist or must be created",
        "Complexity of state, forms and data tables",
        "Readiness and quality of the API being used",
        "Responsive and accessibility requirements",
      ],
      outro: "Clear designs and a ready API are the two things that most reduce frontend cost and time.",
    },
    faqs: [
      { question: "Do you work from designs we provide?", answer: "Yes. We can implement your designs faithfully, or help shape the interface if you have not got them yet." },
      { question: "React or Next.js: which should I choose?", answer: "If pages need to be found in search or load very fast, Next.js is usually the better fit. For internal tools behind a login, plain React is often enough. We will recommend based on your case." },
      { question: "Can you fix a messy existing frontend?", answer: "Yes. We can refactor into components, fix inconsistencies and improve performance step by step." },
      { question: "Will you connect to our existing API?", answer: "Yes, as long as we can access its documentation or understand its behaviour." },
    ],
    relatedProjects: ["softstorm-technosys", "kracknow", "ecomtool"],
  },

  "database-design-and-integration": {
    metaTitle: "Database Design & Integration | MongoDB, PostgreSQL, MySQL",
    metaDescription:
      "Database design and integration with MongoDB, PostgreSQL and MySQL: schema design, index optimisation, SQL views and backend integration.",
    intro: [
      "A database is the memory of your application, and its design decides how fast, accurate and flexible the application will be for years. Poorly designed tables make every feature harder to build and every report slower to run.",
      "We design databases that fit your data: relational schemas with proper relationships, indexes and SQL views for efficient querying, or flexible document models where the data calls for it, and we connect them cleanly to your backend.",
      "Database problems tend to appear late and cost the most to fix, because by then the application, its reports and its data all depend on the original structure. Investing a little time up front to think through entities, relationships and the queries you will need is one of the highest-value things you can do for any application, large or small.",
    ],
    whoFor: {
      title: "Who this is for",
      text: "Teams starting a new application who want the data model right from the beginning, and owners of applications that have become slow, inconsistent or difficult to report on.",
    },
    deliverables: [
      { title: "Relational schema design", text: "Tables and relationships that reflect your business, with constraints that keep data consistent." },
      { title: "Index optimisation", text: "Indexes chosen for the queries your application actually runs, so lookups stay fast as data grows." },
      { title: "SQL views", text: "Views that simplify complex queries and give reports a stable, readable source." },
      { title: "Document models", text: "MongoDB structures for flexible data, designed for how it is read, not just how it is stored." },
      { title: "Backend integration", text: "Clean connection code, sensible queries and safe handling of changes to the data structure." },
    ],
    process: [
      { title: "Understand the data", text: "We list the things your system tracks, how they relate and how they change over time." },
      { title: "Choose the database", text: "We pick between PostgreSQL, MySQL and MongoDB based on the shape and use of your data." },
      { title: "Model and review", text: "We draw the structure and review it against real scenarios and reports before building." },
      { title: "Implement and optimise", text: "We create the schema, add indexes and views, and examine slow queries." },
      { title: "Integrate and migrate", text: "We connect the backend and, where needed, move existing data across carefully." },
    ],
    techNotes: [
      "PostgreSQL and MySQL are relational databases, strong when data is structured and relationships matter. PostgreSQL offers advanced features that help with complex reporting; MySQL is widely supported and a good fit for many applications.",
      "MongoDB stores flexible documents. It suits data whose shape varies or changes frequently, such as content or catalogue items, but it still needs deliberate design to stay fast and consistent.",
    ],
    pricing: {
      intro: "Database work is usually part of a wider project, but can be done on its own. The effort depends on:",
      factors: [
        "The number of entities and relationships",
        "Reporting and query complexity",
        "Existing data that must be cleaned or migrated",
        "Performance problems that need investigation",
        "Integration with an existing backend",
      ],
      outro: "A short design review is often the best first step: it surfaces problems cheaply, before they are built into the application.",
    },
    faqs: [
      { question: "Which database is best for my project?", answer: "It depends on your data. Structured, related records usually suit PostgreSQL or MySQL; flexible, document-like data can suit MongoDB. We explain the reasoning." },
      { question: "Can you speed up a slow database?", answer: "Often, yes. We examine the slow queries and the indexes and structure behind them, and fix the causes." },
      { question: "Can you migrate data to a new system?", answer: "Yes. We plan the mapping, test on a copy and migrate carefully." },
      { question: "Do you design databases without building the application?", answer: "Yes, a design or review engagement is possible if that is what you need." },
    ],
    relatedProjects: ["realtime-conveyancer", "kracknow", "zopigames"],
  },
};
