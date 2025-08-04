"use client"

import type React from "react"

import { cn } from "@/lib/utils"

function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-md bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-shimmer",
        className,
      )}
      {...props}
    />
  )
}

function LCARSSkeleton({
  className,
  borderColor = "#00ffff",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { borderColor?: string }) {
  return (
    <div
      className={cn(
        "lcars-card border animate-pulse bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-[length:200%_100%] animate-shimmer",
        className,
      )}
      style={{ borderColor }}
      {...props}
    />
  )
}

export { Skeleton, LCARSSkeleton }
