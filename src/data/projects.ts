export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "list"; items: string[] };

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  /** ISO date, used for ordering (newest first). */
  date: string;
  year: string;
  impact: string;
  client: string;
  services: string[];
  role: string;
  overview: string;
  challenge: string;
  whatIDid: string;
  content: ContentBlock[];
  images: {
    cover: string;
    banner1: string;
    challenge: string;
    banner2: string;
    content: string;
  };
};

const img = (id: string) => `https://framerusercontent.com/images/${id}`;

const h = (text: string): ContentBlock => ({ type: "heading", text });
const p = (text: string): ContentBlock => ({ type: "paragraph", text });
const ul = (...items: string[]): ContentBlock => ({ type: "list", items });

const allProjects: Project[] = [
  {
    slug: "educational-ai",
    title: "Educational AI",
    subtitle:
      "An AI-assisted learning platform that brings students, teachers, and parents into one connected experience.",
    date: "2025-11-01",
    year: "2025",
    impact: "EdTech · AI",
    client: "Freelance client",
    services: ["UX Research", "UI Design", "AI Prototyping"],
    role: "Product Designer · Freelance",
    overview:
      "Educational AI is a learning platform with three connected experiences: a student app with an AI study assistant, a teacher flow for managing classes and content, and a parent flow for following progress. I designed the end-to-end experience for all three roles, in both light and dark mode.",
    challenge:
      "Three audiences with very different goals had to share one product. Students need focus and motivation, teachers need control and speed, and parents need calm, clear visibility. Adding an AI assistant raised a second question: how to make it genuinely useful for studying without turning it into a shortcut.",
    whatIDid:
      "I mapped each role’s core jobs first, then built shared foundations — navigation, components, and a light/dark theme — that every flow reuses. The AI chatbot sits inside the study experience, so help is always close to the lesson it relates to.",
    content: [
      h("Scope of work"),
      ul(
        "Splash, onboarding, and guest browsing",
        "Authentication",
        "Student home, lessons, and resources",
        "AI study assistant (chatbot)",
        "Teacher and parent flows",
        "Profile and settings",
        "Full light and dark themes",
      ),
      p(
        "Guest screens let new students explore the product before creating an account, and onboarding explains the value of the platform before asking for any details.",
      ),
      h("What I took away"),
      p(
        "Designing for three roles at once pushed me to think in systems rather than screens. Building the dark theme in parallel from day one, instead of as an afterthought, kept the component library consistent and saved rework later.",
      ),
    ],
    images: {
      cover: img("nION7Cw4RZWaiQjMqwcvEQtFfs.png"),
      banner1: img("M79nPhLsGjrMWTbXpBP0d0E9Yw4.png"),
      challenge: img("2nyy06JBkfmXgeDT543joocsQ.png"),
      banner2: img("NpMi4FHtaVa6sqabne8nZYyov4.png"),
      content: img("hW0HloGdEUHU9HXzpV7mkv8eww.png"),
    },
  },
  {
    slug: "paymax-mobile",
    title: "PayMax Mobile",
    subtitle:
      "A mobile companion for hospital managers to follow occupancy, treasury, and alerts on the go.",
    date: "2025-09-01",
    year: "2025",
    impact: "Healthcare",
    client: "Ma3n Soft",
    services: ["Product Strategy", "UI Design", "Design Systems"],
    role: "Product Designer · Ma3n Soft",
    overview:
      "PayMax Mobile extends the Paymax Hospital Management System to the people running the hospital. Managers get an overview of occupancy, treasury, and notifications from their phone, so they can make informed decisions without sitting at a desk.",
    challenge:
      "The desktop system holds a huge amount of operational data. The challenge was deciding what a manager actually needs at a glance on a small screen, and presenting financial and occupancy figures clearly enough to act on.",
    whatIDid:
      "I prioritised a small set of high-value views — the home overview, hospital occupancy, and treasury — and designed them as scannable cards and charts. The app is built on the unified PayMax design system, includes language switching, and ships with full light and dark themes.",
    content: [
      h("Scope of work"),
      ul(
        "Splash and login",
        "Manager home overview",
        "Hospital occupancy",
        "Treasury and financial summaries",
        "Notifications and alerts",
        "Profile, appearance, and language settings",
        "Light and dark mode",
      ),
      p(
        "The home screen works as a summary layer: each card leads to the detail behind it, so managers can go from a headline number to its breakdown in a tap.",
      ),
      h("Outcome"),
      p(
        "Decision-makers get a pocket-sized view of the same data the operations team uses on desktop, built from the same components so both products stay consistent as they evolve.",
      ),
    ],
    images: {
      cover: img("hLOcrlcVjqqBjWM5VVFgDEumto.png"),
      banner1: img("GGzUBq7OEYSDa3KxUmRq7QYSOUo.png"),
      challenge: img("7bxVYCTcLH5DX8Be3HGZP2NbZQ.png"),
      banner2: img("buXL3uz1ldqSN7mXKNAIk9SrsQ.png"),
      content: img("RBl22fLcygkWwNQLLA3CW5x0yK0.png"),
    },
  },
  {
    slug: "paymax-hms",
    title: "PayMax HMS",
    subtitle: "A revamp of a full hospital management system — from patient records to supply chain.",
    date: "2025-06-01",
    year: "2025",
    impact: "Healthcare SaaS",
    client: "Ma3n Soft",
    services: ["UX Research", "UI Design", "Design Systems", "Dashboards"],
    role: "Product Designer · Ma3n Soft",
    overview:
      "Paymax is Ma3n Soft’s core hospital management system. I redesigned key modules — the management dashboard, residence rooms, patient records, in-patient services, supply chain, and cafeteria ordering — while developing and maintaining a unified design system shared across the company’s products.",
    challenge:
      "Hospital staff work under pressure with dense, critical information. The product had grown module by module, so patterns were inconsistent and everyday tasks like requesting medication or checking room availability took more steps than they should.",
    whatIDid:
      "I audited the existing modules, consolidated repeated patterns into one design system, and redesigned workflows around the tasks staff repeat every day. Favourites, clear status indicators, and step-by-step ordering flows reduce friction in the busiest parts of the system.",
    content: [
      h("Modules redesigned"),
      ul(
        "Management dashboard",
        "Residence rooms and room cards",
        "Patient record",
        "In-patient services: X-ray, lab tests, dispensing",
        "Medication requests and returns",
        "Supply chain (before and after)",
        "Cafeteria ordering and payment",
      ),
      p(
        "For the supply chain module I placed the redesign next to the original screen, which made it easy to walk stakeholders through what changed and why.",
      ),
      h("Design system"),
      p(
        "Components built for Paymax are shared with the HR product and the PayMax mobile app, giving the company one visual language and making handoff to developers faster and more predictable.",
      ),
    ],
    images: {
      cover: img("VVsQuMtYjRT2v4MtuVBTKjFw7lY.png"),
      banner1: img("brcvoWQT1ebohijV9DWCwitalE.png"),
      challenge: img("h4TpOBG743rF7HW3eqe0cl7dI.png"),
      banner2: img("wnrsP8fj5alF1fe8aFYiy6v5U.png"),
      content: img("8VJTL586tltOtF5mkImyDIShEk.png"),
    },
  },
  {
    slug: "hr-suite",
    title: "HR Suite",
    subtitle: "An HR platform with configurable approval cycles, user management, and leave handling.",
    date: "2025-03-01",
    year: "2025",
    impact: "HR Tech",
    client: "Ma3n Soft",
    services: ["UX Research", "UI Design", "Design Systems"],
    role: "Product Designer · Ma3n Soft",
    overview:
      "A web-based HR solution covering dashboards, approval workflows, employee and non-employee users, authorities, and leave management. I revamped the product and aligned it with the same design system used across Ma3n Soft’s platforms.",
    challenge:
      "Approval workflows differ for every organisation and every request type. Admins needed to configure default and custom approval cycles without the settings screens becoming overwhelming.",
    whatIDid:
      "I broke approval setup into clear steps — choose a request type, pick a default or custom cycle, assign approvers — and designed an approvals portal where managers review leave and permission requests in focused detail views. A refreshed dashboard and a dark mode complete the revamp.",
    content: [
      h("Scope of work"),
      ul(
        "HR dashboard and notifications",
        "Approval cycle settings",
        "Default and custom approval transactions",
        "Approval requests portal",
        "Leave and permission request details",
        "Employee and non-employee users and authorities",
        "Leave assignment",
        "Dark mode",
      ),
      p("Request details open in focused pop-ups, so approvers can act without losing their place in the list."),
      h("Outcome"),
      p(
        "Sharing one design system with Paymax made the HR product feel like part of the same family and let new screens be assembled quickly from existing components.",
      ),
    ],
    images: {
      cover: img("njrARbQhSU98ZkzQ4ppyKtcPBWw.png"),
      banner1: img("LDXxInz7w7AXZm0WPDqWD3TM.png"),
      challenge: img("R9cI7fFBMalIw7EYmIAg3peAkQU.png"),
      banner2: img("XsM6N57s7RuGdb5GrgHa9y5S3Y.png"),
      content: img("vAyDgvvVAHNKwI6CBPydGflP2gE.png"),
    },
  },
  {
    slug: "fundicum",
    title: "Fundicum",
    subtitle:
      "A booking platform for discovering hotels and listing properties, designed for a client in Saudi Arabia.",
    date: "2024-09-01",
    year: "2024",
    impact: "Hospitality",
    client: "PUIUX · KSA client",
    services: ["UX Research", "UI Design"],
    role: "UI/UX Designer · PUIUX",
    overview:
      "Fundicum lets guests browse and book hotels, and lets owners list their own properties room by room. I designed the main booking flow, authentication, the multi-step add-property flow, and the user profile with reservations, favourites, and wallet.",
    challenge:
      "The platform serves two audiences: guests booking a stay and owners publishing a property. Adding a property involves a lot of information, so the risk was a long, intimidating form that owners abandon halfway.",
    whatIDid:
      "I split property creation into a guided, multi-step flow — property information, overview, then rooms one at a time — with a clear confirmation at the end. On the guest side, filters, hotel pages, and a short payment flow keep the path from search to reservation direct.",
    content: [
      h("Scope of work"),
      ul(
        "Home page and hotel discovery",
        "Hotel filters and hotel page",
        "Sign up and log in",
        "Payment and reservation confirmation",
        "Multi-step add-property flow",
        "Profile: reservations, favourites, wallet",
      ),
      p(
        "Signed-in states reuse the same pages as guest browsing, so the product feels consistent whether or not someone has an account.",
      ),
      h("Outcome"),
      p(
        "One consistent web experience that covers both sides of the marketplace, designed and maintained for a client in Saudi Arabia.",
      ),
    ],
    images: {
      cover: img("UuHvijAIqZjL1eeNvJBrsUwQvY.png"),
      banner1: img("nPD3BkW53rGKc6ptsiXZCg2ZZI.png"),
      challenge: img("s72OaYGR5zdenLolufYNjauh7I.png"),
      banner2: img("kV3jiHyZbs034Hv5i4Xws85CePQ.png"),
      content: img("Dsqs05N7GSB2Zir77RaslyPr4.png"),
    },
  },
  {
    slug: "patients-friends-association",
    title: "Patients Friends Association",
    subtitle: "A charity platform for donations, products, and requesting medical assistance.",
    date: "2024-07-01",
    year: "2024",
    impact: "Non-profit · Healthcare",
    client: "PUIUX · KSA client",
    services: ["UX Research", "UI Design"],
    role: "UI/UX Designer · PUIUX",
    overview:
      "The Patients Friends Association supports patients in Saudi Arabia. I designed its web platform: a home page that tells the association’s story, donation flows, a products page, user accounts, and a step-by-step flow for patients to request assistance.",
    challenge:
      "People asking for help are often stressed, and donors need to trust where their money goes. The design had to feel warm and transparent while keeping sensitive request forms simple.",
    whatIDid:
      "I designed a four-step assistance request that asks for information gradually, plus a request history so applicants can follow their status. Donation pages highlight specific causes, and account flows cover password changes and resets with clear success states.",
    content: [
      h("Scope of work"),
      ul(
        "Home and about pages",
        "General and cause-specific donations",
        "Products page",
        "Four-step assistance request",
        "Requests history and empty state",
        "Account details",
        "Password change and reset flows",
      ),
      p(
        "Empty states and success messages got the same attention as the main screens, because they are often what a first-time visitor sees.",
      ),
      h("Outcome"),
      p(
        "A complete platform that makes giving straightforward for donors and asking for help less intimidating for patients.",
      ),
    ],
    images: {
      cover: img("vQ1SkKZBTXT4ywypeRbGXoTwDU.png"),
      banner1: img("2WpU4IZ2YcOF8utlxHgcxFsjE0.png"),
      challenge: img("FqN5s3hY54IDQ18TYijvi3TpRk.png"),
      banner2: img("QjVkJg10FvwC1PnhEMf53o7Ic.png"),
      content: img("VGydhkEXJ4BcyATp4wRZgbJsQI.png"),
    },
  },
  {
    slug: "anbar",
    title: "Anbar",
    subtitle: "An Arabic-first website for a real estate developer in Saudi Arabia.",
    date: "2024-06-01",
    year: "2024",
    impact: "Real Estate",
    client: "PUIUX · KSA client",
    services: ["Product Strategy", "UI Design"],
    role: "UI/UX Designer · PUIUX",
    overview:
      "Anbar is a real estate developer in Saudi Arabia. I designed its Arabic-first website — home, about us, and services — presenting the company’s vision, values, services, and a filterable portfolio of projects.",
    challenge:
      "Property buyers look for trust signals and project status quickly. The site needed to communicate a premium brand in right-to-left Arabic while still offering an English version.",
    whatIDid:
      "I designed a right-to-left layout with a bold hero, clear vision and values sections, and project cards filterable by status — sold, under construction, and on sale. A short contact form and direct WhatsApp links make it easy for buyers to reach the sales team.",
    content: [
      h("Scope of work"),
      ul(
        "RTL home page",
        "About us page",
        "Services page",
        "Vision and values",
        "Projects grid with status filters",
        "Contact section and footer",
      ),
      p(
        "Designing Arabic-first, rather than mirroring an English layout, meant typography, alignment, and reading order were planned for RTL from the start.",
      ),
      h("Outcome"),
      p("A clean, trustworthy web presence that reflects Anbar’s brand and makes its projects easy to explore."),
    ],
    images: {
      cover: img("XVu9AYzJ5ZbnLYDMkRIqX3UhCM.png"),
      banner1: img("hqeTBytPz7baIs3eszva5eMOag.png"),
      challenge: img("fdOeUcaVldEIxBfcMbSL5cQt7I.png"),
      banner2: img("zbnZZFuXODYJbDJfymlLw8rgc.png"),
      content: img("3ZcCe9aequ4d9v8TZxQNpL55mqA.png"),
    },
  },
  {
    slug: "brain-up",
    title: "Brain UP",
    subtitle: "A gamified, AI-assisted classroom app — 4th place out of 22 teams at IEEE Victoris.",
    date: "2024-02-01",
    year: "2024",
    impact: "EdTech · AI",
    client: "IEEE Victoris",
    services: ["Product Strategy", "UI Design", "AI Prototyping"],
    role: "Product Designer · IEEE ManCSC",
    overview:
      "Brain UP is a learning platform with a mobile app for students and a web dashboard for teachers. Students join classrooms, follow lessons, take quizzes, earn rewards, and ask an AI assistant for help, while teachers manage classrooms, requests, and quizzes. The project placed 4th out of 22 teams at the IEEE Victoris competition.",
    challenge:
      "Keeping students engaged outside the classroom is hard. We wanted studying to feel rewarding, while giving teachers a simple way to create content and follow their classes.",
    whatIDid:
      "I designed gamification screens that reward progress, an AI assistant students can ask about lessons, and quiz flows on mobile. On the web, I designed the teacher side: classrooms, join requests, lessons, quizzes, and a create-quiz flow.",
    content: [
      h("Scope of work"),
      ul(
        "Splash, sign in, and password reset",
        "Join classroom and student classrooms",
        "Lessons and quizzes",
        "AI assistant",
        "Gamification and rewards",
        "Teacher web: classrooms, requests, lessons, quizzes",
        "Create-quiz flow",
      ),
      p(
        "Pairing a playful student app with a calm, efficient teacher dashboard let each audience get the tone it needed from the same product.",
      ),
      h("Result"),
      p("Brain UP placed 4th out of 22 teams at the IEEE Victoris competition."),
    ],
    images: {
      cover: img("llB4b6RgyVBaueWXMbVmDrW5qZM.png"),
      banner1: img("hj9vcyKSWXjBz3Hjxgl0oClaW8.png"),
      challenge: img("ufhPImisfvVm8KXX0zMG4CEmyRE.png"),
      banner2: img("CyahFf1SrxkWbOi9v1hvakjSns.png"),
      content: img("V895ZjwUcAQJq06zPfXAJbiwM.png"),
    },
  },
  {
    slug: "ieee-mancsc-app",
    title: "IEEE ManCSC App",
    subtitle: "A chapter app that brings IEEE ManCSC’s events, tracks, projects, and blogs together.",
    date: "2023-10-01",
    year: "2023",
    impact: "Student Community",
    client: "IEEE ManCSC",
    services: ["UX Research", "UI Design"],
    role: "UI/UX Volunteer · IEEE ManCSC",
    overview:
      "As a UI/UX volunteer at IEEE ManCSC, I co-designed the chapter’s mobile app to highlight its key initiatives — events, learning tracks, roadmaps, projects, committees, sponsorships, and the chapter blog.",
    challenge:
      "A student chapter runs many activities in parallel: events, tracks, projects, and committees. The challenge was organising all of it into one app that members can browse easily.",
    whatIDid:
      "We started from a user flow and low-fidelity wireframes, then designed the home feed, events, tracks and roadmaps, projects, committees, sponsorships, and blogs — including a flow for members to submit their own posts.",
    content: [
      h("Scope of work"),
      ul(
        "User flow and information architecture",
        "Wireframes",
        "Home and menu",
        "Events and event details",
        "Tracks and roadmaps",
        "Projects and committees",
        "Blogs, blog requests, and newsletters",
        "Sponsorships",
      ),
      p("Starting with the user flow kept the team aligned on structure before anyone opened a high-fidelity file."),
      h("Outcome"),
      p("One home for the chapter’s initiatives, designed together with a cross-functional volunteer team."),
    ],
    images: {
      cover: img("jawVMadTtNFdSorLJMTlEMJBqm8.png"),
      banner1: img("doJkwIKpOrEHBgo9OORCzUoKlDU.png"),
      challenge: img("92vX2i7qTqbimgbFbnL1lTEauds.png"),
      banner2: img("lOcrSc15uLSheFJluPBW5oY2U.png"),
      content: img("677Eb7soJnYh6Nky7fit4xLHOJA.png"),
    },
  },
];

export const projects = [...allProjects].sort((a, b) => b.date.localeCompare(a.date));

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function getAdjacent(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? projects[i - 1] : undefined,
    next: i >= 0 && i < projects.length - 1 ? projects[i + 1] : undefined,
  };
}
