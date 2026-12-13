import Link from "next/link";
import { Img } from "@/components/Img";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectJourney } from "@/components/ProjectJourney";
import { RoadTrip } from "@/components/RoadTrip";
import { CaseStation } from "@/components/CaseStation";
import { src } from "@/lib/image";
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
              <p className="text-[9cqw] font-bold leading-none">{site.tagline}</p>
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

      <WorkedWith />

      {/* Road trip: the van drives past billboards of UI shots */}
      <RoadTrip
        stops={projects.slice(0, 6).map((p) => ({
          slug: p.slug,
          title: p.title,
          subtitle: p.subtitle,
          year: p.year,
          services: p.services,
          shot: src(p.images.banner1),
        }))}
      />

      {/* …then pulls into the Case station: every pump is a featured case study */}
      <CaseStation
        total={projects.length}
        stops={projects.slice(0, 5).map((p) => ({
          slug: p.slug,
          title: p.title,
          year: p.year,
          shot: src(p.images.cover),
        }))}
      />

      {/* Projects as stations on a winding road — the van drives past them as you scroll */}
      <section className="pt-4" aria-labelledby="projects">
        <div className="shell">
          <SectionHead
            eyebrow="Projects"
            title="Products designed for real people"
            intro="Selected work across fintech, healthcare, HR, EdTech, and real estate — scroll to drive past each stop."
            action={{ href: "/projects", label: "View all" }}
          />
        </div>
        <ProjectJourney
          stations={projects.slice(0, 8).map((p, i) => ({
            key: p.slug,
            title: p.title,
            node: <ProjectCard project={p} priority={i < 2} flat />,
          }))}
        />
        <div className="shell flex justify-center pb-24 pt-10">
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

    </>
  );
}
