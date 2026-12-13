export const site = {
  name: "Omar Mowfak",
  shortName: "Mowfak",
  role: "Product Designer",
  tagline: "No-code, no problem",
  location: "Cairo, Egypt",
  email: "om.mowfak@gmail.com",
  phone: "+20 155 4101826",
  whatsapp: "https://wa.me/201554101826",
  linkedin: "https://www.linkedin.com/in/omowfak/",
  figma: "https://www.figma.com/design/qbB1YweolFtpkWH8j0QtQZ/Omar-Mowfak-s-Portfolio",
  portrait: "https://framerusercontent.com/images/CTXodZzKq8VmJOdjqLSoAOPXAtI.png",
  description:
    "Omar Mowfak is a Cairo-based Product Designer with an engineering foundation and 3+ years designing fintech, healthcare, HR, and EdTech products.",
  footerBlurb:
    "Product designer with an engineering foundation — turning complex workflows into products people enjoy using.",
  footerNote:
    "Based in Cairo, Egypt. Open to product design roles and freelance collaborations worldwide.",
};

export const nav = [
  { href: "/projects", label: "Projects" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const socials = [
  { href: site.linkedin, label: "LinkedIn" },
  { href: site.figma, label: "Figma" },
  { href: `mailto:${site.email}`, label: "Email" },
  { href: site.whatsapp, label: "WhatsApp" },
];

export const achievements = [
  { title: "IEEE Victoris", detail: "4th of 22 teams" },
  { title: "CAT Reloaded", detail: "Head of UI/UX Circle" },
  { title: "Uxcel", detail: "Product Analytics" },
  { title: "Uxcel", detail: "Design Composition" },
  { title: "Uxcel", detail: "UX Design Patterns" },
];

const logo = (id: string) => `https://framerusercontent.com/images/${id}`;

/**
 * Logo wall — products and teams Omar designed for. Logos show as black silhouettes and
 * switch to their original colours, with the product name, on hover.
 * `invert` is for a logo drawn on its own dark box; `hoverBg` paints the cell behind
 * logos that are made for dark backgrounds; `size: "lg"` gives stacked logos more height.
 */
export type Client = {
  name: string;
  logo: string;
  invert?: boolean;
  hoverBg?: string;
  size?: "lg";
};

export const workedWith: Client[] = [
  { name: "Forsa", logo: logo("P6PzricffwQtfKYiMHxgNUu3B8.svg"), size: "lg" },
  { name: "Drive Finance", logo: logo("xrBrEkFq6SaBKCudNvKGoFUrY.svg") },
  { name: "Breadfast", logo: logo("fM1A4vuP13mK0EEExggov4A5oo.svg") },
  { name: "Banque du Caire", logo: logo("CsFghRfl1JGZyuGrv0cRVUmjwo.png"), hoverBg: "#000000" },
  { name: "PayMax", logo: "/logos/paymax.svg", size: "lg" },
  { name: "Fundicum", logo: logo("OQmZFF8FUeVBpaTCAUu3jglYZuU.png") },
  { name: "Anbar", logo: "/logos/anbar.svg", size: "lg" },
  { name: "Patients Friends Association", logo: logo("btBkCItFkbk4ivr2cGmAFReiRg.svg"), invert: true, hoverBg: "#0D211B" },
  { name: "IEEE CS Mansoura", logo: `${logo("hI3gHiNSprAnOma5AQQEw5Y2HqE.png")}?scale-down-to=1024` },
  { name: "CAT Reloaded", logo: logo("2DoaSDuJ9nx87R65g3kuBajx2Pk.svg"), hoverBg: "#000000" },
  { name: "BrainUp", logo: `${logo("5KB1qqtG4nZZSCB4IkPz6SL3D58.png")}?scale-down-to=1024` },
];

export const experience = [
  {
    company: "Bit68",
    role: "Product Designer · 2026–Now",
    image: "https://framerusercontent.com/images/0513ViXtuAb09cJBxqMiyn630.png",
  },
  {
    company: "Ma3n Soft",
    role: "Product Designer · 2024–2026",
    image: "https://framerusercontent.com/images/HcG3AqVq4XfWDVYp19EuO2CnmX4.png",
  },
  {
    company: "PUIUX",
    role: "UI/UX Designer · 2024",
    image: "https://framerusercontent.com/images/iulx2ZnodvuTQjajf5XsNtbU8.png",
  },
  {
    company: "Freelance",
    role: "UI/UX Designer · 2023–Now",
    image: "https://framerusercontent.com/images/Co0OutKaqJYxwASlOAVdI5Gwek.png",
  },
  {
    company: "CAT Reloaded",
    role: "Head of UI/UX Circle · 2023–24",
    image: "https://framerusercontent.com/images/NqdVXoHmQCYK9rW8DNWgnY4nVU.png",
  },
  {
    company: "IEEE ManCSC",
    role: "UI/UX Volunteer · 2023–24",
    image: "https://framerusercontent.com/images/vfDvfgKEj6qvI6cRYNcY7j6zKsU.png",
  },
];

export const contactCards = [
  {
    title: "Cairo",
    tag: "Egypt",
    line: "Open to remote and on-site roles",
    action: "LinkedIn ↗",
    href: site.linkedin,
    image: "https://framerusercontent.com/images/nP2JHYbnXtXsyCd9d4ell4THto.jpg",
    alt: "Cairo skyline with historic minarets",
  },
  {
    title: "Email",
    tag: "Mail",
    line: site.email,
    action: "Write to me",
    href: `mailto:${site.email}`,
    image: "https://framerusercontent.com/images/xJoS1tx7pf41w0xXslMcoxo9fU.jpg",
    alt: "Vintage typewriter",
  },
  {
    title: "Phone",
    tag: "WhatsApp",
    line: "Call or message on WhatsApp",
    action: site.phone,
    href: site.whatsapp,
    image: "https://framerusercontent.com/images/tSTtO2QiBLsGxWkrucBsM0xRQ.jpg",
    alt: "Vintage rotary telephone",
  },
];

/** Decorative retro imagery carried over from the Framer site. */
export const decor = {
  van: "https://framerusercontent.com/images/xfodcZzI74RckDDR9dpZMNstybE.png",
  road: "https://framerusercontent.com/images/ooOVLQrwVzTsTsm1KysiPjgPY.png",
  desert: "https://framerusercontent.com/images/quV5qhLlEP7LmMHa5qAOEOit7TU.png",
  aboutTv: "https://framerusercontent.com/images/MB4jFXQtpneROCTZHKPCHRuV8.png",
};
