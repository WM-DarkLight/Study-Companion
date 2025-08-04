"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { useGesture } from "@/hooks/use-gesture"
import { cn } from "@/lib/utils"
import { X } from "lucide-react"

interface BottomSheetProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  title?: string
  snapPoints?: number[]
  className?: string
}

export function BottomSheet({
  isOpen,
  onClose,
  children,
  title,
  snapPoints = [0.3, 0.6, 0.9],
  className,
}: BottomSheetProps) {
  const [currentSnap, setCurrentSnap] = useState(1)
  const haptics = useHaptics()

  const gesture = useGesture({
    onSwipeDown: () => {
      if (currentSnap > 0) {
        setCurrentSnap(currentSnap - 1)
        if (haptics.isSupported) {
          haptics.light()
        }
      } else {
        onClose()
      }
    },
    onSwipeUp: () => {
      if (currentSnap < snapPoints.length - 1) {
        setCurrentSnap(currentSnap + 1)
        if (haptics.isSupported) {
          haptics.light()
        }
      }
    },
  })

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Sheet */}
      <div
        className={cn(
          "absolute bottom-0 left-0 right-0 bg-gray-900 border-t-2 border-cyan-400 rounded-t-3xl transition-all duration-500 ease-out",
          className,
        )}
        style={{
          height: `${snapPoints[currentSnap] * 100}vh`,
          transform: isOpen ? "translateY(0)" : "translateY(100%)",
        }}
        {...gesture}
      >
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="w-12 h-1 bg-gray-600 rounded-full" />
        </div>

        {/* Header */}
        {title && (
          <div className="flex items-center justify-between px-6 py-3 border-b border-gray-700">
            <h2 className="text-lg font-bold text-cyan-400">{title}</h2>
            <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-800 transition-colors">
              <X className="h-5 w-5 text-gray-400" />
            </button>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">{children}</div>

        {/* Snap indicators */}
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col space-y-2">
          {snapPoints.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSnap(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all duration-200",
                index === currentSnap ? "bg-cyan-400 scale-125" : "bg-gray-600 hover:bg-gray-500",
              )}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
