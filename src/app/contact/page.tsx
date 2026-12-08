import type { Metadata } from "next";
import { ContactForm } from "@/components/ContactForm";
import { Img } from "@/components/Img";
import { PageTitle } from "@/components/Sections";
import { contactCards } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Omar Mowfak about product design roles and freelance projects.",
};

const hero = "https://framerusercontent.com/images/UD2w121qqCAvdTSa0b1xjKI4Wv8.jpg";
const formImage = "https://framerusercontent.com/images/kTqwpDJ1c63gZtU2p5CscQ8D1I.jpg";

export default function ContactPage() {
  return (
    <>
      <section className="shell">
        <PageTitle>Contact</PageTitle>
        <div className="relative aspect-[16/8] border-x border-b border-line">
          <Img url={hero} alt="" priority sizes="100vw" />
        </div>
        <div className="frame border-t-0 px-4 py-8 md:px-8">
          <h2 className="heading max-w-4xl text-4xl md:text-6xl">Have a project in mind? Let’s talk about it over a coffee.</h2>
        </div>
      </section>

      <section className="shell pt-16" aria-label="Contact form">
        <div className="frame grid lg:grid-cols-2">
          <div className="relative min-h-80">
            <Img url={formImage} alt="" sizes="(min-width: 1024px) 50vw, 100vw" />
          </div>
          <div className="border-t border-line px-4 py-8 md:px-8 lg:border-l lg:border-t-0">
            <ContactForm />
          </div>
        </div>
      </section>

      <section className="shell pt-16" aria-labelledby="find-me">
        <div className="frame px-4 py-8 md:px-8">
          <h2 id="find-me" className="heading text-4xl md:text-6xl">
            Based in Cairo, working worldwide
          </h2>
        </div>
        <ul className="grid gap-4 bg-ink p-4 md:grid-cols-3 md:p-6">
          {contactCards.map((c) => (
            <li key={c.title}>
              <a
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="group block bg-paper"
              >
                <div className="flex justify-between border-b border-line px-3 py-2 text-xs uppercase">
                  <span>{c.title}</span>
                  <span>{c.tag}</span>
                </div>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Img url={c.image} alt={c.alt} sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
                <div className="flex justify-between gap-4 border-t border-line px-3 py-2 text-xs uppercase">
                  <span>{c.line}</span>
                  <span className="shrink-0 group-hover:underline">{c.action}</span>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
