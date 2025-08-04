"use client"

import { useMemo } from "react"
import { useApp } from "@/contexts/app-context"
import { LCARSCard, LCARSButton, LCARSBadge } from "@/components/ui/lcars-components"
import { Calendar, Clock, AlertTriangle, TrendingUp, BookOpen, Target } from "lucide-react"

export function DashboardOverview() {
  const { state, dispatch } = useApp()
  const { subjects, todos, goals } = state

  const dashboardData = useMemo(() => {
    const now = new Date()
    const today = now.toISOString().split("T")[0]
    const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000).toISOString().split("T")[0]

    const urgentTodos = todos
      .filter((t) => !t.completed && (t.priority === "critical" || t.priority === "high") && t.dueDate <= tomorrow)
      .slice(0, 5)

    const recentGoals = goals
      .filter((g) => !g.completed)
      .sort((a, b) => new Date(a.deadline).getTime() - new Date(b.deadline).getTime())
      .slice(0, 3)

    const todaysTasks = todos.filter((t) => !t.completed && t.dueDate === today)

    const completionStats = {
      totalTasks: todos.length,
      completedTasks: todos.filter((t) => t.completed).length,
      totalGoals: goals.length,
      completedGoals: goals.filter((g) => g.completed).length,
    }

    return {
      urgentTodos,
      recentGoals,
      todaysTasks,
      completionStats,
    }
  }, [todos, goals])

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "critical":
        return "#ff0000"
      case "high":
        return "#ff4444"
      case "medium":
        return "#ffaa00"
      case "low":
        return "#00ff00"
      default:
        return "#888888"
    }
  }

  return (
    <div className="space-y-6">
      <div className="lcars-section-header">
        <h2 className="text-4xl font-bold text-cyan-400 tracking-wider">COMMAND CENTER</h2>
        <div className="lcars-divider bg-cyan-400 h-1 w-64 rounded-full mt-2" />
        <p className="text-cyan-300 mt-2">System Status: OPERATIONAL</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <LCARSCard variant="interactive" borderColor="#00ffff" className="p-4">
          <div className="flex items-center gap-3">
            <BookOpen className="h-8 w-8 text-cyan-400" />
            <div>
              <div className="text-2xl font-bold text-white">{subjects.length}</div>
              <div className="text-sm text-gray-400">Active Subjects</div>
            </div>
          </div>
        </LCARSCard>

        <LCARSCard variant="interactive" borderColor="#ff1493" className="p-4">
          <div className="flex items-center gap-3">
            <Calendar className="h-8 w-8 text-pink-400" />
            <div>
              <div className="text-2xl font-bold text-white">{dashboardData.todaysTasks.length}</div>
              <div className="text-sm text-gray-400">Due Today</div>
            </div>
          </div>
        </LCARSCard>

        <LCARSCard variant="interactive" borderColor="#9932cc" className="p-4">
          <div className="flex items-center gap-3">
            <Target className="h-8 w-8 text-purple-400" />
            <div>
              <div className="text-2xl font-bold text-white">
                {dashboardData.completionStats.completedGoals}/{dashboardData.completionStats.totalGoals}
              </div>
              <div className="text-sm text-gray-400">Goals Achieved</div>
            </div>
          </div>
        </LCARSCard>

        <LCARSCard variant="interactive" borderColor="#0080ff" className="p-4">
          <div className="flex items-center gap-3">
            <TrendingUp className="h-8 w-8 text-blue-400" />
            <div>
              <div className="text-2xl font-bold text-white">
                {Math.round(
                  (dashboardData.completionStats.completedTasks / dashboardData.completionStats.totalTasks) * 100,
                ) || 0}
                %
              </div>
              <div className="text-sm text-gray-400">Completion Rate</div>
            </div>
          </div>
        </LCARSCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Urgent Tasks */}
        <LCARSCard variant="elevated" borderColor="#ff4444" className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <AlertTriangle className="h-6 w-6 text-red-400" />
            <h3 className="text-xl font-bold text-red-300">PRIORITY ALERTS</h3>
          </div>

          <div className="space-y-4">
            {dashboardData.urgentTodos.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Clock className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No urgent tasks detected</p>
              </div>
            ) : (
              dashboardData.urgentTodos.map((todo) => {
                const subject = subjects.find((s) => s.id === todo.subjectId)
                return (
                  <div
                    key={todo.id}
                    className="flex items-start gap-4 p-4 bg-gray-800/50 rounded-lg border-l-4"
                    style={{ borderLeftColor: getPriorityColor(todo.priority) }}
                  >
                    <div className="flex-1">
                      <h4 className="font-semibold text-white mb-1">{todo.title}</h4>
                      <p className="text-sm text-gray-400 mb-2">{todo.description}</p>
                      <div className="flex items-center gap-2">
                        <LCARSBadge variant={todo.priority === "critical" ? "danger" : "warning"} size="sm">
                          {todo.priority}
                        </LCARSBadge>
                        {subject && (
                          <LCARSBadge size="sm" style={{ backgroundColor: subject.color, color: "black" }}>
                            {subject.name}
                          </LCARSBadge>
                        )}
                        <span className="text-xs text-gray-500">
                          Due: {new Date(todo.dueDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <div className="mt-6">
            <LCARSButton
              variant="danger"
              size="sm"
              onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "todos" })}
              className="w-full"
            >
              VIEW ALL TASKS
            </LCARSButton>
          </div>
        </LCARSCard>

        {/* Active Goals */}
        <LCARSCard variant="elevated" borderColor="#9932cc" className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <Target className="h-6 w-6 text-purple-400" />
            <h3 className="text-xl font-bold text-purple-300">ACTIVE OBJECTIVES</h3>
          </div>

          <div className="space-y-4">
            {dashboardData.recentGoals.length === 0 ? (
              <div className="text-center py-8 text-gray-400">
                <Target className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No active goals</p>
              </div>
            ) : (
              dashboardData.recentGoals.map((goal) => {
                const progress = Math.min((goal.current / Number.parseInt(goal.target)) * 100, 100)
                return (
                  <div key={goal.id} className="p-4 bg-gray-800/50 rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="font-semibold text-white">{goal.title}</h4>
                      <LCARSBadge variant="default" size="sm">
                        {goal.category}
                      </LCARSBadge>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Progress:</span>
                        <span className="text-purple-400">
                          {goal.current} / {goal.target}
                        </span>
                      </div>

                      <div className="w-full bg-gray-700 rounded-full h-2">
                        <div
                          className="h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
                          style={{ width: `${progress}%` }}
                        />
                      </div>

                      <div className="text-xs text-gray-500">
                        Deadline: {new Date(goal.deadline).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                )
              })
            )}
          </div>

          <div className="mt-6">
            <LCARSButton
              variant="secondary"
              size="sm"
              onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "goals" })}
              className="w-full"
            >
              MANAGE GOALS
            </LCARSButton>
          </div>
        </LCARSCard>
      </div>

      {/* Quick Actions */}
      <LCARSCard variant="elevated" borderColor="#00ffff" className="p-6">
        <h3 className="text-xl font-bold text-cyan-300 mb-6">QUICK ACCESS</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <LCARSButton
            variant="primary"
            onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "subjects" })}
            className="h-16"
          >
            <BookOpen className="h-6 w-6 mb-1" />
            Subjects
          </LCARSButton>

          <LCARSButton
            variant="secondary"
            onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "todos" })}
            className="h-16"
          >
            <Calendar className="h-6 w-6 mb-1" />
            Tasks
          </LCARSButton>

          <LCARSButton
            variant="success"
            onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "goals" })}
            className="h-16"
          >
            <Target className="h-6 w-6 mb-1" />
            Goals
          </LCARSButton>

          <LCARSButton
            variant="primary"
            onClick={() => dispatch({ type: "SET_ACTIVE_VIEW", payload: "analytics" })}
            className="h-16"
          >
            <TrendingUp className="h-6 w-6 mb-1" />
            Analytics
          </LCARSButton>
        </div>
      </LCARSCard>
    </div>
  )
}
