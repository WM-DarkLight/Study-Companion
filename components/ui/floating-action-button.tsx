"use client"

import type React from "react"
import { useState } from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { cn } from "@/lib/utils"
import { Zap, Command } from "lucide-react"

interface FABAction {
  icon: React.ComponentType<{ className?: string }>
  label: string
  onClick: () => void
  color?: string
  hapticPattern?: "light" | "medium" | "heavy" | "success" | "warning"
}

interface FloatingActionButtonProps {
  actions: FABAction[]
  className?: string
}

export function FloatingActionButton({ actions, className }: FloatingActionButtonProps) {
  const [isOpen, setIsOpen] = useState(false)
  const haptics = useHaptics()

  const toggleFAB = () => {
    if (haptics.isSupported) {
      haptics.medium()
    }
    setIsOpen(!isOpen)
  }

  const handleAction = (action: FABAction) => {
    if (haptics.isSupported) {
      haptics.trigger({ pattern: action.hapticPattern || "medium" })
    }
    action.onClick()
    setIsOpen(false)
  }

  return (
    <div className={cn("fixed bottom-24 right-4 z-40 md:bottom-6", className)}>
      {/* Action buttons */}
      <div className="flex flex-col-reverse items-end space-y-reverse space-y-3 mb-3">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <div
              key={index}
              className={cn(
                "flex items-center space-x-3 transition-all duration-300 ease-out",
                isOpen ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-4 scale-75 pointer-events-none",
              )}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <div className="bg-black/90 backdrop-blur-sm px-3 py-2 rounded-full border border-gray-600 text-white text-sm font-medium whitespace-nowrap shadow-lg">
                {action.label.replace(/\+/g, "")}
              </div>
              <button
                onClick={() => handleAction(action)}
                className="w-12 h-12 rounded-full shadow-xl transition-all duration-300 ease-out hover:scale-110 active:scale-95 flex items-center justify-center"
                style={{ backgroundColor: action.color || "#00ffff" }}
              >
                <Icon className="h-5 w-5 text-black" />
              </button>
            </div>
          )
        })}
      </div>

      {/* Main FAB */}
      <button
        onClick={toggleFAB}
        className="w-14 h-14 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full shadow-2xl transition-all duration-300 ease-out hover:scale-110 active:scale-95 flex items-center justify-center border-2 border-white/20"
      >
        <div className={cn("transition-transform duration-300", isOpen && "rotate-45")}>
          {isOpen ? <Command className="h-6 w-6 text-black" /> : <Zap className="h-6 w-6 text-black" />}
        </div>
      </button>
    </div>
  )
}
