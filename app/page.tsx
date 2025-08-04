"use client"

import { AppProvider, useApp } from "@/contexts/app-context"
import { CompactSidebar } from "@/components/layout/compact-sidebar"
import { EnhancedMobileNav } from "@/components/ui/enhanced-mobile-nav"
import { FloatingActionButton } from "@/components/ui/floating-action-button"
import { PullToRefresh } from "@/components/ui/pull-to-refresh"
import { SmartSearch } from "@/components/ui/smart-search"
import { BottomSheet } from "@/components/ui/bottom-sheet"
import { DashboardOverview } from "@/components/dashboard/dashboard-overview"
import { AnalyticsPanel } from "@/components/dashboard/analytics-panel"
import { SubjectsPanel } from "@/components/panels/subjects-panel"
import { TodosPanel } from "@/components/panels/todos-panel"
import { GoalsPanel } from "@/components/panels/goals-panel"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { LCARSButton } from "@/components/ui/lcars-components"
import { useHaptics } from "@/hooks/use-haptics"
import { useAutoSave } from "@/hooks/use-auto-save"
import { useMobile } from "@/hooks/use-mobile"
import { Menu, Loader2, Zap, Clock, Play, Pause, RotateCcw, BookOpen, CheckSquare, Target } from "lucide-react"
import { useState, useEffect, useMemo } from "react"

