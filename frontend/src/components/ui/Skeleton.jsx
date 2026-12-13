export function Skeleton({ className = "" }) {
  return (
    <div aria-hidden="true" className={`rounded-lg bg-slate-800 ${className}`} />
  );
}

export function SkeletonRegion({ label, children, className = "" }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className="space-y-6 motion-safe:animate-pulse">
        {children}
      </div>
    </div>
  );
}
