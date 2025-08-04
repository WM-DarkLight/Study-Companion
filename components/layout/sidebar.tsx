"use client"

import { useApp } from "@/contexts/app-context"
import { LCARSButton } from "@/components/ui/lcars-components"
import { LayoutDashboard, BookOpen, CheckSquare, Target, BarChart3, Timer, Settings, Zap } from "lucide-react"

export function Sidebar() {
  const { state, dispatch } = useApp()
  const { activeView } = state

  const navigationItems = [
    { id: "dashboard", label: "Command", icon: LayoutDashboard, color: "#00ffff" },
    { id: "subjects", label: "Subjects", icon: BookOpen, color: "#00ffff" },
    { id: "todos", label: "Tasks", icon: CheckSquare, color: "#ff1493" },
    { id: "goals", label: "Goals", icon: Target, color: "#9932cc" },
    { id: "analytics", label: "Analytics", icon: BarChart3, color: "#0080ff" },
    { id: "timer", label: "Timer", icon: Timer, color: "#ff4444" },
  ]

  return (
    <div className="lcars-panel h-full bg-black border-r-4 border-cyan-400 p-4 space-y-4">
      {/* Header */}
      <div className="lcars-header mb-8">
        <div className="flex items-center gap-3 mb-2">
          <Zap className="h-8 w-8 text-cyan-400" />
          <div>
            <h1 className="text-2xl font-bold text-cyan-400 tracking-wider">LCARS</h1>
            <p className="text-xs text-cyan-300">STUDY MANAGEMENT SYSTEM</p>
          </div>
        </div>
        <div className="lcars-divider bg-cyan-400 h-0.5 w-full rounded-full" />
      </div>

      {/* Navigation */}
      <nav className="space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeView === item.id

          return (
            <button
              key={item.id}
              onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: item.id as any })}
              className={`lcars-button w-full text-left p-3 rounded-r-full transition-all duration-300 flex items-center gap-3 ${
                isActive
                  ? "text-black font-bold transform translate-x-2"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white hover:translate-x-1"
              }`}
              style={isActive ? { backgroundColor: item.color } : {}}
            >
              <Icon className="h-5 w-5" />
              <span className="font-semibold tracking-wider uppercase">{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* System Status */}
      <div className="mt-8 space-y-4">
        <div className="text-xs text-gray-400 uppercase tracking-wider">System Status</div>
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">Database</span>
            <div className="lcars-stat-bar bg-green-400 h-1 w-16 rounded-full animate-pulse" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">Sync</span>
            <div className="lcars-stat-bar bg-cyan-400 h-1 w-12 rounded-full animate-pulse" />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400">Performance</span>
            <div className="lcars-stat-bar bg-purple-400 h-1 w-20 rounded-full animate-pulse" />
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-8 space-y-3">
        <div className="text-xs text-gray-400 uppercase tracking-wider">Quick Stats</div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Subjects:</span>
            <span className="text-cyan-400 font-semibold">{state.subjects.length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Active Tasks:</span>
            <span className="text-pink-400 font-semibold">{state.todos.filter((t) => !t.completed).length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Goals:</span>
            <span className="text-purple-400 font-semibold">{state.goals.filter((g) => !g.completed).length}</span>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="absolute bottom-4 left-4 right-4">
        <LCARSButton variant="secondary" size="sm" className="w-full opacity-70 hover:opacity-100">
          <Settings className="h-4 w-4 mr-2" />
          Settings
        </LCARSButton>
      </div>
    </div>
  )
}
