import { useLocation } from "react-router-dom";
import { Skeleton, SkeletonRegion } from "./Skeleton";

function Heading() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-3 w-28" />
      <Skeleton className="h-11 w-3/5 max-w-72" />
      <Skeleton className="h-5 w-full max-w-lg" />
    </div>
  );
}

function CardGrid({ count, className, cardClassName }) {
  return (
    <div className={`grid gap-4 ${className}`}>
      {Array.from({ length: count }, (_, index) => (
        <div
          key={index}
          className={`space-y-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 ${cardClassName}`}
        >
          <Skeleton className="h-4 w-24 max-w-full" />
          <Skeleton className="h-7 w-2/3 max-w-32" />
        </div>
      ))}
    </div>
  );
}

export function DashboardSkeleton() {
  return (
    <SkeletonRegion label="Loading dashboard">
      <Heading />
      <CardGrid count={4} className="md:grid-cols-2 xl:grid-cols-4" cardClassName="min-h-28" />
      <Skeleton className="h-64 w-full" />
      <Skeleton className="h-56 w-full" />
    </SkeletonRegion>
  );
}

export function DietSkeleton() {
  return (
    <SkeletonRegion label="Loading nutrition tracker">
      <Heading />
      <CardGrid count={4} className="sm:grid-cols-2 xl:grid-cols-4" cardClassName="min-h-24" />
      <Skeleton className="h-52 w-full" />
      <Skeleton className="h-24 w-full" />
    </SkeletonRegion>
  );
}

export function HistorySkeleton() {
  return (
    <SkeletonRegion label="Loading workout history">
      <Heading />
      <div className="grid gap-4 lg:grid-cols-3">
        <Skeleton className="h-24 lg:col-span-2" />
        <Skeleton className="h-24" />
      </div>
      <CardGrid count={3} className="md:grid-cols-2 xl:grid-cols-3" cardClassName="min-h-36" />
    </SkeletonRegion>
  );
}

export function TrainerSkeleton() {
  return (
    <SkeletonRegion label="Loading AI trainer">
      <Heading />
      <div className="grid gap-5 lg:grid-cols-[1.4fr_0.8fr]">
        <Skeleton className="h-80 lg:h-[460px]" />
        <CardGrid count={2} cardClassName="min-h-36" />
      </div>
    </SkeletonRegion>
  );
}

export function AppRouteSkeleton() {
  const { pathname } = useLocation();
  switch (pathname) {
    case "/dashboard":
      return <DashboardSkeleton />;
    case "/diet":
      return <DietSkeleton />;
    case "/workout-history":
      return <HistorySkeleton />;
    case "/ai-trainer":
      return <TrainerSkeleton />;
    default:
      return (
        <SkeletonRegion label="Loading page">
          <Heading />
          <CardGrid count={3} className="md:grid-cols-2 xl:grid-cols-3" cardClassName="min-h-36" />
        </SkeletonRegion>
      );
  }
}

export function PublicRouteSkeleton() {
  const { pathname } = useLocation();

  if (pathname === "/login" || pathname === "/register") {
    return (
      <main className="grid min-h-screen place-items-center bg-slate-950 px-6">
        <SkeletonRegion
          label={pathname === "/login" ? "Loading login" : "Loading signup"}
          className="w-full max-w-md rounded-lg border border-slate-800 bg-slate-900 p-6"
        >
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-12 w-full" />
          <Skeleton className="h-12 w-full" />
          {pathname === "/register" && <Skeleton className="h-12 w-full" />}
          <Skeleton className="h-10 w-full" />
        </SkeletonRegion>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16">
      <SkeletonRegion label="Loading home" className="mx-auto max-w-6xl">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <Heading />
          <Skeleton className="aspect-video w-full" />
        </div>
        <CardGrid count={4} className="sm:grid-cols-2 lg:grid-cols-4" cardClassName="min-h-28" />
      </SkeletonRegion>
    </main>
  );
}
