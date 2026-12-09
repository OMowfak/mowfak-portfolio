import Link from "next/link";
import { Img } from "@/components/Img";
import { ProjectGrid } from "@/components/ProjectCard";
import { RoadScene } from "@/components/RoadScene";
import { Achievements, RoadBanner, SectionHead, WorkedWith } from "@/components/Sections";
import { VintageWall } from "@/components/VintageWall";
import { projects } from "@/data/projects";
import { site } from "@/data/site";
import { homeWall } from "@/data/walls";

export default function Home() {
  return (
    <>
      {/* Hero — bordered box with the name in Flux and the portrait on the right */}
      <section className="shell pt-6" aria-label="Introduction">
        <div className="frame grid md:grid-cols-[1fr_minmax(0,0.9fr)]">
          <div className="@container flex min-w-0 flex-col justify-between gap-10 overflow-hidden px-5 py-8 md:px-8 md:py-10">
            <h1 className="display rise text-[19cqw] leading-[0.95]">
              Omar
              <br />
              Mowfak
            </h1>
            <div className="flex flex-col gap-4">
              <p className="text-[9cqw] uppercase leading-none">{site.tagline}</p>
              <p className="max-w-sm text-sm">
                {site.role} in {site.location} — designing fintech, healthcare, HR, and EdTech products with an
                engineer’s mind.
              </p>
            </div>
          </div>
          <div className="relative aspect-[1.04] border-t border-line md:border-l md:border-t-0">
            <Img url={site.portrait} alt="Portrait of Omar Mowfak" priority sizes="(min-width: 768px) 45vw, 100vw" />
          </div>
        </div>
      </section>

      {/* Van on the road, then the projects — the Framer “Projects x Car” section */}
      <div className="shell pt-20">
        <RoadScene />
      </div>

      <section className="shell py-20" aria-labelledby="projects">
        <SectionHead
          eyebrow="Projects"
          title="Products designed for real people"
          intro="Selected work across fintech, healthcare, HR, EdTech, and real estate — from the first user flow to a shipped design system."
          action={{ href: "/projects", label: "View all" }}
        />
        <ProjectGrid projects={projects.slice(0, 8)} />
        <div className="mt-6 flex justify-center">
          <Link href="/projects" className="btn">
            All {projects.length} projects <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      <VintageWall background={homeWall.background} items={homeWall.items} />

      <Achievements />

      <RoadBanner
        eyebrow="About"
        title="Engineer by training, designer by heart"
        cta={{ href: "/about", label: "More about me" }}
      />

      <WorkedWith />
    </>
  );
}
