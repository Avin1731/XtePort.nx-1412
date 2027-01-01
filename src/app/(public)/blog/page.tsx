import type { Metadata } from "next";
import { getPublishedPosts, getPublishedPostTags } from "@/actions/blog";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Calendar, Eye, ArrowRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import { PostCarousel } from "@/components/dashboard/PostCarousel"; 
import { Button } from "@/components/ui/button";
import { auth } from "@/auth"; 
import { LikeButton } from "@/components/dashboard/like-button"; 
import { FadeIn } from "@/components/animation/fade-in";
import { BlogTagSelect } from "@/components/blog/blog-tag-select";
import { ContentSearchForm } from "@/components/search/content-search-form";
import { getDictionary } from "@/lib/i18n";
import { getServerLocale } from "@/lib/i18n-server";
import { translateBatch } from "@/lib/translate";

export const metadata: Metadata = {
  title: "Blog",
  description: "Read technical articles, engineering notes, and tutorials on web development.",
  openGraph: {
    title: "Blog | A-1412",
    description: "Read technical articles, engineering notes, and tutorials on web development.",
    url: "/blog",
  },
};

function buildBlogHref({
  page,
  tag,
  q,
}: {
  page?: number;
  tag?: string;
  q?: string;
}) {
  const params = new URLSearchParams();

  if (page && page > 1) {
    params.set("page", String(page));
  }

  if (tag) {
    params.set("tag", tag);
  }

  if (q) {
    params.set("q", q);
  }

  const queryString = params.toString();

  return queryString ? `/blog?${queryString}` : "/blog";
}

