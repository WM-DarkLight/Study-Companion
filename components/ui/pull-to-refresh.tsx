"use client"

import type React from "react"
import { useState, useRef, useCallback } from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { RefreshCw } from "lucide-react"

interface PullToRefreshProps {
  onRefresh: () => Promise<void>
  children: React.ReactNode
  threshold?: number
}

export function PullToRefresh({ onRefresh, children, threshold = 80 }: PullToRefreshProps) {
  const [pullDistance, setPullDistance] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [canRefresh, setCanRefresh] = useState(false)
  const startY = useRef(0)
  const haptics = useHaptics()

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    if (window.scrollY === 0) {
      startY.current = e.touches[0].clientY
    }
  }, [])

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (window.scrollY > 0 || isRefreshing) return

      const currentY = e.touches[0].clientY
      const distance = Math.max(0, (currentY - startY.current) * 0.5)

      if (distance > 0) {
        e.preventDefault()
        setPullDistance(distance)

        if (distance >= threshold && !canRefresh) {
          setCanRefresh(true)
          if (haptics.isSupported) {
            haptics.medium()
          }
        } else if (distance < threshold && canRefresh) {
          setCanRefresh(false)
        }
      }
    },
    [threshold, canRefresh, isRefreshing, haptics],
  )

  const handleTouchEnd = useCallback(async () => {
    if (canRefresh && !isRefreshing) {
      setIsRefreshing(true)
      if (haptics.isSupported) {
        haptics.success()
      }
      try {
        await onRefresh()
      } finally {
        setIsRefreshing(false)
        setPullDistance(0)
        setCanRefresh(false)
      }
    } else {
      setPullDistance(0)
      setCanRefresh(false)
    }
  }, [canRefresh, isRefreshing, onRefresh, haptics])

  return (
    <div onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd} className="relative">
      {/* Pull indicator */}
      <div
        className="absolute top-0 left-0 right-0 flex items-center justify-center transition-all duration-200 ease-out"
        style={{
          height: Math.min(pullDistance, threshold + 20),
          transform: `translateY(-${Math.min(pullDistance, threshold + 20)}px)`,
        }}
      >
        <div
          className={`flex items-center space-x-2 px-4 py-2 rounded-full transition-all duration-200 ${
            canRefresh ? "bg-green-500/20 border-green-400" : "bg-cyan-500/20 border-cyan-400"
          } border backdrop-blur-sm`}
        >
          <RefreshCw
            className={`h-4 w-4 transition-all duration-200 ${
              isRefreshing ? "animate-spin text-green-400" : canRefresh ? "text-green-400" : "text-cyan-400"
            }`}
          />
          <span className="text-sm font-medium text-white">
            {isRefreshing ? "Refreshing..." : canRefresh ? "Release to refresh" : "Pull to refresh"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className="transition-transform duration-200 ease-out"
        style={{ transform: `translateY(${Math.min(pullDistance, threshold + 20)}px)` }}
      >
        {children}
      </div>
    </div>
  )
}
