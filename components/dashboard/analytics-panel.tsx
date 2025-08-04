"use client"

import { useMemo } from "react"
import { useApp } from "@/contexts/app-context"
import { LCARSCard, LCARSProgress, LCARSBadge } from "@/components/ui/lcars-components"
import { BarChart3, TrendingUp, Clock, Target, BookOpen, CheckCircle } from "lucide-react"

export function AnalyticsPanel() {
  const { state } = useApp()
  const { subjects, todos, goals, sessions } = state

  const analytics = useMemo(() => {
    const totalTodos = todos.length
    const completedTodos = todos.filter((t) => t.completed).length
    const completionRate = totalTodos > 0 ? (completedTodos / totalTodos) * 100 : 0

    const totalGoals = goals.length
    const completedGoals = goals.filter((g) => g.completed).length
    const goalCompletionRate = totalGoals > 0 ? (completedGoals / totalGoals) * 100 : 0

    const totalStudyTime = sessions.reduce((acc, session) => acc + session.duration, 0)
    const avgProductivity =
      sessions.length > 0 ? sessions.reduce((acc, session) => acc + session.productivity, 0) / sessions.length : 0

    const subjectProgress = subjects.map((subject) => {
      const subjectTodos = todos.filter((t) => t.subjectId === subject.id)
      const completedSubjectTodos = subjectTodos.filter((t) => t.completed).length
      const subjectStudyTime = sessions
        .filter((s) => s.subjectId === subject.id)
        .reduce((acc, session) => acc + session.duration, 0)

      return {
        ...subject,
        todoCount: subjectTodos.length,
        completedTodos: completedSubjectTodos,
        completionRate: subjectTodos.length > 0 ? (completedSubjectTodos / subjectTodos.length) * 100 : 0,
        studyTime: subjectStudyTime,
      }
    })

    const priorityBreakdown = {
      critical: todos.filter((t) => t.priority === "critical" && !t.completed).length,
      high: todos.filter((t) => t.priority === "high" && !t.completed).length,
      medium: todos.filter((t) => t.priority === "medium" && !t.completed).length,
      low: todos.filter((t) => t.priority === "low" && !t.completed).length,
    }

    return {
      completionRate,
      goalCompletionRate,
      totalStudyTime,
      avgProductivity,
      subjectProgress,
      priorityBreakdown,
      totalTodos,
      completedTodos,
      totalGoals,
      completedGoals,
    }
  }, [subjects, todos, goals, sessions])

  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours}h ${mins}m`
  }

  return (
    <div className="space-y-6">
      <div className="lcars-section-header">
        <h2 className="text-3xl font-bold text-cyan-400 tracking-wider flex items-center gap-3">
          <BarChart3 className="h-8 w-8" />
          ANALYTICS CORE
        </h2>
        <div className="lcars-divider bg-cyan-400 h-1 w-48 rounded-full mt-2" />
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <LCARSCard variant="elevated" borderColor="#00ffff" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <CheckCircle className="h-8 w-8 text-cyan-400" />
            <LCARSBadge variant="info">TASKS</LCARSBadge>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-white">
              {analytics.completedTodos}/{analytics.totalTodos}
            </div>
            <LCARSProgress
              value={analytics.completedTodos}
              max={analytics.totalTodos}
              color="#00ffff"
              showPercentage={false}
            />
            <div className="text-sm text-gray-400">{Math.round(analytics.completionRate)}% Complete</div>
          </div>
        </LCARSCard>

        <LCARSCard variant="elevated" borderColor="#9932cc" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Target className="h-8 w-8 text-purple-400" />
            <LCARSBadge variant="default">GOALS</LCARSBadge>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-white">
              {analytics.completedGoals}/{analytics.totalGoals}
            </div>
            <LCARSProgress
              value={analytics.completedGoals}
              max={analytics.totalGoals}
              color="#9932cc"
              showPercentage={false}
            />
            <div className="text-sm text-gray-400">{Math.round(analytics.goalCompletionRate)}% Achieved</div>
          </div>
        </LCARSCard>

        <LCARSCard variant="elevated" borderColor="#ff1493" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <Clock className="h-8 w-8 text-pink-400" />
            <LCARSBadge variant="warning">TIME</LCARSBadge>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-white">{formatTime(analytics.totalStudyTime)}</div>
            <div className="text-sm text-gray-400">Total Study Time</div>
            <div className="text-xs text-pink-400">
              Avg: {formatTime(Math.round(analytics.totalStudyTime / 7))} per day
            </div>
          </div>
        </LCARSCard>

        <LCARSCard variant="elevated" borderColor="#0080ff" className="p-6">
          <div className="flex items-center justify-between mb-4">
            <TrendingUp className="h-8 w-8 text-blue-400" />
            <LCARSBadge variant="success">EFFICIENCY</LCARSBadge>
          </div>
          <div className="space-y-2">
            <div className="text-2xl font-bold text-white">{Math.round(analytics.avgProductivity)}%</div>
            <LCARSProgress value={analytics.avgProductivity} max={100} color="#0080ff" showPercentage={false} />
            <div className="text-sm text-gray-400">Avg Productivity</div>
          </div>
        </LCARSCard>
      </div>

      {/* Subject Progress */}
      <LCARSCard variant="elevated" borderColor="#00ffff" className="p-6">
        <h3 className="text-xl font-bold text-cyan-300 mb-6 flex items-center gap-2">
          <BookOpen className="h-6 w-6" />
          SUBJECT ANALYSIS
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {analytics.subjectProgress.map((subject) => (
            <div key={subject.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-white">{subject.name}</h4>
                <div className="flex gap-2">
                  <LCARSBadge size="sm" style={{ backgroundColor: subject.color, color: "black" }}>
                    {subject.grade}
                  </LCARSBadge>
                  <LCARSBadge variant="default" size="sm">
                    Target: {subject.target}
                  </LCARSBadge>
                </div>
              </div>

              <div className="space-y-3">
                <LCARSProgress
                  label="Task Completion"
                  value={subject.completedTodos}
                  max={subject.todoCount}
                  color={subject.color}
                />

                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Study Time:</span>
                  <span className="text-white font-medium">{formatTime(subject.studyTime)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </LCARSCard>

      {/* Priority Breakdown */}
      <LCARSCard variant="elevated" borderColor="#ff4444" className="p-6">
        <h3 className="text-xl font-bold text-red-300 mb-6">PRIORITY MATRIX</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-red-400">{analytics.priorityBreakdown.critical}</div>
            <LCARSBadge variant="danger" size="sm">
              CRITICAL
            </LCARSBadge>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-orange-400">{analytics.priorityBreakdown.high}</div>
            <LCARSBadge variant="warning" size="sm">
              HIGH
            </LCARSBadge>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-yellow-400">{analytics.priorityBreakdown.medium}</div>
            <LCARSBadge variant="default" size="sm">
              MEDIUM
            </LCARSBadge>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl font-bold text-green-400">{analytics.priorityBreakdown.low}</div>
            <LCARSBadge variant="success" size="sm">
              LOW
            </LCARSBadge>
          </div>
        </div>
      </LCARSCard>
    </div>
  )
}
