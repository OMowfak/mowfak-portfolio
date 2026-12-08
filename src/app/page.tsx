import Link from "next/link";
import { Img } from "@/components/Img";
import { ProjectGrid } from "@/components/ProjectCard";
import { Achievements, RoadBanner, SectionHead, WorkedWith } from "@/components/Sections";
import { projects } from "@/data/projects";
import { decor, site } from "@/data/site";

export default function Home() {
  return (
    <>
      <section className="shell" aria-label="Introduction">
        <div className="frame grid border-t-0 md:grid-cols-[1fr_minmax(0,24rem)]">
          <div className="@container flex min-w-0 flex-col justify-between gap-10 px-4 py-8 md:px-8 md:py-12">
            <h1 className="display text-[16cqw]">
              Omar
              <br />
              Mowfak
            </h1>
            <div className="flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
              <p className="text-2xl uppercase md:text-4xl">{site.tagline}</p>
              <p className="max-w-xs text-sm">
                {site.role} in {site.location} — designing fintech, healthcare, HR, and EdTech products with an
                engineer’s mind.
              </p>
            </div>
          </div>
          <div className="relative aspect-square border-t border-line md:aspect-auto md:border-l md:border-t-0">
            <Img url={site.portrait} alt="Portrait of Omar Mowfak" priority sizes="(min-width: 768px) 24rem, 100vw" />
          </div>
        </div>
      </section>

      <div className="shell" aria-hidden>
        <div className="group relative mx-auto mt-12 aspect-[16/7] w-full max-w-md">
          <Img url={decor.van} alt="" className="object-contain object-bottom" sizes="28rem" />
        </div>
        <div className="border-b border-line">
        </div>
      </div>

      <section className="shell py-24" aria-labelledby="projects">
        <SectionHead
          eyebrow="Projects"
          title="Products designed for real people"
          intro="Selected work across fintech, healthcare, HR, EdTech, and real estate — from the first user flow to a shipped design system."
          action={{ href: "/projects", label: "View all" }}
        />
        <ProjectGrid projects={projects.slice(0, 6)} />
        <div className="mt-6 flex justify-center">
          <Link href="/projects" className="btn">
            All {projects.length} projects <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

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
