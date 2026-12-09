import type { Metadata } from "next";
import Link from "next/link";
import { Img } from "@/components/Img";
import { PageTitle, RoadBanner, WorkedWith } from "@/components/Sections";
import { VintageWall } from "@/components/VintageWall";
import { aboutWall } from "@/data/walls";
import { decor, experience, site } from "@/data/site";

export const metadata: Metadata = {
  title: "About",
  description: "Product Designer with an engineering foundation and 3+ years of end-to-end UX experience.",
};

export default function AboutPage() {
  return (
    <>
      <section className="shell">
        <PageTitle>About-me</PageTitle>
        <div className="relative aspect-[16/7] border-x border-b border-line">
          <Img url={decor.aboutTv} alt="" priority sizes="100vw" />
        </div>
        <div className="grid border-x border-b border-line lg:grid-cols-2">
          <div className="px-4 py-8 md:px-8 md:py-10">
            <h2 className="heading text-4xl md:text-6xl">Hi, I’m Omar</h2>
          </div>
          <div className="flex flex-col justify-between gap-10 border-t border-line px-4 py-8 md:px-8 md:py-10 lg:border-l lg:border-t-0">
            <p className="text-pretty text-xl font-medium leading-snug">
              I’m a Product Designer with an engineering foundation and 3+ years of end-to-end UX experience across
              fintech, healthcare, HR, governance, EdTech, and tourism.
            </p>
            <p className="text-pretty text-sm leading-relaxed">
              Today I design at Bit68, leading product strategy and UX for Forsa — a leading BNPL fintech app — and
              Drive Finance, an auto financing app. Before that I revamped the Paymax hospital system and an HR
              platform at Ma3n Soft, and designed products for clients in Saudi Arabia at PUIUX. I studied
              Communication and Computer Engineering at Mansoura University, which is why I love systems, data, and
              working side by side with developers.
            </p>
          </div>
        </div>
      </section>

      <div className="pt-20">
        <VintageWall background={aboutWall.background} items={aboutWall.items} />
      </div>

      <WorkedWith />

      <RoadBanner title="Designing features with people at the center" image={decor.desert} />

      <section className="shell py-24" aria-labelledby="experience">
        <div className="grid border border-line lg:grid-cols-2">
          <h2 id="experience" className="heading px-4 py-8 text-4xl md:px-8 md:py-10 md:text-6xl">
            Where I’ve designed, learned, and led
          </h2>
          <p className="border-t border-line px-4 py-8 text-sm uppercase leading-relaxed md:px-8 md:py-10 lg:border-l lg:border-t-0">
            From agency work for Saudi clients to in-house product teams and student communities — every role taught me
            something about building products with people, not just for them. Along the way I mentored 25+ aspiring
            designers as Head of the UI/UX Circle at CAT Reloaded.
          </p>
        </div>
        <ul className="grid border-l border-line sm:grid-cols-2 lg:grid-cols-3">
          {experience.map((e) => (
            <li key={e.company} data-cursor="view" className="group border-b border-r border-line p-4 md:p-6">
              <div className="frame relative aspect-[3/4] overflow-hidden">
                <Img url={e.image} alt="" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
              </div>
              <p className="mt-4 text-xl">{e.company}</p>
              <p className="text-xs uppercase">{e.role}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell" aria-labelledby="work-together">
        <div className="grid bg-ink text-paper lg:grid-cols-2">
          <div className="flex flex-col justify-between gap-8 px-4 py-10 md:px-8">
            <h2 id="work-together" className="heading text-4xl md:text-6xl">
              Let’s work together
            </h2>
            <p className="max-w-md text-sm uppercase leading-relaxed">
              I’m open to product design roles and freelance projects. If you’re building something in fintech,
              healthcare, or EdTech — or anything that needs clear thinking and careful craft — I’d love to hear about
              it.
            </p>
            <Link href="/contact" className="btn w-fit bg-paper text-ink">
              Send a message <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="p-4 md:p-8">
            <div className="relative aspect-square border border-paper/40 bg-paper">
              <Img url={site.portrait} alt="Portrait of Omar Mowfak" sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <div className="mt-3 flex justify-between text-xs uppercase">
              <span>*Omar</span>
              <span className="text-right">Product designer, engineer, and mentor — based in Cairo</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