function TimerPanel() {
  const [time, setTime] = useState(25 * 60)
  const [isRunning, setIsRunning] = useState(false)
  const [mode, setMode] = useState<"work" | "break">("work")
  const [sessions, setSessions] = useState(0)
  const haptics = useHaptics()

  useEffect(() => {
    let interval: NodeJS.Timeout
    if (isRunning && time > 0) {
      interval = setInterval(() => {
        setTime((time) => time - 1)
      }, 1000)
    } else if (time === 0) {
      setIsRunning(false)
      if (haptics.isSupported) {
        haptics.success()
      }
      if (mode === "work") {
        setSessions((s) => s + 1)
        setMode("break")
        setTime(5 * 60)
      } else {
        setMode("work")
        setTime(25 * 60)
      }
    }
    return () => clearInterval(interval)
  }, [isRunning, time, mode, haptics])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const toggleTimer = () => {
    if (haptics.isSupported) {
      haptics.medium()
    }
    setIsRunning(!isRunning)
  }

  const resetTimer = () => {
    if (haptics.isSupported) {
      haptics.warning()
    }
    setIsRunning(false)
    setTime(mode === "work" ? 25 * 60 : 5 * 60)
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-red-400 tracking-wider flex items-center gap-3">
          <Clock className="h-7 w-7" />
          POMODORO TIMER
        </h2>
        <div className="bg-red-400 h-1 w-32 rounded-full mt-2 animate-expand" />
      </div>

      <div className="max-w-md mx-auto">
        <div className="lcars-card bg-gradient-to-br from-gray-900 to-gray-800 border-2 border-red-400 p-8 text-center rounded-2xl shadow-2xl">
          <div className="space-y-6">
            <div className="relative">
              <div className="text-6xl font-mono font-bold text-red-400 mb-2">{formatTime(time)}</div>
              <div className="absolute inset-0 bg-red-400/5 rounded-full animate-pulse" />
            </div>

            <div className="text-lg font-semibold text-white uppercase tracking-wider">
              {mode === "work" ? "🎯 FOCUS TIME" : "☕ BREAK TIME"}
            </div>

            <div className="flex justify-center gap-4">
              <LCARSButton
                variant={isRunning ? "danger" : "success"}
                onClick={toggleTimer}
                size="md"
                hapticPattern={isRunning ? "warning" : "success"}
                className="px-8 py-3"
              >
                {isRunning ? <Pause className="h-5 w-5 mr-2" /> : <Play className="h-5 w-5 mr-2" />}
                {isRunning ? "PAUSE" : "START"}
              </LCARSButton>

              <LCARSButton
                variant="secondary"
                onClick={resetTimer}
                size="md"
                hapticPattern="warning"
                className="px-6 py-3"
              >
                <RotateCcw className="h-5 w-5 mr-2" />
                RESET
              </LCARSButton>
            </div>

            <div className="bg-gray-800/50 rounded-xl p-4">
              <div className="text-3xl font-bold text-cyan-400 mb-1">{sessions}</div>
              <div className="text-sm text-gray-400 uppercase tracking-wider">Completed Sessions</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function AppContent() {
  const { state, dispatch, actions } = useApp()
  const { activeView, loading, error, subjects, todos, goals } = state
  const isMobile = useMobile()
  const haptics = useHaptics()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [quickAddOpen, setQuickAddOpen] = useState(false)

  // Auto-save functionality
  useAutoSave(state, {
    delay: 3000,
    onSave: async () => {
      // Auto-save logic would go here
      console.log("Auto-saving data...")
    },
    onSuccess: () => {
      console.log("Data saved successfully")
    },
  })

  // Smart search functionality
  const searchData = useMemo(() => {
    return [
      ...subjects.map((s) => ({ ...s, type: "subject" })),
      ...todos.map((t) => ({ ...t, type: "todo" })),
      ...goals.map((g) => ({ ...g, type: "goal" })),
    ]
  }, [subjects, todos, goals])

  const handleSearch = (query: string, filters: Record<string, any>) => {
    return searchData
      .filter((item) => {
        const matchesQuery =
          item.name?.toLowerCase().includes(query.toLowerCase()) ||
          item.title?.toLowerCase().includes(query.toLowerCase())
        return matchesQuery
      })
      .map((item) => ({
        id: item.id,
        title: item.name || item.title,
        subtitle: item.description || `${item.type} item`,
        category: item.type,
        data: item,
      }))
      .slice(0, 10)
  }

  const handleSearchSelect = (result: any) => {
    const { category, data } = result
    switch (category) {
      case "subject":
        dispatch({ type: "SET_ACTIVE_VIEW", payload: "subjects" })
        break
      case "todo":
        dispatch({ type: "SET_ACTIVE_VIEW", payload: "todos" })
        break
      case "goal":
        dispatch({ type: "SET_ACTIVE_VIEW", payload: "goals" })
        break
    }
  }

  const fabActions = [
    {
      icon: BookOpen,
      label: "Add Subject",
      onClick: () => {
        setQuickAddOpen(true)
        // Open subject form
      },
      color: "#00ffff",
      hapticPattern: "medium" as const,
    },
    {
      icon: CheckSquare,
      label: "Add Task",
      onClick: () => {
        setQuickAddOpen(true)
        // Open todo form
      },
      color: "#ff1493",
      hapticPattern: "medium" as const,
    },
    {
      icon: Target,
      label: "Add Goal",
      onClick: () => {
        setQuickAddOpen(true)
        // Open goal form
      },
      color: "#9932cc",
      hapticPattern: "medium" as const,
    },
  ]

  const renderActiveView = () => {
    switch (activeView) {
      case "dashboard":
        return <DashboardOverview />
      case "subjects":
        return <SubjectsPanel />
      case "todos":
        return <TodosPanel />
      case "goals":
        return <GoalsPanel />
      case "analytics":
        return <AnalyticsPanel />
      case "timer":
        return <TimerPanel />
      default:
        return <DashboardOverview />
    }
  }

  const handleRefresh = async () => {
    await actions.loadData()
    if (haptics.isSupported) {
      haptics.success()
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center space-y-6">
          <div className="relative">
            <Loader2 className="h-16 w-16 text-cyan-400 animate-spin mx-auto" />
            <div className="absolute inset-0 h-16 w-16 border-2 border-cyan-400/20 rounded-full animate-pulse mx-auto" />
          </div>
          <div className="space-y-2">
            <div className="text-cyan-400 text-2xl font-bold tracking-wider">LCARS INITIALIZING</div>
            <div className="text-cyan-300 text-sm">Quantum processors online...</div>
            <div className="flex justify-center space-x-1 mt-4">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-6">
        <div className="text-center space-y-6 max-w-md">
          <div className="text-red-400 text-3xl font-bold tracking-wider">SYSTEM FAILURE</div>
          <div className="text-red-300 bg-red-900/20 border border-red-400 p-4 rounded-xl text-sm">{error}</div>
          <LCARSButton variant="danger" onClick={() => window.location.reload()} size="md" hapticPattern="error">
            <Zap className="h-5 w-5 mr-2" />
            EMERGENCY RESTART
          </LCARSButton>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="flex h-screen">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <div className="flex-shrink-0">
            <CompactSidebar />
          </div>
        )}

        {/* Mobile Sidebar */}
        {isMobile && (
          <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
            <SheetTrigger asChild>
              <LCARSButton
                variant="primary"
                size="xs"
                className="fixed top-4 left-4 z-50 shadow-2xl"
                glow
                hapticPattern="medium"
              >
                <Menu className="h-4 w-4" />
              </LCARSButton>
            </SheetTrigger>
            <SheetContent side="left" className="w-16 p-0 bg-black border-cyan-400">
              <CompactSidebar />
            </SheetContent>
          </Sheet>
        )}

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Top Search Bar (Mobile) */}
          {isMobile && (
            <div className="p-4 bg-black/50 backdrop-blur-xl border-b border-cyan-400/20">
              <SmartSearch
                data={searchData}
                onSearch={handleSearch}
                onSelect={handleSearchSelect}
                placeholder="Search everything..."
              />
            </div>
          )}

          {/* Content Area */}
          <div className="flex-1 overflow-auto">
            <PullToRefresh onRefresh={handleRefresh}>
              <div className="p-4 max-w-7xl mx-auto pb-32 md:pb-20">{renderActiveView()}</div>
            </PullToRefresh>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobile && <EnhancedMobileNav />}

      {/* Floating Action Button (Mobile) */}
      {isMobile && <FloatingActionButton actions={fabActions} className="bottom-20 right-4" />}

      {/* Quick Add Bottom Sheet */}
      <BottomSheet
        isOpen={quickAddOpen}
        onClose={() => setQuickAddOpen(false)}
        title="Quick Add"
        snapPoints={[0.4, 0.7]}
      >
        <div className="space-y-4">
          <p className="text-gray-400">Choose what to add:</p>
          {fabActions.map((action, index) => {
            const Icon = action.icon
            return (
              <button
                key={index}
                onClick={action.onClick}
                className="w-full p-4 bg-gray-800 rounded-xl flex items-center space-x-3 hover:bg-gray-700 transition-colors"
              >
                <Icon className="h-6 w-6" style={{ color: action.color }} />
                <span className="text-white font-medium">{action.label}</span>
              </button>
            )
          })}
        </div>
      </BottomSheet>
    </div>
  )
}

export default function StudyManager() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
