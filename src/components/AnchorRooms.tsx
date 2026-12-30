import { captionOf } from "@/lib/projects";
import type { Category, Project } from "@/lib/types";
import { WallLink } from "./Motion";
import { Picture } from "./Picture";
import { PlumbLine } from "./PlumbLine";

/** Full-screen rooms that stack as you scroll. A plumb line drops onto the anchor of each one. */
export function AnchorRooms({ heading, rooms, categories }: { heading: string; rooms: Project[]; categories: Category[] }) {
  return (
    <section aria-labelledby="anchor-title">
      <div className="ruled page grid pt-20 pb-10 md:grid-cols-6 md:pt-32 md:pb-14">
        <h2 id="anchor-title" className="display text-[clamp(3rem,8.6vw,9.5rem)] md:col-span-6">
          {heading}
        </h2>
      </div>
      {rooms.map((room) => {
        // The words stand on the side the line does not fall on.
        const right = room.anchor_x < 50;
        return (
          <article key={room.id} className="sticky top-0 grid h-svh min-h-[36rem] grid-rows-[1fr_auto] overflow-hidden bg-mist md:block">
            <div className="relative overflow-hidden md:absolute md:inset-0">
              <Picture photo={room.images[0]} sizes="(min-width: 48rem) 100vw, 160vw" />
              <PlumbLine photo={room.images[0]} x={room.anchor_x} y={room.anchor_y} />
            </div>
            <div className={`p-5 pb-24 md:absolute md:bottom-0 md:w-1/3 md:bg-mist md:p-8 md:pb-10 ${right ? "md:right-0" : "md:left-0"}`}>
              <h3 className="display text-[clamp(2.25rem,3.9vw,4.25rem)]">{room.anchor}</h3>
              <p className="mt-4 max-w-[26em] text-[1.125rem]">{room.anchor_note}</p>
              <p className="mt-6">
                <WallLink href={`/work/${room.slug}`} className="link">
                  {room.title}
                </WallLink>
                <span className="block">{captionOf(room, categories)}</span>
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
}
