import type { Service } from "@/lib/types";
import { Picture } from "./Picture";

/** Six cells of the wall grid. Pointing at one lowers its photograph behind the words. */
export function Services({ heading, services }: { heading: string; services: Service[] }) {
  return (
    <section aria-labelledby="services-title" className="bg-white">
      <h2 id="services-title" className="page display pt-20 pb-12 text-[clamp(2.75rem,6.4vw,7rem)] md:pt-32 md:pb-20">
        {heading}
      </h2>
      <ul className="grid border-t border-ink/15 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <li
            key={service.id}
            className="cell page relative flex min-h-44 flex-col justify-between gap-6 overflow-hidden border-r border-b border-ink/15 py-6 transition-colors duration-500 md:min-h-[21rem] md:py-8"
          >
            <span aria-hidden="true" className="cell-photo absolute inset-0">
              <Picture photo={service.image} sizes="(min-width: 64rem) 34vw, 50vw" alt="" />
              <span className="absolute inset-0 bg-[rgb(12_14_38/0.62)]" />
            </span>
            <h3 className="display relative text-[clamp(1.875rem,2.7vw,2.875rem)]">{service.title}</h3>
            <p className="relative max-w-[24em]">{service.description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
