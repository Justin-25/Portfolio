// Everything the page says lives here, so changing text or links never means editing components.

export const profile = {
  name: "Justin John Albert Mandia",
  shortName: "Justin Mandia",
  initials: "JM",
  role: "Full-Stack Developer",
  status: "Available for work",
  intro:
    "I build complete web applications: the database and API, a responsive React interface, and the tests that prove it all works.",
  location: "Malvar, Philippines",
  availability: "Open to remote work",
  email: "justinmandia25@gmail.com",
  github: "https://github.com/Justin-25",
  githubHandle: "Justin-25",
  linkedin: "https://www.linkedin.com/in/justin-mandia-9a006b450/",
  // A public copy of my resume without my phone number (see README "Changing the content")
  cv: "/Justin-Mandia-Resume.pdf",
};

export const navLinks = [
  { href: "#projects", label: "Projects" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export const sections = {
  projects: {
    eyebrow: "01 — Projects",
    title: "Things I’ve built",
    description: "Full-stack apps, designed in Figma first and tested end to end.",
  },
  about: {
    eyebrow: "02 — About",
    title: "About me",
  },
  contact: {
    eyebrow: "03 — Contact",
    title: "Want to collaborate?",
    titleMuted: "Contact me.",
    description:
      "Have a role, a project or a question? Send me a message and it goes straight to my inbox.",
  },
};

export const contactForm = {
  title: "Send a message",
  subtitle: "I’ll reply to the email address you enter.",
  privacy: "Your details are only used to reply to you.",
  placeholders: {
    name: "Your name",
    email: "you@company.com",
    message: "Tell me about the role or project…",
  },
  errors: {
    name: "Please enter your name.",
    emailMissing: "Please enter your email address.",
    email: "Enter a valid email address.",
    messageMissing: "Please write a message.",
    message: "Please write at least 10 characters.",
  },
  sent: {
    title: "Message sent",
    body: "Thanks for reaching out! Your message is in my inbox and I’ll reply to the email address you entered.",
  },
  failed: {
    title: "Message not sent",
    body: "Something went wrong, so your message wasn’t sent. Please try again, or email me at",
  },
};

// Newest first. Each project is shown as a large card with a screenshot of its live site.
export const projects = [
  {
    name: "Vendora",
    label: "Latest project",
    description:
      "A multi-vendor marketplace for the Philippines, with separate sides for shoppers, sellers and admins.",
    highlights: [
      "Checkout from several stores at once with GCash, Maya, card or cash on delivery (PayMongo test mode)",
      "Seller Center, plus separate admin roles for approvals, payouts, refunds and moderation",
      "Security planned first: two-step sign-in, httpOnly cookies, rate limits and an audit log",
      "Over 1,600 automated tests; a change goes live only after its tests pass",
    ],
    tech: ["React", "TypeScript", "Express", "PostgreSQL", "Prisma", "Redis", "Tailwind CSS", "Playwright"],
    image: "vendora-home",
    imageAlt: "Vendora home page: “Great finds from sellers you trust.”",
    liveUrl: "https://vendora-ph-chi.vercel.app",
    codeUrl: "https://github.com/Justin-25/E-commerce-FullStack-project",
  },
  {
    name: "Tooth Fairy Dentistry",
    label: "Previous project",
    description:
      "A dental clinic booking app with separate portals for patients, doctors and admins.",
    highlights: [
      "REST API with JWT authentication and role-based access",
      "Booking that only offers real open times and blocks double bookings",
      "Designed in Figma first, responsive from phone to desktop",
      "70 Playwright end-to-end tests, deployed on Vercel and Render",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "TanStack Query", "Tailwind CSS", "Playwright"],
    image: "tooth-fairy-home",
    imageAlt: "Tooth Fairy Dentistry home page: “Gentle dental care for the whole family”",
    liveUrl: "https://dental-clinic-three-kappa.vercel.app",
    codeUrl: "https://github.com/Justin-25/DentalClinic-FullStack-project",
  },
];

// Each paragraph's `highlight` phrase is shown in white.
export const bio = [
  {
    text: "I’m a full-stack developer and a 2025 Computer Science graduate from Malvar, Philippines. I build complete web applications: the database and API, a responsive React interface, and the tests that prove it all works.",
    highlight: "full-stack developer",
  },
  {
    text: "My latest project, Vendora, is a multi-vendor marketplace for the Philippines with separate sides for shoppers, sellers and admins, built with React, TypeScript, Express and PostgreSQL and checked by over 1,600 automated tests.",
    highlight: "Vendora",
  },
  {
    text: "I care about readable code, secure defaults and interfaces that are easy to use. I use AI tools like Claude to build faster, and I review and test everything before it ships. I’m open to full-stack and frontend roles, on-site or remote.",
    highlight: "open to full-stack and frontend roles",
  },
];

export const motto = "Keep learning. Keep growing. Master the basics. Build beyond them.";

export const skills = [
  {
    group: "Frontend",
    items: ["React", "TypeScript", "React Router", "TanStack Query", "React Hook Form", "Tailwind CSS", "Vite", "JavaScript", "HTML", "CSS"],
  },
  { group: "Backend", items: ["Node.js", "Express", "Prisma", "REST APIs", "OpenAPI", "JWT auth"] },
  { group: "Databases", items: ["PostgreSQL", "MongoDB", "Mongoose", "Redis", "MySQL"] },
  {
    group: "Testing & tools",
    items: ["Playwright", "Vitest", "Postman", "Git", "GitHub", "GitHub Actions", "Vercel", "Render", "ESLint", "Figma"],
  },
  { group: "AI tools", items: ["Claude", "Claude Code", "Claude API"] },
];

// Footer: my GitHub contributions for the last 12 months (loaded live, see lib/contributions.js)
export const githubActivity = {
  eyebrow: "GitHub activity",
  loading: "Loading contributions…",
  unavailable: "GitHub activity couldn’t load right now.",
  source: "Live from GitHub · updates daily",
};

// Newest first. A single date uses `date` (shown) + `dateTime` (for machines); a span of years
// uses `start` and `end`. "View certificate" opens `certificate` (an image in
// src/assets/certificates) in a pop-up, with a button to `certificateUrl`, Udemy's own page.
export const education = [
  {
    kind: "course",
    date: "Aug 2026",
    dateTime: "2026-08",
    title: "Node.js, Express, MongoDB & More: The Complete Bootcamp",
    meta: "Udemy · Jonas Schmedtmann · 42 hours",
    certificate: "nodejs-bootcamp",
    certificateUrl: "https://www.udemy.com/certificate/UC-43349306-f7b0-4b64-afaa-e37d82cb9f51/",
  },
  {
    kind: "course",
    date: "Jul 2026",
    dateTime: "2026-07",
    title: "The Complete Full-Stack Web Development Bootcamp",
    meta: "Udemy · Dr. Angela Yu · 62 hours",
    certificate: "fullstack-bootcamp",
    certificateUrl: "https://www.udemy.com/certificate/UC-abd3149f-d71f-4b37-8133-9954b1c39509/",
  },
  {
    kind: "degree",
    start: "2022",
    end: "2025",
    title: "Bachelor of Science in Computer Science",
    meta: "Tanauan Institute",
  },
];