export default async function BlogListPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; tag?: string; q?: string }>;
}) {
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const currentTag = params.tag?.trim();
  const currentQuery = params.q?.trim() ?? "";
  const limit = 6; 

  const [session, locale, allTags] = await Promise.all([
    auth(),
    getServerLocale(),
    getPublishedPostTags(),
  ]);
  const t = getDictionary(locale);

  const {
    data: rawPosts,
    metadata: pagination,
  } = await getPublishedPosts(currentPage, limit, currentTag, currentQuery || undefined);

  const translated = await translateBatch(
    rawPosts.flatMap((p) => [p.title, p.excerpt ?? "", p.tags ?? ""]),
    locale
  );
  let cursor = 0;
  const posts = rawPosts.map((p) => {
    const title = translated[cursor++] || p.title;
    const excerpt = translated[cursor++] || p.excerpt;
    const tags = translated[cursor++] || p.tags;
    return { ...p, title, excerpt, tags, rawTags: p.tags };
  });

  const activeFilters = [
    currentTag ? `tag "${currentTag}"` : null,
    currentQuery ? `keyword "${currentQuery}"` : null,
  ].filter(Boolean);

  const isFiltered = activeFilters.length > 0;

  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <FadeIn immediate>
      <div className="flex flex-col items-center text-center mb-12 space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">{t.blog.title}</h1>
        <p className="text-muted-foreground max-w-2xl text-lg">
          {t.blog.subtitle}
        </p>

        <div className="flex w-full max-w-3xl flex-col gap-2.5 rounded-xl border border-border/90 bg-card p-3 shadow-xs md:flex-row md:items-center">
          <ContentSearchForm
            actionPath="/blog"
            query={currentQuery}
            placeholder={t.blog.searchPlaceholder}
            hiddenParams={{ tag: currentTag }}
            clearHref={buildBlogHref({ tag: currentTag })}
            embedded
          />
          {allTags.length > 0 && (
            <>
              <div
                aria-hidden="true"
                className="hidden h-6 w-px shrink-0 bg-border md:block"
              />
              <div className="shrink-0">
                <BlogTagSelect
                  tags={allTags}
                  currentTag={currentTag}
                  currentQuery={currentQuery || undefined}
                  allLabel={t.blog.allTags}
                  ariaLabel={t.blog.filterByTag}
                />
              </div>
            </>
          )}
        </div>
        
        {isFiltered && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-4 animate-in fade-in zoom-in duration-300">
                <span className="text-sm text-muted-foreground">{t.blog.filteredBy}</span>

                {currentTag && (
                  <Badge variant="secondary" className="pl-3 pr-1 py-1 text-sm gap-2 hover:bg-secondary flex items-center">
                      #{currentTag}
                      <Link
                        href={buildBlogHref({ q: currentQuery || undefined })}
                        className="hover:text-destructive transition-colors p-1 rounded-full hover:bg-muted ml-1"
                      >
                          <X className="w-3 h-3" />
                      </Link>
                  </Badge>
                )}

                {currentQuery && (
                  <Badge variant="outline" className="pl-3 pr-1 py-1 text-sm gap-2 hover:bg-muted flex items-center">
                      <span>{`"${currentQuery}"`}</span>
                      <Link
                        href={buildBlogHref({ tag: currentTag })}
                        className="hover:text-destructive transition-colors p-1 rounded-full hover:bg-muted ml-1"
                      >
                          <X className="w-3 h-3" />
                      </Link>
                  </Badge>
                )}
            </div>
        )}
      </div>
      </FadeIn>

      {posts.length > 0 && (
        <div className="mb-6 text-sm text-muted-foreground">
          Showing {posts.length} of {pagination.totalItems} post{pagination.totalItems === 1 ? "" : "s"}
          {currentQuery ? ` for "${currentQuery}"` : ""}
          {currentTag ? ` in #${currentTag}` : ""}.
        </div>
      )}

      {posts.length === 0 ? (
        <FadeIn>
        <div className="text-center py-20 bg-muted/30 rounded-xl border border-dashed">
          <p className="text-muted-foreground text-lg">
            {isFiltered ? `No posts found for ${activeFilters.join(" and ")}.` : "No posts published yet."}
          </p>
          {isFiltered && (
             <Link href="/blog">
                <Button variant="link" className="mt-2 text-primary">Clear filter</Button>
             </Link>
          )}
        </div>
        </FadeIn>
      ) : (
        <FadeIn>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => {
            const likesCount = post.likes.length;
            const hasLiked = session?.user?.id 
                ? post.likes.some((like: { userId: string }) => like.userId === session.user.id)
                : false;
            
            const tagList = post.tags
              ? post.tags.split(",").map((tag) => tag.trim()).filter(Boolean)
              : [];
            const rawTagList = post.rawTags
              ? post.rawTags.split(",").map((tag) => tag.trim()).filter(Boolean)
              : [];
            const firstTag = tagList[0] ?? null;
            const rawFirstTag = rawTagList[0] ?? firstTag;
            const extraTagCount = tagList.length > 1 ? tagList.length - 1 : 0;

            return (
              <div 
                key={post.id} 
                className="flex flex-col bg-card border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                {/* 1. CAROUSEL AREA */}
                <div className="w-full">
                    {post.images.length > 0 ? (
                        <PostCarousel images={post.images} slug={post.slug} />
                    ) : (
                        <div className="aspect-video w-full bg-muted flex items-center justify-center text-muted-foreground">
                            No Image
                        </div>
                    )}
                </div>

                {/* 2. CONTENT AREA */}
                <div className="flex flex-col flex-1 p-6 relative">
                  {firstTag && rawFirstTag && (
                     <div className="-mt-9 mb-3 flex flex-wrap items-center gap-1.5">
                       <Link href={buildBlogHref({ tag: rawFirstTag, q: currentQuery || undefined })}>
                         <Badge className="shadow-sm cursor-pointer hover:bg-primary/90 transition-colors">
                           {firstTag}
                         </Badge>
                       </Link>
                       {extraTagCount > 0 && (
                         <Badge
                           variant="secondary"
                           className="shadow-sm text-[11px] tabular-nums"
                           title={tagList.slice(1).join(", ")}
                         >
                           +{extraTagCount}
                         </Badge>
                       )}
                     </div>
                  )}

                  {/* Metadata Row */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(post.createdAt).toLocaleDateString()}
                        </div>
                        <div className="flex items-center gap-1">
                            <Eye className="w-3 h-3" />
                            {post.viewCount}
                        </div>
                    </div>

                    <div className="transform scale-90 origin-right"> 
                        <LikeButton 
                            postId={post.id} 
                            initialLiked={hasLiked} 
                            initialCount={likesCount} 
                            isLoggedIn={!!session?.user}
                        />
                    </div>
                  </div>

                  <Link href={`/blog/${post.slug}`} className="group/title">
                      <h2 className="text-xl font-bold mb-2 line-clamp-2 group-hover/title:text-primary transition-colors">
                        {post.title}
                      </h2>
                  </Link>
                  
                  <p className="text-muted-foreground text-sm line-clamp-3 mb-4 flex-1">
                    {post.excerpt}
                  </p>

                  <Link href={`/blog/${post.slug}`} className="flex items-center text-primary text-sm font-medium mt-auto group/btn">
                    Read Article <ArrowRight className="w-4 h-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        </FadeIn>
      )}

        {/* PAGINATION (PRESERVE TAG + QUERY) */}
        {posts.length > 0 && (pagination.hasPrevPage || pagination.hasNextPage) && (
        <div className="flex justify-center gap-2 mt-12">
            <Link 
            href={buildBlogHref({
              page: pagination.currentPage - 1,
              tag: currentTag,
              q: currentQuery || undefined,
            })}
            className={!pagination.hasPrevPage ? "pointer-events-none" : ""}
            >
            <Button variant="outline" disabled={!pagination.hasPrevPage}>
                    <ChevronLeft className="w-4 h-4 mr-2" /> Previous
                </Button>
            </Link>
            
            <div className="flex items-center px-4 font-medium text-sm">
            Page {pagination.currentPage} of {pagination.totalPages}
            </div>

            <Link 
            href={buildBlogHref({
              page: pagination.currentPage + 1,
              tag: currentTag,
              q: currentQuery || undefined,
            })}
            className={!pagination.hasNextPage ? "pointer-events-none" : ""}
            >
            <Button variant="outline" disabled={!pagination.hasNextPage}>
                    Next <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
            </Link>
        </div>
      )}
    </div>
  );
}