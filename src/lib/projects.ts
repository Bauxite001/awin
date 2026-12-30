import type { Category, Project } from "./types";

export const categoryOf = (project: Project, categories: Category[]) =>
  categories.find((c) => c.id === project.category_id);

/** "Kitchen, demonstration project" under a photograph. */
export function captionOf(project: Project, categories: Category[]) {
  const category = categoryOf(project, categories);
  const name = category?.singular || category?.name;
  if (!project.is_demo) return name ?? "";
  return name ? `${name}, demonstration project` : "Demonstration project";
}
