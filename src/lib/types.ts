/** A photograph with its description, size and focal point (0 to 100). */
export type Photo = {
  /** "/demo/…" for files in /public, otherwise a path inside the Supabase "media" bucket. */
  path: string;
  alt: string;
  width: number;
  height: number;
  /** The point that stays visible when the photograph is cropped, for example on phones. */
  fx: number;
  fy: number;
};

/** A photograph inside a project. The label names what it shows: Light, Walls, Texture… */
export type ProjectPhoto = Photo & { label: string; note: string };

export type Category = { id: string; slug: string; name: string; /** Used under photographs: "Living room". */ singular: string; sort: number };

export type Project = {
  id: string;
  slug: string;
  title: string;
  category_id: string | null;
  /** The one thing the room is built around, for example "The dark wall". */
  anchor: string;
  anchor_note: string;
  /** Where the plumb line lands on the cover photograph, in percent. */
  anchor_x: number;
  anchor_y: number;
  summary: string;
  notes: string;
  /** The first photograph is the cover. */
  images: ProjectPhoto[];
  featured: boolean;
  published: boolean;
  /** Demonstration projects are labelled as such everywhere on the website. */
  is_demo: boolean;
  sort: number;
};

export type Service = { id: string; title: string; description: string; image: Photo | null; published: boolean; sort: number };
export type Detail = { id: string; title: string; image: Photo | null; published: boolean; sort: number };
export type Testimonial = { id: string; quote: string; name: string; context: string; published: boolean; sort: number };
export type BeforeAfter = {
  id: string;
  title: string;
  project_id: string | null;
  before_image: Photo | null;
  after_image: Photo | null;
  published: boolean;
  sort: number;
};

export type Settings = {
  hero_heading: string;
  hero_line: string;
  intro: string;
  intro_note: string;
  anchor_heading: string;
  work_heading: string;
  services_heading: string;
  start_heading: string;
  step_one_title: string;
  step_one_text: string;
  step_two_title: string;
  step_two_text: string;
  step_three_title: string;
  step_three_text: string;
  contact_heading: string;
  contact_text: string;
  contact_image: Photo | null;
  whatsapp: string;
  whatsapp_message: string;
  email: string;
  address: string;
  instagram: string;
};

export type SiteContent = {
  settings: Settings;
  categories: Category[];
  projects: Project[];
  services: Service[];
  details: Detail[];
  testimonials: Testimonial[];
  before_after: BeforeAfter[];
};
