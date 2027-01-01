export default function ProjectDetailLoading() {
  return (
    <div
      className="container mx-auto max-w-6xl px-4 py-10 md:py-14"
      aria-busy="true"
      aria-label="Loading project details"
    >
      <div className="grid gap-8 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-10">
        <div className="space-y-4 rounded-2xl border border-border/80 bg-muted/40 p-6">
          <div className="h-3 w-28 animate-pulse rounded bg-muted" />
          <div className="h-8 w-3/4 animate-pulse rounded-lg bg-muted" />
          <div className="h-16 w-full animate-pulse rounded-lg bg-muted/70" />
          <div className="flex gap-2">
            <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
            <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
          </div>
          <div className="h-9 w-full animate-pulse rounded-lg bg-muted" />
        </div>

        <div className="space-y-8">
          <div className="aspect-video w-full animate-pulse rounded-2xl bg-muted" />
          <div className="grid gap-5 md:grid-cols-2">
            <div className="h-32 animate-pulse rounded-xl bg-muted/70" />
            <div className="h-32 animate-pulse rounded-xl bg-muted/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
