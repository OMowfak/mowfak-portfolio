import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Img } from "@/components/Img";
import { getAdjacent, getProject, projects } from "@/data/projects";
import { site } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.subtitle,
    openGraph: { title: project.title, description: project.subtitle, images: [{ url: project.images.cover }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { prev, next } = getAdjacent(slug);

  const meta = [
    ["Impact area", project.impact],
    ["Client", project.client],
    ["Services", project.services.join(", ")],
    ["Year", project.year],
  ];

  return (
    <article className="shell">
      {/* Header */}
      <div className="frame grid border-t-0 lg:grid-cols-2">
        <div className="flex flex-col justify-between gap-12 px-4 py-8 md:px-8 md:py-10">
          <div>
            <h1 className="heading text-5xl md:text-7xl">{project.title}</h1>
            <p className="mt-5 max-w-md text-sm uppercase">{project.subtitle}</p>
          </div>
          <dl className="text-xs uppercase">
            {meta.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 border-b border-dotted border-line py-2.5">
                <dt>{k}</dt>
                <dd className="text-right">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative min-h-80 border-t border-line lg:border-l lg:border-t-0">
          <Img url={project.images.cover} alt={`${project.title} — cover`} priority photo={false} className="object-top" />
        </div>
      </div>

      {/* Banner 1 */}
      <figure className="relative aspect-[16/8] border-x border-b border-line">
        <Img url={project.images.banner1} alt={`${project.title} — screens overview`} photo={false} sizes="100vw" className="object-top" />
      </figure>

      {/* Overview + lead */}
      <div className="grid border-x border-b border-line lg:grid-cols-2">
        <section className="px-4 py-8 md:px-8 md:py-10">
          <h2 className="eyebrow mb-6">Overview</h2>
          <p className="text-pretty text-lg leading-relaxed">{project.overview}</p>
        </section>
        <aside className="border-t border-line px-4 py-8 md:px-8 md:py-10 lg:border-l lg:border-t-0">
          <div className="frame relative aspect-[4/5] w-full max-w-56 p-2">
            <div className="relative h-full w-full border border-line">
              <Img url={site.portrait} alt="Omar Mowfak" sizes="14rem" />
            </div>
          </div>
          <p className="mt-4 text-sm uppercase">{site.name}</p>
          <p className="text-sm text-muted">{project.role}</p>
        </aside>
      </div>

      {/* Challenge */}
      <div className="grid border-x border-b border-line lg:grid-cols-2">
        <div className="p-4 md:p-8">
          <div className="frame relative aspect-[4/3]">
            <Img url={project.images.challenge} alt={`${project.title} — key screen`} photo={false} className="object-top" />
          </div>
        </div>
        <div className="border-t border-line px-4 py-8 md:px-8 md:py-10 lg:border-l lg:border-t-0">
          <h2 className="eyebrow mb-4">Challenge</h2>
          <p className="text-pretty leading-relaxed">{project.challenge}</p>
          <hr className="my-8 border-line" />
          <h2 className="eyebrow mb-4">What I did</h2>
          <p className="text-pretty leading-relaxed">{project.whatIDid}</p>
        </div>
      </div>

      {/* Banner 2 */}
      <figure className="relative aspect-[16/8] border-x border-b border-line">
        <Img url={project.images.banner2} alt={`${project.title} — screens`} photo={false} sizes="100vw" className="object-top" />
      </figure>

      {/* Wrap up */}
      <div className="grid border-x border-b border-line lg:grid-cols-2">
        <section className="px-4 py-8 md:px-8 md:py-10">
          <h2 className="eyebrow mb-8">Wrap up</h2>
          <div className="space-y-4">
            {project.content.map((block, i) => {
              if (block.type === "heading")
                return (
                  <h3 key={i} className="heading pt-4 text-2xl first:pt-0">
                    {block.text}
                  </h3>
                );
              if (block.type === "list")
                return (
                  <ul key={i} className="list-disc space-y-1 pl-5">
                    {block.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                );
              return (
                <p key={i} className="text-pretty leading-relaxed">
                  {block.text}
                </p>
              );
            })}
          </div>
        </section>
        <div className="border-t border-line p-4 md:p-8 lg:border-l lg:border-t-0">
          <div className="frame relative aspect-[4/3] lg:sticky lg:top-28">
            <Img url={project.images.content} alt={`${project.title} — detail screen`} photo={false} className="object-top" />
          </div>
        </div>
      </div>

      {/* Prev / next */}
      <nav aria-label="More projects" className="grid border-x border-b border-line text-sm uppercase sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="px-4 py-4 hover:bg-ink hover:text-paper md:px-8">
            ← {prev.title}
          </Link>
        ) : (
          <span className="px-4 py-4 text-muted md:px-8">Newest project</span>
        )}
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="border-t border-line px-4 py-4 text-right hover:bg-ink hover:text-paper sm:border-l sm:border-t-0 md:px-8"
          >
            {next.title} →
          </Link>
        ) : (
          <Link href="/projects" className="border-t border-line px-4 py-4 text-right hover:bg-ink hover:text-paper sm:border-l sm:border-t-0 md:px-8">
            All projects →
          </Link>
        )}
      </nav>
    </article>
  );
}
