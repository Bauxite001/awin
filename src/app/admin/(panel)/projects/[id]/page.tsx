import { randomUUID } from "node:crypto";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { adminRows } from "@/lib/admin-rows";
import type { Category, Project } from "@/lib/types";

export default async function ProjectEditPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const isNew = id === "new";
  const [projects, categories] = await Promise.all([
    adminRows<Project>("projects"),
    adminRows<Category>("categories"),
  ]);
  const blank: Project = {
    id: randomUUID(), slug: "", title: "", category_id: null, anchor: "", anchor_note: "", anchor_x: 50, anchor_y: 50, summary: "", notes: "", images: [],
    featured: false, published: false, is_demo: false, sort: projects.length + 1,
  };
  const project = isNew ? blank : projects.find((p) => p.id === id);
  if (!project) notFound();
  return <ProjectForm key={isNew ? "new" : id} {...{ project, isNew, categories }} />;
}
