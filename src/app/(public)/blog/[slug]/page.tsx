import type { Metadata } from "next";
import { getPostBySlug, getLikeStatus } from "@/actions/blog";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, Eye, ChevronLeft, ExternalLink, FolderOpen } from "lucide-react";
import Link from "next/link";
import { GithubIcon } from "@/components/icons/brand-icons";
import { Button } from "@/components/ui/button";
import { PostCarousel } from "@/components/dashboard/PostCarousel"; 
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { auth } from "@/auth";
import { ViewCounter } from "@/components/dashboard/view-counter";
import { LikeButton } from "@/components/dashboard/like-button";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      publishedTime: new Date(post.createdAt).toISOString(),
      ...(post.images.length > 0 ? { images: [post.images[0]] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      ...(post.images.length > 0 ? { images: [post.images[0]] } : {}),
    },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const session = await auth();
  
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Ambil status Like user
  const { hasLiked, likesCount } = await getLikeStatus(post.id);

  return (
    <article className="container mx-auto px-4 py-10 max-w-4xl">
      {/* TRIGGER VIEW COUNT (Invisible & Smart Cookie Check) */}
      <ViewCounter slug={slug} />

      <div className="mb-6">
        <Link href="/blog">
          <Button variant="ghost" size="sm" className="-ml-4 text-muted-foreground">
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to Blog
          </Button>
        </Link>
      </div>

      <div className="space-y-4 mb-8">
        <div className="flex flex-wrap gap-2">
            {/* 👇 Loop tags jadi Link agar bisa difilter */}
            {post.tags?.split(',').map((tag, i) => (
                <Link key={i} href={`/blog?tag=${tag.trim()}`}>
                    <Badge variant="secondary" className="hover:bg-secondary/80 cursor-pointer transition-colors">
                        {tag.trim()}
                    </Badge>
                </Link>
            ))}
        </div>
        
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
            {post.title}
        </h1>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-8">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    <span>{post.viewCount} views</span>
                </div>
                <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{Math.max(1, Math.ceil(post.content.length / 1000))} min read</span>
                </div>
            </div>

            {/* LIKE BUTTON INTERAKTIF */}
            <LikeButton 
                postId={post.id} 
                initialLiked={hasLiked} 
                initialCount={likesCount} 
                isLoggedIn={!!session?.user} 
            />
        </div>
      </div>

      {/* CAROUSEL GALLERY */}
      {post.images.length > 0 && (
        <div className="mb-10">
            <PostCarousel images={post.images} aspectRatio="video" />
            <p className="text-center text-sm text-muted-foreground mt-2 italic">
                {post.images.length > 1 ? "Swipe or use arrows to see more photos" : "Article Cover"}
            </p>
        </div>
      )}

      {/* CONTENT BODY */}
      <div className="prose prose-lg dark:prose-invert max-w-none">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{post.content}</ReactMarkdown>
      </div>

      {post.project && (
        <section className="mt-12 rounded-2xl border bg-card p-6 shadow-sm">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary">
              <FolderOpen className="h-3.5 w-3.5" />
              Related Project
            </span>
            <Badge variant="secondary">{post.project.category}</Badge>
          </div>
          <h2 className="text-xl font-bold">{post.project.title}</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            {post.project.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {post.project.demoUrl && (
              <Button asChild size="sm">
                <Link
                  href={post.project.demoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  Live Demo <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            )}
            {(post.project.repos.length > 0
              ? post.project.repos
              : post.project.repoUrl
                ? [{ label: "Repository", url: post.project.repoUrl }]
                : []
            ).map((repo, idx) => (
              <Button
                key={`${post.project?.id}-repo-${idx}`}
                asChild
                variant="outline"
                size="sm"
              >
                <Link href={repo.url} target="_blank" rel="noreferrer noopener">
                  {repo.label} <GithubIcon className="ml-1.5 h-3.5 w-3.5" />
                </Link>
              </Button>
            ))}
          </div>
        </section>
      )}

    </article>
  );
}