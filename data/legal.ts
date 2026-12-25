import { siteConfig } from "@/data/site-config";

/**
 * LEGAL PAGES CONTENT — Terms & Conditions and Privacy Policy.
 *
 * OWNER: please review everything below, and confirm the items in `legalConfig`.
 * This text was drafted from what the website actually does (see the "VERIFIED FACTS" comment) and is
 * written in plain language, but it is NOT a substitute for review by a qualified lawyer.
 * Clauses worth a lawyer's attention are marked "LEGAL REVIEW".
 *
 * VERIFIED FACTS about this website (from the source code):
 *  - The only data collection is the contact/enquiry form: full name, email, company (optional),
 *    service needed, estimated budget, expected timeline, project description (optional).
 *  - On submit, the server emails the enquiry to the business inbox and a confirmation to the sender,
 *    through an SMTP email service (configured in .env; currently Gmail SMTP). Nothing is stored in a database.
 *  - Google Analytics 4 (Google tag) is loaded when NEXT_PUBLIC_GA_ID is set; it sets analytics cookies.
 *    No advertising or tracking pixels. Fonts are self-hosted.
 *  - (older note) the site sets no other cookies and uses
 *    no localStorage. Fonts are self-hosted at build time (next/font). Images are served from this site.
 *  - Outbound links: WhatsApp click-to-chat, the business email, and the live websites of showcased projects.
 *  - Hosted on Vercel (from the site address).
 * If any of this changes (analytics, a database, a CRM, chat widgets…), update the Privacy Policy.
 */

export const legalConfig = {
  /** ISO date. Change it whenever you edit either document. */
  lastUpdated: "2026-12-25",

  /**
   * OWNER TO CONFIRM — city/state whose courts should hear disputes, e.g. "Surat, Gujarat".
   * While empty, the Terms say "the courts of competent jurisdiction in India".
   */
  jurisdictionCity: "",

  /** OWNER TO CONFIRM — optional name of the person who handles privacy requests / grievances. */
  grievanceContactName: "",
};

export type LegalBlock = { type: "p"; text: string } | { type: "ul"; items: string[] };
export type LegalSection = { id: string; title: string; blocks: LegalBlock[] };
export type LegalDocument = {
  slug: "terms-and-conditions" | "privacy-policy";
  path: string;
  title: string;
  eyebrow: string;
  description: string;
  seo: { title: string; description: string };
  intro: string;
  sections: LegalSection[];
};

const p = (text: string): LegalBlock => ({ type: "p", text });
const ul = (...items: string[]): LegalBlock => ({ type: "ul", items });

