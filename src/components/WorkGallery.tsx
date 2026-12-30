"use client";
import { useMemo, useSyncExternalStore } from "react";
import type { Category, Detail, Project } from "@/lib/types";
import { Picture } from "./Picture";
import { RoomTile } from "./RoomTile";

const CHANGE = "anchored-filter";
const subscribe = (notify: () => void) => {
  window.addEventListener(CHANGE, notify);
  window.addEventListener("popstate", notify);
  return () => {
    window.removeEventListener(CHANGE, notify);
    window.removeEventListener("popstate", notify);
  };
};
const useRoom = () =>
  useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get("room") ?? "",
    () => "",
  );

const ratio = (project: Project) => {
  const { width, height } = project.images[0];
  return width && height ? width / height : 1.5;
};

/** Column spans of each row on the six-column wall. */
const ROWS = [[6], [2, 4], [3, 3], [4, 2]];
const SPAN: Record<number, string> = { 2: "md:col-span-2", 3: "md:col-span-3", 4: "md:col-span-4", 6: "md:col-span-6" };

/** Lays rooms like a wall: no gaps, and upright photographs go to the narrow places. */
function lay(projects: Project[]) {
  const queue = [...projects];
  const wall: { room: Project; span: number }[] = [];
  for (let r = 0; queue.length; r += 1) {
    let spans = ROWS[r % ROWS.length];
    if (queue.length === 1) spans = [6];
    for (const span of spans) {
      const fits = queue.slice(0, 4).findIndex((p) => (span === 2 ? ratio(p) < 1.1 : ratio(p) > 1.1));
      wall.push({ room: queue.splice(Math.max(fits, 0), 1)[0], span });
    }
  }
  return wall;
}

export function WorkGallery({ projects, categories, details }: { projects: Project[]; categories: Category[]; details: Detail[] }) {
  const room = useRoom();
  const choose = (value: string) => {
    window.history.replaceState(window.history.state, "", value ? `?room=${value}` : window.location.pathname);
    window.dispatchEvent(new Event(CHANGE));
  };
  const used = categories
    .map((c) => ({ ...c, count: projects.filter((p) => p.category_id === c.id).length }))
    .filter((c) => c.count > 0);
  const wall = useMemo(() => {
    const category = categories.find((c) => c.slug === room);
    return lay(category ? projects.filter((p) => p.category_id === category.id) : projects);
  }, [projects, categories, room]);

  return (
    <>
      <div role="group" aria-label="Filter by room" className="snap-row flex overflow-x-auto border-y border-ink/15 bg-mist">
        {[{ slug: "", name: "Everything", count: projects.length }, ...used].map((c) => (
          <button
            key={c.slug}
            type="button"
            aria-pressed={room === c.slug}
            onClick={() => choose(c.slug)}
            className="shrink-0 border-r border-ink/15 px-5 py-4 whitespace-nowrap hover:bg-steel aria-pressed:bg-ink aria-pressed:text-white lg:px-7"
          >
            {c.name} {c.count}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {wall.length} {wall.length === 1 ? "room" : "rooms"} shown
      </p>
      {wall.length === 0 && <p className="page py-20 text-[1.25rem]">No rooms here yet.</p>}
      <div key={room} className="grid md:grid-cols-6">
        {wall.map(({ room: project, span }, i) => (
          <RoomTile
            key={project.id}
            room={project}
            categories={categories}
            heading="h2"
            priority={i === 0}
            sizes={`(min-width: 48rem) ${Math.round((span / 6) * 100)}vw, 130vw`}
            className={`${span === 2 ? "aspect-[3/4]" : "aspect-[4/3]"} md:aspect-auto ${span === 6 ? "md:h-[50vw]" : "md:h-[44vw]"} ${SPAN[span]}`}
          />
        ))}
      </div>

      {!room && details.length > 0 && (
        <section aria-labelledby="details-title">
          <h2 id="details-title" className="ruled page display pt-20 pb-10 text-[clamp(2.75rem,6.4vw,7rem)] md:pt-32 md:pb-16">
            Up close
          </h2>
          <ul className="grid grid-cols-2 md:grid-cols-4">
            {details.map((detail) => (
              <li key={detail.id} className="relative aspect-square overflow-hidden">
                <Picture photo={detail.image} sizes="(min-width: 48rem) 25vw, 50vw" />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}
