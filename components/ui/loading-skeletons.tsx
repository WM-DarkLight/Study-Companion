"use client"

import { LCARSSkeleton, Skeleton } from "@/components/ui/skeleton"

export function SubjectsSkeleton() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-5 w-20 mb-1" />
          <Skeleton className="h-0.5 w-16" />
        </div>
        <Skeleton className="h-6 w-12" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <LCARSSkeleton key={i} className="p-2 animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Skeleton className="h-4 w-24 mb-1" />
                  <div className="flex items-center gap-1">
                    <Skeleton className="h-3 w-8" />
                    <Skeleton className="h-3 w-6" />
                  </div>
                </div>
                <div className="flex gap-1">
                  <Skeleton className="h-3 w-3" />
                  <Skeleton className="h-3 w-3" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1">
                <div className="text-center">
                  <Skeleton className="h-3 w-12 mx-auto mb-1" />
                  <Skeleton className="h-5 w-8 mx-auto" />
                </div>
                <div className="text-center">
                  <Skeleton className="h-3 w-12 mx-auto mb-1" />
                  <Skeleton className="h-5 w-8 mx-auto" />
                </div>
              </div>

              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-1 w-full" />
            </div>
          </LCARSSkeleton>
        ))}
      </div>
    </div>
  )
}

export function TodosSkeleton() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-5 w-16 mb-1" />
          <Skeleton className="h-0.5 w-12" />
        </div>
        <Skeleton className="h-6 w-12" />
      </div>

      <LCARSSkeleton className="p-2">
        <div className="grid grid-cols-4 gap-2">
          <Skeleton className="h-7 w-full" />
          <Skeleton className="h-7 w-full" />
          <Skeleton className="h-7 w-full" />
          <Skeleton className="h-7 w-full" />
        </div>
      </LCARSSkeleton>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <LCARSSkeleton key={i} className="p-2 animate-fade-in" style={{ animationDelay: `${i * 0.15}s` }}>
            <div className="flex items-start gap-2">
              <Skeleton className="h-3 w-3 mt-0.5" />
              <div className="flex-1 space-y-1">
                <div className="flex items-start justify-between">
                  <Skeleton className="h-4 w-32" />
                  <div className="flex gap-1">
                    <Skeleton className="h-3 w-3" />
                    <Skeleton className="h-3 w-3" />
                  </div>
                </div>
                <Skeleton className="h-3 w-24" />
                <div className="flex gap-1">
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-10" />
                </div>
              </div>
            </div>
          </LCARSSkeleton>
        ))}
      </div>
    </div>
  )
}

export function GoalsSkeleton() {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <Skeleton className="h-5 w-16 mb-1" />
          <Skeleton className="h-0.5 w-12" />
        </div>
        <Skeleton className="h-6 w-12" />
      </div>

      <LCARSSkeleton className="p-2">
        <div className="flex items-center gap-2">
          <Skeleton className="h-3 w-12" />
          <div className="flex gap-1">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-5 w-16" />
            ))}
          </div>
        </div>
      </LCARSSkeleton>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {Array.from({ length: 6 }).map((_, i) => (
          <LCARSSkeleton key={i} className="p-2 animate-fade-in" style={{ animationDelay: `${i * 0.12}s` }}>
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <Skeleton className="h-4 w-28 mb-1" />
                  <div className="flex items-center gap-1">
                    <Skeleton className="h-3 w-12" />
                    <Skeleton className="h-3 w-3" />
                  </div>
                </div>
                <div className="flex gap-1">
                  <Skeleton className="h-3 w-3" />
                  <Skeleton className="h-3 w-3" />
                </div>
              </div>
              <Skeleton className="h-3 w-20" />
              <div className="space-y-1">
                <Skeleton className="h-2 w-full" />
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-8" />
                </div>
              </div>
              <Skeleton className="h-3 w-24" />
            </div>
          </LCARSSkeleton>
        ))}
      </div>
    </div>
  )
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-1 w-64" />
        <Skeleton className="h-4 w-32 mt-2" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <LCARSSkeleton key={i} className="p-4 animate-slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <div className="flex items-center gap-3">
              <Skeleton className="h-8 w-8" />
              <div>
                <Skeleton className="h-6 w-8 mb-1" />
                <Skeleton className="h-3 w-16" />
              </div>
            </div>
          </LCARSSkeleton>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <LCARSSkeleton className="p-6 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <Skeleton className="h-6 w-6" />
              <Skeleton className="h-6 w-32" />
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="p-4 bg-gray-800/50 rounded-lg">
                <Skeleton className="h-4 w-40 mb-2" />
                <Skeleton className="h-3 w-32 mb-3" />
                <div className="flex gap-2">
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            ))}
          </div>
        </LCARSSkeleton>

        <LCARSSkeleton className="p-6 animate-slide-up" style={{ animationDelay: "0.5s" }}>
          <div className="space-y-4">
            <div className="flex items-center gap-3 mb-6">
              <Skeleton className="h-6 w-6" />
              <Skeleton className="h-6 w-32" />
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="p-4 bg-gray-800/50 rounded-lg">
                <div className="flex justify-between mb-3">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-12" />
                </div>
                <Skeleton className="h-2 w-full mb-2" />
                <Skeleton className="h-3 w-24" />
              </div>
            ))}
          </div>
        </LCARSSkeleton>
      </div>
    </div>
  )
}
