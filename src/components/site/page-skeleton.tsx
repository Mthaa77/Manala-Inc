export function PageSkeleton() {
  return (
    <div className="min-h-screen bg-ivory pt-28 pb-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Hero skeleton */}
        <div className="mb-16">
          <div className="h-3 w-32 bg-ivory-warm rounded-full animate-pulse mb-6" />
          <div className="h-12 md:h-16 w-3/4 bg-ivory-warm rounded-lg animate-pulse mb-4" />
          <div className="h-12 md:h-16 w-1/2 bg-ivory-warm rounded-lg animate-pulse mb-8" />
          <div className="h-5 w-2/3 bg-ivory-warm rounded animate-pulse mb-3" />
          <div className="h-5 w-1/2 bg-ivory-warm rounded animate-pulse" />
        </div>

        {/* Cards skeleton */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="p-8 rounded-2xl border border-border bg-card"
            >
              <div className="h-14 w-14 rounded-xl bg-ivory-warm animate-pulse mb-6" />
              <div className="h-6 w-3/4 bg-ivory-warm rounded animate-pulse mb-3" />
              <div className="h-4 w-full bg-ivory-warm rounded animate-pulse mb-2" />
              <div className="h-4 w-5/6 bg-ivory-warm rounded animate-pulse mb-6" />
              <div className="h-4 w-24 bg-ivory-warm rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
