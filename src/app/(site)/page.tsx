import { AnchorRooms } from "@/components/AnchorRooms";
import { Compare } from "@/components/Compare";
import { Enquire } from "@/components/Enquire";
import { Hero } from "@/components/Hero";
import { WallLink } from "@/components/Motion";
import { Opening } from "@/components/Opening";
import { Picture } from "@/components/Picture";
import { Reveal } from "@/components/Reveal";
import { RoomTile } from "@/components/RoomTile";
import { Services } from "@/components/Services";
import { Steps } from "@/components/Steps";
import { getContent } from "@/lib/content";
import type { Project } from "@/lib/types";
import { whatsappLink } from "@/lib/whatsapp";

const upright = (p: Project) => p.images[0].width / p.images[0].height < 1.1;

export default async function HomePage() {
  const { settings, projects, categories, services, details, testimonials, before_after } = await getContent();
  const featured = projects.filter((p) => p.featured);
  const opening = (featured.length ? featured : projects).slice(0, 5);
  const others = projects.filter((p) => !opening.includes(p));
  const anchored = others.filter((p) => p.anchor && p.anchor_note && !upright(p)).slice(0, 3);
  const rest = others.filter((p) => !anchored.includes(p));
  // One upright photograph and up to three others fill the portfolio wall.
  const tall = rest.find(upright);
  const wall = rest.filter((p) => p !== tall).slice(0, 3);
  const [first, second] = details;

  return (
    <>
      <Opening />
      <Hero
        heading={settings.hero_heading}
        line={settings.hero_line}
        whatsapp={whatsappLink(settings)}
        rooms={opening.map((p) => ({ slug: p.slug, title: p.title, anchor: p.anchor, photo: p.images[0] }))}
      />

      <section className="ruled grid grid-cols-3 md:grid-cols-6">
        <p className="page display col-span-3 py-20 text-[clamp(2.25rem,4.9vw,5.5rem)] md:col-span-4 md:py-28">{settings.intro}</p>
        {first && (
          <Reveal className="relative col-span-2 col-start-2 aspect-square overflow-hidden md:col-start-5">
            <Picture photo={first.image} sizes="(min-width: 48rem) 34vw, 67vw" />
          </Reveal>
        )}
        {second && (
          <Reveal className="relative col-span-2 aspect-square overflow-hidden md:col-start-2">
            <Picture photo={second.image} sizes="(min-width: 48rem) 34vw, 67vw" />
          </Reveal>
        )}
        <span aria-hidden="true" className="bg-steel" />
        <p className="page col-span-3 py-14 text-[1.1875rem] md:col-span-2 md:self-end md:py-10">{settings.intro_note}</p>
      </section>

      {anchored.length > 0 && <AnchorRooms heading={settings.anchor_heading} rooms={anchored} categories={categories} />}

      {wall.length > 0 && (
        <section aria-labelledby="work-title" className="relative grid bg-mist md:auto-rows-[minmax(31vw,auto)] md:grid-cols-6">
          <div className="page flex flex-col justify-between gap-10 bg-ink py-16 text-white md:col-span-2 md:py-8 lg:py-10">
            <h2 id="work-title" className="display text-[clamp(2.75rem,4.3vw,4.75rem)]">
              {settings.work_heading}
            </h2>
            <p>
              <WallLink href="/work" className="button button-light">
                See all the work
              </WallLink>
            </p>
          </div>
          <RoomTile room={wall[0]} categories={categories} sizes="(min-width: 48rem) 67vw, 130vw" className="aspect-[4/3] md:col-span-4 md:aspect-auto" />
          {tall && (
            <RoomTile room={tall} categories={categories} sizes="(min-width: 48rem) 34vw, 100vw" className="aspect-[3/4] md:col-span-2 md:row-span-2 md:aspect-auto" />
          )}
          {wall.slice(1).map((room) => (
            <RoomTile key={room.id} room={room} categories={categories} sizes="(min-width: 48rem) 67vw, 130vw" className="aspect-[4/3] md:col-span-4 md:aspect-auto" />
          ))}
        </section>
      )}

      {before_after.length > 0 && (
        <section className="page ruled py-20 md:py-32" aria-labelledby="before-title">
          <h2 id="before-title" className="display mb-12 text-[clamp(2.75rem,6.4vw,7rem)]">
            Before and after
          </h2>
          <div className="grid gap-16">
            {before_after.map((pair) => (
              <Compare key={pair.id} pair={pair} />
            ))}
          </div>
        </section>
      )}

      {services.length > 0 && <Services heading={settings.services_heading} services={services} />}
      <Steps settings={settings} />

      {testimonials.length > 0 && (
        <section className="page ruled grid gap-14 py-20 md:grid-cols-2 md:gap-x-16 md:py-32">
          <h2 className="sr-only">What clients say</h2>
          {testimonials.map((t) => (
            <figure key={t.id}>
              <blockquote className="display text-[clamp(1.75rem,2.6vw,2.75rem)] leading-[1.18]!">{t.quote}</blockquote>
              <figcaption className="mt-5">
                {t.name}
                {t.context && `, ${t.context}`}
              </figcaption>
            </figure>
          ))}
        </section>
      )}

      <Enquire settings={settings} />
    </>
  );
}
