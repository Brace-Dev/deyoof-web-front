"use client";

import { Skeleton } from "@/components/ui/skeleton";

export function BalanceTableSkeleton() {
  return (
    <div className="rounded-md border">
      <div className="border-b p-4">
        <div className="flex justify-between">
          <Skeleton className="h-6 w-40" />
          <Skeleton className="h-6 w-24" />
          <Skeleton className="h-6 w-32" />
        </div>
      </div>
      {[...Array(5)].map((_, i) => (
        <div key={i} className="border-b p-4 last:border-b-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-3 w-24" />
              </div>
            </div>
            <Skeleton className="h-4 w-20" />
            <Skeleton className="h-4 w-28" />
          </div>
        </div>
      ))}
      <div className="p-4 flex justify-between items-center">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-32" />
      </div>
    </div>
  );
}

export function CurrentBalanceSkeleton() {
  return (
    <div className="bg-white rounded-lg border-black/20 shadow-sm border p-6 flex flex-col items-center justify-center space-y-4">
      <Skeleton className="h-20 w-20 rounded-full" />
      <div className="text-center space-y-2">
        <Skeleton className="h-4 w-24 mx-auto" />
        <Skeleton className="h-8 w-32 mx-auto" />
      </div>
    </div>
  );
}
