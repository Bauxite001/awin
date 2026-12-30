import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Compare } from "@/components/Compare";
import { WallLink } from "@/components/Motion";
import { Picture } from "@/components/Picture";
import { PlumbLine } from "@/components/PlumbLine";
import { ProjectPhotos } from "@/components/ProjectPhotos";
import { getContent } from "@/lib/content";
import { photoUrl } from "@/lib/photo";
import { captionOf, categoryOf } from "@/lib/projects";
import { projectMessage, whatsappLink } from "@/lib/whatsapp";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getContent()).projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = (await getContent()).projects.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.is_demo ? `Demonstration project. ${project.summary}` : project.summary,
    openGraph: { title: project.title, images: [photoUrl(project.images[0].path)] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const { projects, categories, settings, before_after } = await getContent();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects.length > 1 ? projects[(index + 1) % projects.length] : null;
  const [cover, ...photos] = project.images;
  const category = categoryOf(project, categories);
  const pairs = before_after.filter((pair) => pair.project_id === project.id);

  return (
    <article>
      <div className="relative mt-[4.5rem] h-[70svh] overflow-hidden lg:mt-20 lg:h-[calc(100svh-5rem)]">
        <Picture photo={cover} sizes="(min-width: 48rem) 100vw, 170vw" priority />
        {project.anchor && <PlumbLine photo={cover} x={project.anchor_x} y={project.anchor_y} />}
      </div>

      <header className="ruled grid md:grid-cols-6">
        <h1 className="page display pt-14 pb-10 text-[clamp(3.25rem,9.6vw,10.5rem)] leading-[0.95]! md:col-span-6 md:pt-24 md:pb-16">{project.title}</h1>
        <div className="page pb-10 md:col-span-2">
          {category && (
            <p>
              <WallLink href={`/work?room=${category.slug}`} className="link">
                {category.name}
              </WallLink>
            </p>
          )}
          {project.is_demo && <p>Demonstration project</p>}
        </div>
        <div className="page pb-12 md:col-span-2">
          <p className="max-w-[28em] text-[1.25rem]">{project.summary}</p>
          {project.notes && <div className="mt-5 max-w-[34em] whitespace-pre-line">{project.notes}</div>}
          <p className="mt-8">
            <a href={whatsappLink(settings, projectMessage(project.title))} target="_blank" rel="noopener" className="button button-pepper">
              Ask about a room like this
            </a>
          </p>
        </div>
        {project.anchor && (
          <div className="page flex flex-col justify-end bg-ink py-10 text-white md:col-span-2">
            <p>The anchor</p>
            <h2 className="display mt-2 text-[clamp(2.25rem,3.6vw,4rem)]">{project.anchor}</h2>
            {project.anchor_note && <p className="mt-4 max-w-[24em]">{project.anchor_note}</p>}
          </div>
        )}
      </header>

      {photos.length > 0 && <ProjectPhotos photos={photos} title={project.title} />}

      {pairs.length > 0 && (
        <section className="page grid gap-14 py-20 md:py-28" aria-label="Before and after">
          {pairs.map((pair) => (
            <Compare key={pair.id} pair={pair} />
          ))}
        </section>
      )}

      {next && (
        <WallLink href={`/work/${next.slug}`} className="group grid bg-ink text-white md:min-h-[42vw] md:grid-cols-6">
          <div className="page flex flex-col justify-between gap-10 py-12 md:col-span-2">
            <p>Next room</p>
            <div>
              <h2 className="display text-[clamp(2.75rem,4.7vw,5.25rem)]">{next.title}</h2>
              <p className="mt-4">{captionOf(next, categories)}</p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden md:col-span-4 md:aspect-auto">
            <Picture photo={next.images[0]} sizes="(min-width: 48rem) 67vw, 100vw" alt="" className="transition-[scale] duration-[1.2s] ease-wall group-hover:scale-[1.04]" />
          </div>
        </WallLink>
      )}
    </article>
  );
}
