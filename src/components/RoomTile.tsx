import { captionOf } from "@/lib/projects";
import type { Category, Project } from "@/lib/types";
import { WallLink } from "./Motion";
import { Picture } from "./Picture";
import { Reveal } from "./Reveal";

/** A photograph that fills its place in the wall grid, with its name on a plate in the corner. */
export function RoomTile({
  room,
  categories,
  className = "",
  sizes,
  priority = false,
  heading = "h3",
}: {
  room: Project;
  categories: Category[];
  className?: string;
  sizes: string;
  priority?: boolean;
  heading?: "h2" | "h3";
}) {
  const Heading = heading;
  return (
    <WallLink href={`/work/${room.slug}`} className={`group relative block overflow-hidden ${className}`}>
      <Reveal className="absolute inset-0">
        <Picture photo={room.images[0]} sizes={sizes} priority={priority} className="transition-[scale] duration-[1.2s] ease-wall group-hover:scale-[1.04]" />
      </Reveal>
      <span className="absolute bottom-0 left-0 block max-w-[92%] bg-mist px-4 py-3 transition-colors duration-300 group-hover:bg-pepper group-hover:text-white group-focus-visible:bg-pepper group-focus-visible:text-white">
        <Heading className="display text-[1.375rem]">{room.title}</Heading>
        <span className="block text-[0.9375rem]">{captionOf(room, categories)}</span>
      </span>
    </WallLink>
  );
}