const name = siteConfig.brandName;
const email = siteConfig.email;
const site = siteConfig.siteUrl.replace(/^https?:\/\//, "").replace(/\/+$/, "");
const courts = legalConfig.jurisdictionCity
  ? `the courts at ${legalConfig.jurisdictionCity}, India`
  : "the courts of competent jurisdiction in India";

/* ------------------------------------------------------------------ */
/*  TERMS & CONDITIONS                                                  */
/* ------------------------------------------------------------------ */
export const termsDocument: LegalDocument = {
  slug: "terms-and-conditions",
  path: "/terms-and-conditions",
  title: "Terms & Conditions",
  eyebrow: "LEGAL",
  description: `The terms that apply when you use the ${name} website and when you enquire about our software development services.`,
  seo: {
    title: "Terms & Conditions",
    description: `Read the Terms & Conditions for using the ${name} website and engaging our software development, web application, e-commerce and IT services.`,
  },
  intro: `These Terms & Conditions explain the rules for using the ${name} website and the general basis on which we handle enquiries and quotations for our services. Please read them carefully.`,
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      blocks: [
        p(`Welcome to the website of ${name} (“we”, “us”, “our”), available at ${site}. These Terms & Conditions (“Terms”) govern your access to and use of this website and set out the general terms that apply to our services.`),
        p("It is important to distinguish between two groups of people:"),
        ul(
          "Website visitors: anyone who browses this website or sends us an enquiry. These Terms apply to you.",
          "Clients: customers who engage us for a project. In addition to these Terms, a client’s project is governed by a separate written proposal, quotation, statement of work or agreement that sets out its specific commercial terms.",
        ),
      ],
    },
    {
      id: "acceptance-of-terms",
      title: "Acceptance of Terms",
      blocks: [
        p("By accessing or using this website, or by submitting an enquiry through it, you confirm that you have read, understood and agree to be bound by these Terms and by our Privacy Policy. If you do not agree, please do not use the website."),
        p("If you use this website on behalf of a business, you confirm that you are authorised to accept these Terms on its behalf."),
      ],
    },
    {
      id: "about-us",
      title: `About ${name}`,
      blocks: [
        p(`${name} is a software development and IT solutions business. We design and build websites, web applications, e-commerce solutions and business software for startups, small and medium businesses, entrepreneurs, digital agencies, e-commerce businesses and international clients.`),
        p(`You can reach us at ${email}.`),
      ],
    },
    {
      id: "services-offered",
      title: "Services Offered",
      blocks: [
        p("Our services currently include:"),
        ul(
          "Website Development",
          "Custom Web Application Development",
          "E-commerce Development",
          "Backend & API Development",
          "Business Software Solutions",
          "Frontend Development",
          "Database Design & Integration",
          "Application Maintenance & Support",
        ),
        p("Descriptions on this website are for general information. We may add, change or discontinue services at any time. A service is only provided to you once the scope, fees and timelines have been agreed in writing."),
      ],
    },
    {
      id: "website-usage-eligibility",
      title: "Website Usage and Eligibility",
      blocks: [
        p("You may use this website only for lawful purposes and in line with these Terms. To engage us for services, you must be at least 18 years old and legally able to enter into a binding contract, or be acting for a business that is."),
        p("The information on this website is provided for general information only. It is not a quotation, an offer or professional advice, and it does not by itself create a client relationship."),
      ],
    },
    {
      id: "user-responsibilities",
      title: "User Responsibilities",
      blocks: [
        p("When using this website you agree not to:"),
        ul(
          "provide false, misleading or someone else’s personal information",
          "attempt to gain unauthorised access to the website, its servers or related systems",
          "introduce malware, or use bots, scrapers or other automated means to disrupt or overload the website",
          "submit unlawful, abusive, defamatory, infringing or otherwise harmful content",
          "copy, resell or reuse the website’s content, design or code except as these Terms allow",
        ),
      ],
    },
    {
      id: "project-enquiries",
      title: "Project Enquiries and Communication",
      blocks: [
        p("You can contact us through the enquiry form, by email or through the WhatsApp link on this website. Submitting an enquiry does not create a contract. A contract for services exists only when both parties have agreed to a written proposal, quotation or agreement."),
        p("We will use the contact details you provide to respond to you. Please make sure they are accurate. We aim to reply promptly, but we cannot guarantee a response time."),
        p("Enquiries are handled in line with our Privacy Policy."),
      ],
    },
    {
      id: "project-scope-deliverables",
      title: "Project Scope and Deliverables",
      blocks: [
        p("Each project’s scope, features, deliverables, technologies and acceptance criteria are set out in the applicable proposal or agreement. Work outside the agreed scope is treated as a change request and may affect the fees and timeline."),
        p("Our descriptions of past work on this website are examples of our capabilities. They do not promise that a particular result, feature or outcome will be achieved for you."),
      ],
    },
    {
      id: "pricing-quotations-payments",
      title: "Pricing, Quotations and Payments",
      blocks: [
        p("Estimates given in conversation or through the enquiry form are indicative only. Binding prices are those stated in a written quotation or agreement, which will also state its validity period, currency, payment schedule and any applicable taxes."),
        p("Unless the agreement says otherwise:"),
        ul(
          "fees are payable in line with the agreed schedule, which may include an advance payment and milestone payments",
          "applicable taxes, third-party fees (for example domains, hosting, licences and payment-gateway charges) and bank or transfer charges are the client’s responsibility",
          "we may pause work, or withhold final deliverables, while an undue payment is outstanding",
        ),
      ],
    },
    {
      id: "timelines-delays",
      title: "Project Timelines and Delays",
      blocks: [
        p("Any timeline is a good-faith estimate based on the information available when it was made. Timelines depend on timely feedback, approvals, content and access from the client."),
        p("We are not responsible for delays caused by late client input, changes to the requirements, third-party services, or events beyond our reasonable control. We will communicate any expected delay and agree a revised plan where needed."),
      ],
    },
    {
      id: "revisions-modifications",
      title: "Revisions and Modifications",
      blocks: [
        p("The number and scope of revision rounds included in a project is stated in the proposal or agreement. Revisions are limited to refining the agreed deliverables. Requests that change the agreed scope, add new features or alter approved designs are handled as change requests and may be charged separately."),
        p("We do not offer unlimited revisions unless this is expressly agreed in writing."),
      ],
    },
    {
      id: "intellectual-property",
      title: "Intellectual Property Rights",
      blocks: [
        p("The content of this website, including text, graphics, logos, layout and code, belongs to us or our licensors and is protected by applicable intellectual property laws. You may not copy, modify or distribute it without our written permission, except for personal, non-commercial viewing."),
        p("For client projects, ownership of the custom deliverables created specifically for the client will be set out in the agreement. Unless it says otherwise, ownership of those custom deliverables passes to the client once all fees due for them have been paid in full."),
        p("We keep ownership of our pre-existing tools, code libraries, templates, know-how and general methods, and of any open-source or third-party components, which remain subject to their own licences. Where needed, we grant the client a licence to use them as part of the delivered work."),
        p("Unless a client tells us otherwise in writing, we may describe a project in general terms in our portfolio, without disclosing confidential information."),
      ],
    },
    {
      id: "client-content",
      title: "Client Content and Materials",
      blocks: [
        p("Clients are responsible for the text, images, logos, data and other materials they give us (“Client Materials”). Clients confirm that they own, or have the right to use, the Client Materials and that using them in the project will not infringe anyone’s rights or break the law."),
        p("Clients grant us the right to use the Client Materials only as needed to deliver the services. We are not responsible for claims arising from Client Materials."),
      ],
    },
    {
      id: "third-party-services",
      title: "Third-Party Services and Integrations",
      blocks: [
        p("Our work may involve third-party services such as hosting platforms, domain registrars, payment gateways, email services, APIs and open-source software. These are provided by other companies under their own terms and privacy policies, and we do not control them."),
        p("We are not responsible for the availability, pricing, changes or failures of third-party services. Accounts and fees for those services are usually the client’s responsibility unless agreed otherwise."),
        p("This website also links to external websites, including websites of projects we have worked on. We are not responsible for their content or practices."),
      ],
    },
    {
      id: "availability-maintenance",
      title: "Website Availability and Maintenance",
      blocks: [
        p("We try to keep this website available and working, but we do not guarantee that it will always be uninterrupted, error-free or secure. We may suspend or change the website for maintenance, updates or other reasons without notice."),
        p("Ongoing maintenance and support for a client’s own application or website is provided only if included in a written agreement, which will state what is covered."),
      ],
    },
    {
      id: "warranties-disclaimers",
      title: "Warranties and Disclaimers",
      blocks: [
        p("We provide our services with reasonable skill and care. This website and its content are provided “as is” and “as available”. To the extent permitted by law, we do not make other warranties, express or implied, including about fitness for a particular purpose or uninterrupted operation."),
        p("We do not guarantee any particular business result, such as sales, traffic, search ranking, investment return or user growth. Software can contain defects; we will work with clients to correct defects in agreed deliverables as set out in the applicable agreement."),
        p("Nothing in these Terms limits any rights you have under mandatory laws that cannot be excluded."),
      ],
    },
    {
      id: "limitation-of-liability",
      title: "Limitation of Liability",
      blocks: [
        p("To the maximum extent permitted by law, we are not liable for indirect, incidental, special or consequential loss, or for loss of profits, revenue, data, goodwill or business opportunity, arising from your use of this website or our services."),
        p("Our total liability for a claim relating to a specific service is limited to the fees paid to us for that service. Specific agreements may set different limits."),
        p("Nothing in these Terms excludes or limits liability that cannot be excluded or limited by law, including liability for fraud or for death or personal injury caused by negligence."),
      ],
    },
    {
      id: "confidentiality",
      title: "Confidentiality",
      blocks: [
        p("We treat non-public business, technical and personal information that clients share with us for a project as confidential. We use it only to deliver the services and share it only with people and providers who need it for that purpose and are bound to keep it confidential."),
        p("This does not apply to information that is public, was already known to us, is independently developed, or must be disclosed by law or a legal authority. A separate non-disclosure agreement can be signed on request."),
      ],
    },
    {
      id: "data-protection-privacy",
      title: "Data Protection and Privacy",
      blocks: [
        p("Our Privacy Policy explains how we collect, use and protect personal information submitted through this website. It forms part of these Terms."),
        p("Where a client’s project involves personal data of the client’s own customers or users, the client is responsible for lawful use of that data, and the parties will agree any data-processing terms required by applicable law."),
      ],
    },
    {
      id: "suspension-termination",
      title: "Suspension and Termination",
      blocks: [
        p("We may restrict or end your access to this website if you break these Terms or misuse the website."),
        p("A client project may be suspended or ended as set out in its agreement, including for non-payment, material breach or a prolonged lack of client input. On ending, the client pays for work completed up to that date and any non-cancellable third-party costs, as the agreement provides."),
        p("Provisions that by nature should continue, including intellectual property, confidentiality, payment and liability terms, continue after termination."),
      ],
    },
    {
      id: "changes-to-terms",
      title: "Changes to Terms",
      blocks: [
        p("We may update these Terms from time to time. The “Last updated” date at the top shows when they last changed. Changes apply from the date they are posted. Changes do not alter the terms of a signed client agreement unless both parties agree."),
        p("Please review these Terms regularly. Continued use of the website after changes means you accept the updated Terms."),
      ],
    },
    {
      id: "governing-law",
      title: "Governing Law and Jurisdiction",
      blocks: [
        p(`These Terms are governed by the laws of India. Subject to any mandatory rights you may have where you live, any dispute arising out of these Terms or this website will be subject to the exclusive jurisdiction of ${courts}.`),
        p("We encourage you to contact us first so that we can try to resolve any concern informally. A client agreement may contain its own dispute-resolution provisions, which will apply to that project."),
      ],
    },
    {
      id: "contact-information",
      title: "Contact Information",
      blocks: [
        p(`If you have any questions about these Terms, please contact ${name} at ${email}.`),
      ],
    },
  ],
};

