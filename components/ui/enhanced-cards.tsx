"use client"

import type React from "react"
import { useState } from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { useGesture } from "@/hooks/use-gesture"
import { cn } from "@/lib/utils"
import { MoreVertical, Edit, Trash2, Star, Archive } from "lucide-react"

interface EnhancedCardProps {
  children: React.ReactNode
  onEdit?: () => void
  onDelete?: () => void
  onFavorite?: () => void
  onArchive?: () => void
  isFavorite?: boolean
  isArchived?: boolean
  className?: string
  borderColor?: string
  swipeActions?: boolean
}

export function EnhancedCard({
  children,
  onEdit,
  onDelete,
  onFavorite,
  onArchive,
  isFavorite = false,
  isArchived = false,
  className,
  borderColor = "#00ffff",
  swipeActions = true,
}: EnhancedCardProps) {
  const [showActions, setShowActions] = useState(false)
  const [swipeOffset, setSwipeOffset] = useState(0)
  const haptics = useHaptics()

  const gesture = useGesture({
    onSwipeLeft: () => {
      if (swipeActions && onDelete) {
        setSwipeOffset(-80)
        if (haptics.isSupported) {
          haptics.warning()
        }
      }
    },
    onSwipeRight: () => {
      if (swipeActions && onEdit) {
        setSwipeOffset(80)
        if (haptics.isSupported) {
          haptics.medium()
        }
      }
    },
    onLongPress: () => {
      setShowActions(true)
      if (haptics.isSupported) {
        haptics.heavy()
      }
    },
  })

  const resetSwipe = () => {
    setSwipeOffset(0)
  }

  const handleAction = (
    action: () => void,
    hapticPattern: "light" | "medium" | "heavy" | "warning" | "error" = "medium",
  ) => {
    if (haptics.isSupported) {
      haptics.trigger({ pattern: hapticPattern })
    }
    action()
    setShowActions(false)
    resetSwipe()
  }

  return (
    <div className="relative overflow-hidden">
      {/* Swipe Actions Background */}
      {swipeActions && (
        <>
          {/* Left swipe (Edit) */}
          <div
            className={cn(
              "absolute inset-y-0 left-0 flex items-center justify-start pl-4 bg-blue-500/20 transition-all duration-300",
              swipeOffset > 0 ? "opacity-100" : "opacity-0",
            )}
            style={{ width: Math.max(0, swipeOffset) }}
          >
            <Edit className="h-5 w-5 text-blue-400" />
          </div>

          {/* Right swipe (Delete) */}
          <div
            className={cn(
              "absolute inset-y-0 right-0 flex items-center justify-end pr-4 bg-red-500/20 transition-all duration-300",
              swipeOffset < 0 ? "opacity-100" : "opacity-0",
            )}
            style={{ width: Math.max(0, -swipeOffset) }}
          >
            <Trash2 className="h-5 w-5 text-red-400" />
          </div>
        </>
      )}

      {/* Main Card */}
      <div
        className={cn(
          "lcars-card border transition-all duration-300 ease-out relative bg-gradient-to-br from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700",
          className,
        )}
        style={{
          borderColor,
          transform: `translateX(${swipeOffset}px)`,
        }}
        {...gesture}
        onTouchEnd={resetSwipe}
      >
        {/* Favorite indicator */}
        {isFavorite && (
          <div className="absolute top-2 right-2 z-10">
            <Star className="h-4 w-4 text-yellow-400 fill-current" />
          </div>
        )}

        {/* Archive indicator */}
        {isArchived && (
          <div className="absolute top-2 left-2 z-10">
            <Archive className="h-4 w-4 text-gray-400" />
          </div>
        )}

        {/* Actions menu button */}
        {(onEdit || onDelete || onFavorite || onArchive) && (
          <button
            onClick={() => setShowActions(!showActions)}
            className="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-700/50 transition-colors z-10"
          >
            <MoreVertical className="h-4 w-4 text-gray-400" />
          </button>
        )}

        {children}

        {/* Actions overlay */}
        {showActions && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-20">
            <div className="flex space-x-4">
              {onEdit && (
                <button
                  onClick={() => handleAction(onEdit)}
                  className="p-3 bg-blue-500/20 rounded-full border border-blue-400 hover:bg-blue-500/30 transition-colors"
                >
                  <Edit className="h-5 w-5 text-blue-400" />
                </button>
              )}

              {onFavorite && (
                <button
                  onClick={() => handleAction(onFavorite)}
                  className="p-3 bg-yellow-500/20 rounded-full border border-yellow-400 hover:bg-yellow-500/30 transition-colors"
                >
                  <Star className={cn("h-5 w-5 text-yellow-400", isFavorite && "fill-current")} />
                </button>
              )}

              {onArchive && (
                <button
                  onClick={() => handleAction(onArchive)}
                  className="p-3 bg-gray-500/20 rounded-full border border-gray-400 hover:bg-gray-500/30 transition-colors"
                >
                  <Archive className="h-5 w-5 text-gray-400" />
                </button>
              )}

              {onDelete && (
                <button
                  onClick={() => handleAction(onDelete, "error")}
                  className="p-3 bg-red-500/20 rounded-full border border-red-400 hover:bg-red-500/30 transition-colors"
                >
                  <Trash2 className="h-5 w-5 text-red-400" />
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
