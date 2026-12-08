export type Service = {
  slug: string;
  title: string;
  subtitle: string;
  short: string;
  details: string[];
  cover: string;
  banner: string;
};

export const servicesIntro =
  "I root every project in human-centred design and real constraints. I dig into a problem to answer the critical questions, uncover meaningful insights, and turn them into products that work for people and for the business.";

export const services: Service[] = [
  {
    slug: "product-strategy",
    title: "Product Strategy",
    subtitle: "I connect user needs with business goals, so every screen has a reason to exist.",
    short:
      "Competitive audits, product thinking, and clear priorities help teams decide what to build first — and what not to build at all.",
    details: [
      "Product discovery and framing",
      "Competitive audits",
      "Feature prioritisation",
      "User flows and information architecture",
      "Success metrics and product analytics",
      "Stakeholder workshops",
    ],
    cover: "https://framerusercontent.com/images/ObT1iFF1kuTXcdFzUdTyseV4xM.png",
    banner: "https://framerusercontent.com/images/0Qq7s7uJPtOoLqalKqXMie5hds.png",
  },
  {
    slug: "ux-research",
    title: "UX Research",
    subtitle:
      "Great products start with understanding people. I research to replace assumptions with evidence.",
    short:
      "Interviews, usability tests, and A/B testing reveal what users actually need — and where today’s experience gets in their way.",
    details: [
      "User interviews",
      "Usability testing",
      "A/B testing",
      "Journey mapping",
      "Heuristic and accessibility reviews (WCAG)",
      "Research synthesis and insights",
    ],
    cover: "https://framerusercontent.com/images/XgIkFKRU9r7Jem2ui0L9JvPLI.jpg",
    banner: "https://framerusercontent.com/images/aYbIUEAj2sX2l5eW11QnuQROEHc.png",
  },
  {
    slug: "ui-design",
    title: "UI Design",
    subtitle: "Visually engaging interfaces that stay clear under real-world complexity.",
    short:
      "From wireframes to polished, accessible UI for web and mobile — in English and Arabic, light and dark.",
    details: [
      "Wireframes and high-fidelity UI",
      "Mobile app design",
      "Web platforms and websites",
      "RTL / Arabic interfaces",
      "Light and dark themes",
      "Interactive prototypes",
    ],
    cover: "https://framerusercontent.com/images/C80inOa2EwdPS5m50mM1kdG0o.png",
    banner: "https://framerusercontent.com/images/woz3BDUOxquLguh33KVtz9wo0ac.png",
  },
  {
    slug: "ai-prototyping",
    title: "AI Prototyping",
    subtitle: "I use AI and vibe-coding tools to move from idea to something testable — fast.",
    short:
      "With Figma Make, Lovable, Claude, and Framer, I turn concepts into working prototypes and sites that teams can click, test, and ship.",
    details: [
      "Figma Make prototypes",
      "Lovable and vibe-coded MVPs",
      "AI-assisted product features",
      "Framer and Next.js websites",
      "Rapid concept validation",
      "Design-to-code handoff",
    ],
    cover: "https://framerusercontent.com/images/DSDfPqi926yiMvyGONxG3RVY0.png",
    banner: "https://framerusercontent.com/images/MB4jFXQtpneROCTZHKPCHRuV8.png",
  },
  {
    slug: "design-systems",
    title: "Design Systems",
    subtitle: "One shared language for design and development, built to scale across products.",
    short:
      "I build and maintain design systems that keep multiple products consistent and make every new screen faster to design and build.",
    details: [
      "Component libraries",
      "Design tokens and theming",
      "Variants and states",
      "Documentation",
      "Multi-product consistency",
      "Developer handoff",
    ],
    cover: "https://framerusercontent.com/images/Vg1uNCj31QvJz3dhQvWyS4RLI84.jpg",
    banner: "https://framerusercontent.com/images/HcG3AqVq4XfWDVYp19EuO2CnmX4.png",
  },
  {
    slug: "dashboards",
    title: "Dashboards",
    subtitle: "Turning dense data into decisions — for hospitals, HR teams, and finance.",
    short:
      "I design dashboards and admin tools that surface what matters first, from hospital occupancy to approval workflows.",
    details: [
      "Admin dashboards",
      "Data visualisation",
      "Complex forms and workflows",
      "Roles and permissions",
      "Tables, filters, and search",
      "Mobile companions for desktop tools",
    ],
    cover: "https://framerusercontent.com/images/n3CFqebtGyrhzQyNl0nT2gW0Zac.jpg",
    banner: "https://framerusercontent.com/images/Vwkn3fnuknYN5JjXzLP69hf238.png",
  },
];
