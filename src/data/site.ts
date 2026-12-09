export const site = {
  name: "Omar Mowfak",
  shortName: "MOWFAK",
  role: "Product Designer",
  tagline: "NO-CODE NO PROBLEM",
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
 * Logo wall. `tone` decides how each logo is turned black-and-white:
 * mono = solid black silhouette, gray = greyscale (for logos on a white box),
 * invert = for logos drawn on a dark box. `size` gives square-ish logos more height.
 */
export type Client = { name: string; logo: string; tone: "mono" | "gray" | "invert"; size?: "lg" };

export const workedWith: Client[] = [
  { name: "Bit68", logo: logo("5aarj3prh4EJITX6w2A0uJf0AY.png"), tone: "mono" },
  { name: "Forsa", logo: logo("kdLKw3m0I53tLqb61ZeZp2ujlOk.png"), tone: "gray" },
  { name: "Drive Finance", logo: logo("xrBrEkFq6SaBKCudNvKGoFUrY.svg"), tone: "mono" },
  { name: "Breadfast", logo: logo("fM1A4vuP13mK0EEExggov4A5oo.svg"), tone: "mono" },
  { name: "Banque du Caire", logo: logo("CsFghRfl1JGZyuGrv0cRVUmjwo.png"), tone: "mono" },
  { name: "Ma3n Soft", logo: logo("nct4OxcG4thPYmaMXxzHeFad2Y8.png"), tone: "mono", size: "lg" },
  { name: "PayMax", logo: logo("KTNRPwrxluYpXVWOnlbi9IWj27E.svg"), tone: "invert", size: "lg" },
  { name: "PUIUX", logo: logo("TnmzcG0KoQ6wDaYVRio4k2bugZ4.svg"), tone: "gray" },
  { name: "Fundicum", logo: logo("OQmZFF8FUeVBpaTCAUu3jglYZuU.png"), tone: "mono" },
  { name: "Anbar", logo: logo("oaIwK4lFM75coxosxLW8PRGiQuk.svg"), tone: "gray", size: "lg" },
  { name: "Patients Friends Association", logo: logo("btBkCItFkbk4ivr2cGmAFReiRg.svg"), tone: "invert" },
  { name: "IEEE CS Mansoura", logo: logo("Agor3mIUBEyoTiKg4WY1pyMThE.png"), tone: "gray" },
  { name: "CAT Reloaded", logo: logo("2DoaSDuJ9nx87R65g3kuBajx2Pk.svg"), tone: "mono" },
  { name: "BrainUp", logo: logo("hMlubWN2aTC0BxahQbvGKE57zxI.png"), tone: "gray" },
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
