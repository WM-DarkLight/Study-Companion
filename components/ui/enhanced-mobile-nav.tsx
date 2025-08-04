"use client"

import { useApp } from "@/contexts/app-context"
import { useHaptics } from "@/hooks/use-haptics"
import { cn } from "@/lib/utils"
import { LayoutDashboard, BookOpen, CheckSquare, Target, BarChart3, Timer } from "lucide-react"

export function EnhancedMobileNav() {
  const { state, dispatch } = useApp()
  const { activeView, subjects, todos, goals } = state
  const haptics = useHaptics()

  const navigationItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      color: "#00ffff",
      count: null,
    },
    {
      id: "subjects",
      label: "Subjects",
      icon: BookOpen,
      color: "#00ffff",
      count: subjects.length,
    },
    {
      id: "todos",
      label: "Tasks",
      icon: CheckSquare,
      color: "#ff1493",
      count: todos.filter((t) => !t.completed).length,
    },
    {
      id: "goals",
      label: "Goals",
      icon: Target,
      color: "#9932cc",
      count: goals.filter((g) => !g.completed).length,
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
      color: "#0080ff",
      count: null,
    },
    {
      id: "timer",
      label: "Timer",
      icon: Timer,
      color: "#ff4444",
      count: null,
    },
  ]

  const handleNavigation = (itemId: string) => {
    if (haptics.isSupported) {
      haptics.medium()
    }
    dispatch({ type: "SET_ACTIVE_VIEW", payload: itemId as any })
  }

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-xl border-t border-cyan-400/30">
      <div className="flex items-center justify-around px-2 py-3 pb-safe">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id

          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.id)}
              className={cn(
                "relative flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 ease-out min-w-0 flex-1",
                isActive ? "scale-110 -translate-y-1" : "hover:scale-105 active:scale-95",
              )}
            >
              {/* Background glow for active item */}
              {isActive && (
                <div
                  className="absolute inset-0 rounded-xl opacity-20 animate-pulse"
                  style={{ backgroundColor: item.color }}
                />
              )}

              {/* Icon container */}
              <div className="relative">
                <Icon
                  className={cn("h-6 w-6 transition-all duration-300", isActive ? "text-white" : "text-gray-400")}
                  style={isActive ? { color: item.color } : {}}
                />

                {/* Badge */}
                {item.count !== null && item.count > 0 && (
                  <div
                    className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full text-xs font-bold flex items-center justify-center text-black animate-bounce"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.count > 99 ? "99+" : item.count}
                  </div>
                )}
              </div>

              {/* Label */}
              <span
                className={cn(
                  "text-xs font-medium mt-1 transition-all duration-300 truncate max-w-full",
                  isActive ? "text-white" : "text-gray-400",
                )}
                style={isActive ? { color: item.color } : {}}
              >
                {item.label}
              </span>

              {/* Active indicator */}
              {isActive && (
                <div
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full animate-pulse"
                  style={{ backgroundColor: item.color }}
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}
