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
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Edit Post</h1>
        <p className="text-muted-foreground">Updating: {post.title}</p>
      </div>
      <EditPostForm post={post} projects={allProjects} />
    </div>
  );
}