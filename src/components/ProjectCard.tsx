import Link from "next/link";
import type { Project } from "@/data/projects";
import { Img } from "./Img";

export function ProjectCard({ project, priority, flat }: { project: Project; priority?: boolean; flat?: boolean }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      data-cursor="cassette"
      className={`group frame block bg-paper transition-transform hover:-translate-y-1 ${flat ? "" : "mb-4 break-inside-avoid"}`}
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <h3 className="text-base">{project.title}</h3>
        <span className="text-xs uppercase text-muted">{project.year}</span>
      </div>
      <div className="overflow-hidden border-b border-line bg-neutral-100">
        <Img
          url={project.images.cover}
          alt={`${project.title} — cover`}
          fill={false}
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="group-hover:scale-[1.02]"
        />
      </div>
      <ul className="flex flex-wrap gap-x-3 gap-y-1 px-4 py-2.5 text-xs uppercase">
        {project.services.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>
    </Link>
  );
}

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {projects.map((p, i) => (
        <ProjectCard key={p.slug} project={p} priority={i < 3} />
      ))}
    </div>
  );
}
