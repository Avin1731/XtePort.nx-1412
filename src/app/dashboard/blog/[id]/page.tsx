import { db } from "@/lib/db";
import { posts, projects } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import EditPostForm from "@/components/dashboard/edit-form";

export default async function EditPostPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;

  const [post, allProjects] = await Promise.all([
    db.query.posts.findFirst({
      where: eq(posts.id, id),
    }),
    db
      .select({ id: projects.id, title: projects.title })
      .from(projects)
      .orderBy(desc(projects.sortDate)),
  ]);

  if (!post) {
    redirect("/dashboard/blog");
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">Edit Post</h1>
        <p className="break-words text-sm text-muted-foreground">Updating: {post.title}</p>
      </div>
      <EditPostForm post={post} projects={allProjects} />
    </div>
  );
}