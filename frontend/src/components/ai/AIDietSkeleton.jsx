import { Skeleton, SkeletonRegion } from "../ui/Skeleton";

const AIDietSkeleton = () => {
  return (
    <SkeletonRegion label="Generating your diet plan">
      <div className="grid gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-32 rounded-2xl" />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {[1, 2, 3, 4].map((item) => (
          <Skeleton key={item} className="h-48 rounded-2xl" />
        ))}
      </div>
    </SkeletonRegion>
  );
};

export default AIDietSkeleton;
