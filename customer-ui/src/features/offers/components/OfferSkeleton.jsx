import { Skeleton } from "@/components/ui/skeleton";

export default function OfferSkeleton() {
  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <Skeleton className="h-40 rounded-3xl" />

      <div className="grid grid-cols-1 gap-8 xl:grid-cols-12">
        <div className="space-y-6 xl:col-span-3">
          <Skeleton className="h-[340px] rounded-3xl" />
          <Skeleton className="h-[360px] rounded-3xl" />
        </div>

        <div className="space-y-6 xl:col-span-6">
          <Skeleton className="h-[520px] rounded-3xl" />
        </div>

        <div className="space-y-6 xl:col-span-3">
          <Skeleton className="h-[220px] rounded-3xl" />
          <Skeleton className="h-[220px] rounded-3xl" />
          <Skeleton className="h-[220px] rounded-3xl" />
        </div>
      </div>
    </div>
  );
}
