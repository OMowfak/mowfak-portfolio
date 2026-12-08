import type { Metadata } from "next";
import { ProjectGrid } from "@/components/ProjectCard";
import { PageTitle } from "@/components/Sections";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "Selected product work across fintech, healthcare, HR, EdTech, and real estate.",
};

export default function ProjectsPage() {
  return (
    <>
      <section className="shell">
        <PageTitle>Projects</PageTitle>
        <div className="frame border-t-0 px-4 py-6 md:px-8">
          <p className="heading max-w-4xl text-2xl md:text-4xl">
            Selected product work across fintech, healthcare, HR, EdTech, and real estate.
          </p>
        </div>
      </section>
      <section className="shell pt-12" aria-label="All projects">
        <ProjectGrid projects={projects} />
      </section>
    </>
  );
}
