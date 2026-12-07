import { desc } from "drizzle-orm";
import NewPostForm from "@/components/dashboard/new-post-form";
import { db } from "@/lib/db";
import { projects } from "@/db/schema";

export default async function NewPostPage() {
  const allProjects = await db
    .select({ id: projects.id, title: projects.title })
    .from(projects)
    .orderBy(desc(projects.sortDate));

  return <NewPostForm projects={allProjects} />;
}
