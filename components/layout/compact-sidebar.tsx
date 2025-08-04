"use client"

import { useApp } from "@/contexts/app-context"
import { useHaptics } from "@/hooks/use-haptics"
import { LayoutDashboard, BookOpen, CheckSquare, Target, BarChart3, Timer, Zap, Activity } from "lucide-react"

export function CompactSidebar() {
  const { state, dispatch } = useApp()
  const { activeView, subjects, todos, goals } = state
  const haptics = useHaptics()

  const navigationItems = [
    {
      id: "dashboard",
      label: "CMD",
      icon: LayoutDashboard,
      color: "#00ffff",
      count: null,
    },
    {
      id: "subjects",
      label: "SUB",
      icon: BookOpen,
      color: "#00ffff",
      count: subjects.length,
    },
    {
      id: "todos",
      label: "TSK",
      icon: CheckSquare,
      color: "#ff1493",
      count: todos.filter((t) => !t.completed).length,
    },
    {
      id: "goals",
      label: "GOL",
      icon: Target,
      color: "#9932cc",
      count: goals.filter((g) => !g.completed).length,
    },
    {
      id: "analytics",
      label: "ANA",
      icon: BarChart3,
      color: "#0080ff",
      count: null,
    },
    {
      id: "timer",
      label: "TMR",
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
    <div className="lcars-panel h-full bg-black border-r border-cyan-400 p-1.5 space-y-1.5 w-16">
      <div className="text-center mb-3">
        <Zap className="h-5 w-5 text-cyan-400 mx-auto mb-0.5" />
        <div className="text-xs text-cyan-400 font-bold">LCARS</div>
        <div className="w-full h-px bg-cyan-400 mt-0.5" />
      </div>

      <nav className="space-y-1">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id

          return (
            <div key={item.id} className="relative">
              <button
                onClick={() => handleNavigation(item.id)}
                onMouseEnter={() => haptics.isSupported && haptics.selection()}
                className={`w-full p-1.5 rounded transition-all duration-200 flex flex-col items-center gap-0.5 ${
                  isActive
                    ? "text-black font-bold scale-105"
                    : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white hover:scale-102"
                }`}
                style={isActive ? { backgroundColor: item.color } : {}}
                title={item.label}
              >
                <Icon className="h-4 w-4" />
                <span className="text-xs font-bold">{item.label}</span>
              </button>

              {item.count !== null && item.count > 0 && (
                <div
                  className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center text-black animate-pulse"
                  style={{ backgroundColor: item.color }}
                >
                  {item.count > 9 ? "9+" : item.count}
                </div>
              )}
            </div>
          )
        })}
      </nav>

      <div className="mt-auto pt-3 space-y-1">
        <div className="flex justify-center">
          <Activity className="h-3 w-3 text-green-400 animate-pulse" />
        </div>
        <div className="space-y-0.5">
          <div className="h-0.5 bg-green-400 rounded-full animate-pulse" />
          <div className="h-0.5 bg-cyan-400 rounded-full w-3/4 animate-pulse" style={{ animationDelay: "0.5s" }} />
          <div className="h-0.5 bg-purple-400 rounded-full w-1/2 animate-pulse" style={{ animationDelay: "1s" }} />
        </div>
      </div>
    </div>
  )
}