/* ------------------------------------------------------------------ */
/*  PRIVACY POLICY                                                      */
/* ------------------------------------------------------------------ */
const grievanceLine = legalConfig.grievanceContactName
  ? ` Our contact for privacy requests and grievances is ${legalConfig.grievanceContactName}, reachable at ${email}.`
  : ` Our contact for privacy requests and grievances is reachable at ${email}.`;

export const privacyDocument: LegalDocument = {
  slug: "privacy-policy",
  path: "/privacy-policy",
  title: "Privacy Policy",
  eyebrow: "LEGAL",
  description: `How ${name} collects, uses and protects the personal information you share through this website.`,
  seo: {
    title: "Privacy Policy",
    description: `Learn how ${name} collects, uses, stores and protects personal information submitted through our website and enquiry form, and how to exercise your privacy rights.`,
  },
  intro: `Your privacy matters to us. This Privacy Policy explains what personal information ${name} collects through this website, why we collect it, how we handle it and what choices you have.`,
  sections: [
    {
      id: "introduction",
      title: "Introduction",
      blocks: [
        p(`This Privacy Policy applies to the website at ${site}, operated by ${name} (“we”, “us”, “our”). It explains our practices for visitors and for people who contact us about our software development services.`),
        p("By using this website or submitting an enquiry, you acknowledge this Policy. If you do not agree with it, please do not submit personal information through the website."),
      ],
    },
    {
      id: "information-we-collect",
      title: "Information We Collect",
      blocks: [
        p("We collect only the information needed to run this website and respond to enquiries. In summary:"),
        ul(
          "information you choose to give us, mainly through the enquiry form, by email or through WhatsApp",
          "basic technical information that is automatically processed when the website is visited",
        ),
        p("We do not ask for sensitive information such as payment card details, government identity numbers or health data through this website, and we ask you not to send them."),
      ],
    },
    {
      id: "information-you-provide",
      title: "Personal Information Provided by Users",
      blocks: [
        p("When you contact us, you may provide your name, email address, company name, phone or WhatsApp details (if you message us there) and the content of your message, including any files or information you choose to share about your project."),
        p("Please share only information that you are entitled to share and that is necessary for your enquiry."),
      ],
    },
    {
      id: "enquiry-form",
      title: "Contact and Enquiry Form Information",
      blocks: [
        p("The enquiry form on this website collects:"),
        ul(
          "your full name (required)",
          "your email address (required)",
          "your company name (optional)",
          "the service you need, your estimated budget and your expected timeline (required)",
          "a description of your project (optional)",
        ),
        p(`When you submit the form, the details are sent by email to our business inbox (${email}) so that we can review your enquiry and reply. We also send an automatic confirmation email to the address you entered, which repeats the details you submitted. The website does not keep a separate database of enquiries; they are held in our email account and, if you become a client, in our project records.`),
        p("The form includes a hidden anti-spam field. It is used only to detect automated submissions and does not collect personal information."),
      ],
    },
    {
      id: "automatically-collected",
      title: "Automatically Collected Information",
      blocks: [
        p("This website is hosted on Vercel. Like most hosting platforms, the hosting provider may automatically process technical request data, such as your IP address, browser and device type, the pages requested and the date and time of the request. This is used to deliver the website, keep it secure and diagnose problems."),
        p("We do not use this information to identify you personally, and we do not use advertising or profiling tools. We use Google Analytics to understand how the website is used (see “Cookies and Similar Technologies”)."),
      ],
    },
    {
      id: "cookies",
      title: "Cookies and Similar Technologies",
      blocks: [
        p("This website uses Google Analytics, a web analytics service from Google, which sets cookies and collects information such as pages viewed, approximate location, browser and device type, and how you arrive at the site. We use it only to understand and improve the website. It is not used for advertising by us. You can block or delete cookies in your browser settings, or use Google’s opt-out browser add-on (tools.google.com/dlpage/gaoptout). Fonts and images are served as part of the website itself."),
        p("Your browser, or the hosting platform, may use strictly necessary technical mechanisms to load pages and keep the website secure. You can control or delete cookies in your browser settings."),
        p("If we add other tracking technologies in future, we will update this Policy and, where the law requires, ask for your consent first."),
      ],
    },
    {
      id: "how-we-use",
      title: "How We Use Personal Information",
      blocks: [
        p("We use the personal information you provide to:"),
        ul(
          "respond to your enquiry and prepare proposals or quotations",
          "provide the services you request and communicate with you about them",
          "send the confirmation email for your enquiry",
          "protect the website against spam, misuse and security threats",
          "meet our legal, accounting and regulatory obligations and handle disputes",
        ),
        p("We do not sell your personal information. We will only send you marketing messages if you have asked for them or the law otherwise allows."),
        p("Where laws such as the GDPR or UK GDPR apply, our legal bases are generally taking steps at your request before a contract, performing a contract, our legitimate interests in running and securing our business, compliance with legal obligations, and your consent where we ask for it. Under India’s Digital Personal Data Protection Act, 2023, we process personal data on the basis of your consent or for other lawful uses the Act permits."),
      ],
    },
    {
      id: "storage-security",
      title: "How We Store and Protect Information",
      blocks: [
        p("Information submitted through the website is transmitted over an encrypted (HTTPS) connection and delivered to our email account. We limit access to this information to people who need it for the purposes above, and we use reasonable technical and organisational measures to protect it."),
        p("No method of transmission or storage over the internet is completely secure, so we cannot guarantee absolute security. If we become aware of a breach that affects your personal data, we will take appropriate steps and notify those affected and the authorities where the law requires."),
      ],
    },
    {
      id: "sharing",
      title: "Sharing Information with Third Parties",
      blocks: [
        p("We share personal information only when needed, in these situations:"),
        ul(
          "with service providers that help us operate the website and handle enquiries, such as our email provider and hosting platform, who may process it on our behalf",
          "with professional advisers (for example accountants or lawyers) when needed",
          "when required by law, court order or a lawful request from a public authority, or to protect our rights, users or the public",
          "in connection with a sale, merger or restructuring of our business, subject to this Policy continuing to protect your information",
        ),
        p("We do not sell personal information or share it with third parties for their own marketing."),
      ],
    },
    {
      id: "third-party-services",
      title: "Third-Party Services and Integrations",
      blocks: [
        p("This website relies on, or links to, the following third parties, each with its own privacy practices:"),
        ul(
          "Vercel, which hosts the website",
          "Google Analytics (Google), which provides website usage statistics",
          "our email service provider, through which enquiry and confirmation emails are sent and received (currently Google’s Gmail service)",
          "WhatsApp, if you choose to message us through the WhatsApp link on this website; your messages are then handled under WhatsApp’s terms and privacy policy, and we will see the number and messages you send",
        ),
        p("We encourage you to read their privacy policies. We are not responsible for their practices."),
      ],
    },
    {
      id: "data-retention",
      title: "Data Retention",
      blocks: [
        p("We keep personal information only for as long as we need it for the purposes in this Policy, including to respond to you, deliver and support services, meet legal, tax and accounting requirements and resolve disputes."),
        p("If an enquiry does not lead to a project, we keep it for a reasonable period in case you follow up, and then delete it. If you ask us to delete your information earlier, see “Data Deletion and Correction Requests” below. After the retention period, we delete or anonymise the information unless the law requires us to keep it."),
      ],
    },
    {
      id: "international-transfers",
      title: "International Data Transfers",
      blocks: [
        p("We serve clients in India and in other countries. Our hosting and email providers may process or store information on servers outside your country, including outside India. Where information is transferred internationally, we rely on reputable providers and take reasonable steps so that it continues to be protected, in line with applicable law."),
        p("By submitting your information you understand that it may be transferred to and processed in countries whose data-protection laws may differ from those where you live."),
      ],
    },
    {
      id: "your-rights",
      title: "User Privacy Rights",
      blocks: [
        p("Depending on where you live, and subject to applicable law, you may have the right to:"),
        ul(
          "ask what personal information we hold about you and how it is used, and get a summary or copy of it",
          "ask us to correct or complete inaccurate information",
          "ask us to erase your personal information",
          "withdraw consent you have given, without affecting earlier lawful processing",
          "object to or ask us to restrict certain processing, and ask for a portable copy of your data (where applicable, for example under the GDPR and UK GDPR)",
          "nominate another person to exercise your rights in the event of your death or incapacity (under the Digital Personal Data Protection Act, 2023)",
          "ask which categories of information we collect and ask us not to sell it (California residents; we do not sell personal information)",
          "complain to a data-protection authority, such as the Data Protection Board of India, the UK Information Commissioner’s Office or an EU supervisory authority",
        ),
        p("India’s Digital Personal Data Protection Act, 2023 and its rules are being brought into force in phases. We aim to handle personal data in line with them as their provisions apply to us. We also consider other laws that may apply to visitors in the United States, United Kingdom, Canada, Australia and other regions, such as the GDPR, UK GDPR, CCPA/CPRA, PIPEDA and the Australian Privacy Act, to the extent they apply."),
      ],
    },
    {
      id: "deletion-correction",
      title: "Data Deletion and Correction Requests",
      blocks: [
        p(`To access, correct or delete your information, or to withdraw consent, email ${email} with the subject “Privacy Request”. Please tell us what you would like us to do and the email address you used, so that we can find your information.`),
        p("We may need to verify your identity before acting, to protect your information. We will respond within a reasonable time and within any period required by applicable law. We may keep information that we are legally required to keep, or need to establish or defend legal claims, and will tell you if we cannot fully act on a request."),
        p(`If you have a concern or complaint about how we handle your personal information, please write to us first so we can try to resolve it.${grievanceLine}`),
      ],
    },
    {
      id: "childrens-privacy",
      title: "Children’s Privacy",
      blocks: [
        p("This website and our services are intended for businesses and adults. We do not knowingly collect personal information from anyone under 18. If you believe a child has given us personal information, please contact us and we will delete it."),
      ],
    },
    {
      id: "external-links",
      title: "External Website Links",
      blocks: [
        p("This website links to external websites, including websites of projects we have worked on and our WhatsApp contact link. We do not control these websites and are not responsible for their content or privacy practices. Please read the privacy policy of any site you visit."),
      ],
    },
    {
      id: "policy-updates",
      title: "Updates to This Privacy Policy",
      blocks: [
        p("We may update this Policy from time to time, for example when we add new features or tools, or when the law changes. The “Last updated” date at the top shows the latest version. We encourage you to review it regularly. Where a change materially affects how we use personal information you have already given us, we will take reasonable steps to tell you."),
      ],
    },
    {
      id: "contact-information",
      title: "Contact Information",
      blocks: [
        p(`If you have questions about this Privacy Policy or about how we handle personal information, please contact ${name} at ${email}.`),
      ],
    },
  ],
};
