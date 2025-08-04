"use client"

import { useState, useMemo } from "react"
import { useApp } from "@/contexts/app-context"
import { LCARSCard, LCARSButton, LCARSBadge, LCARSProgress } from "@/components/ui/lcars-components"
import { GoalForm } from "@/components/forms/goal-form"
import { Modal, ModalTrigger } from "@/components/ui/modal"
import { Target, Edit, Trash2, Calendar, Award, CheckCircle } from "lucide-react"

export function GoalsPanel() {
  const { state, actions } = useApp()
  const { goals } = state
  const [editingGoal, setEditingGoal] = useState<any>(null)
  const [showForm, setShowForm] = useState(false)
  const [filterCategory, setFilterCategory] = useState<string>("all")

  const filteredGoals = useMemo(() => {
    return goals.filter((goal) => filterCategory === "all" || goal.category === filterCategory)
  }, [goals, filterCategory])

  const handleDelete = async (id: string) => {
    if (confirm("Delete this goal?")) {
      await actions.deleteGoal(id)
    }
  }

  const updateProgress = async (goal: any, newCurrent: number) => {
    const targetNum = Number.parseInt(goal.target)
    const completed = newCurrent >= targetNum
    await actions.updateGoal({ ...goal, current: newCurrent, completed })
  }

  const getCategoryColor = (category: string) => {
    const colors = { academic: "#00FFFF", personal: "#FF1493", skill: "#9932CC" }
    return colors[category as keyof typeof colors] || "#888888"
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-purple-400 tracking-wider flex items-center gap-2">
            <Target className="h-5 w-5" />
            GOALS
          </h2>
          <div className="bg-purple-400 h-0.5 w-16 rounded-full mt-1" />
        </div>

        <Modal open={showForm} onOpenChange={setShowForm}>
          <ModalTrigger asChild>
            <LCARSButton variant="success" size="xs" glow>
              ADD GOAL
            </LCARSButton>
          </ModalTrigger>
          <GoalForm
            goal={editingGoal}
            onClose={() => {
              setShowForm(false)
              setEditingGoal(null)
            }}
          />
        </Modal>
      </div>

      <LCARSCard className="p-2">
        <div className="flex items-center gap-2">
          <span className="text-xs font-medium text-gray-300">FILTER:</span>
          <div className="flex gap-1">
            {["all", "academic", "personal", "skill"].map((category) => (
              <button
                key={category}
                onClick={() => setFilterCategory(category)}
                className={`px-2 py-0.5 rounded text-xs font-semibold transition-all ${
                  filterCategory === category
                    ? "bg-purple-400 text-black"
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
              >
                {category.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="ml-auto text-xs text-gray-400">{filteredGoals.length} goals</div>
        </div>
      </LCARSCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {filteredGoals.map((goal) => {
          const progress = Math.min((goal.current / Number.parseInt(goal.target)) * 100, 100)
          const isOverdue = goal.deadline && new Date(goal.deadline) < new Date() && !goal.completed

          return (
            <LCARSCard
              key={goal.id}
              variant="interactive"
              borderColor={goal.completed ? "#00FF00" : getCategoryColor(goal.category)}
              className={`p-2 transition-all duration-200 ${goal.completed ? "bg-green-900/20" : ""}`}
            >
              <div className="space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h3 className={`font-bold text-sm ${goal.completed ? "text-green-400" : "text-white"} truncate`}>
                      {goal.title}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5">
                      <LCARSBadge
                        size="xs"
                        style={{ backgroundColor: getCategoryColor(goal.category), color: "black" }}
                      >
                        {goal.category}
                      </LCARSBadge>
                      {goal.completed && <CheckCircle className="h-3 w-3 text-green-400" />}
                      {isOverdue && <span className="text-red-400 text-xs font-semibold">LATE</span>}
                    </div>
                  </div>

                  <div className="flex">
                    <button
                      onClick={() => {
                        setEditingGoal(goal)
                        setShowForm(true)
                      }}
                      className="p-0.5 text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      <Edit className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => handleDelete(goal.id)}
                      className="p-0.5 text-red-400 hover:text-red-300 transition-colors"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {goal.description && <p className="text-gray-400 text-xs truncate">{goal.description}</p>}

                <div className="space-y-1">
                  <LCARSProgress
                    value={goal.current}
                    max={Number.parseInt(goal.target)}
                    color={goal.completed ? "#00FF00" : getCategoryColor(goal.category)}
                  />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <input
                        type="number"
                        min="0"
                        max={goal.target}
                        value={goal.current}
                        onChange={(e) => updateProgress(goal, Number.parseInt(e.target.value) || 0)}
                        className="w-12 px-1 py-0.5 bg-black border border-purple-400 text-purple-100 rounded text-xs"
                        disabled={goal.completed}
                      />
                      <span className="text-gray-400 text-xs">/ {goal.target}</span>
                    </div>
                    <span className="text-xs font-semibold" style={{ color: getCategoryColor(goal.category) }}>
                      {Math.round(progress)}%
                    </span>
                  </div>
                </div>

                {goal.deadline && (
                  <div className="flex items-center gap-1 text-xs">
                    <Calendar className="h-3 w-3 text-gray-400" />
                    <span className={isOverdue ? "text-red-400" : "text-gray-400"}>
                      {new Date(goal.deadline).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </LCARSCard>
          )
        })}

        {filteredGoals.length === 0 && (
          <div className="col-span-full">
            <LCARSCard className="p-6 text-center">
              <Award className="h-12 w-12 text-gray-600 mx-auto mb-2" />
              <h3 className="text-lg font-semibold text-gray-400 mb-1">No Goals</h3>
              <p className="text-gray-500 text-sm mb-3">
                {goals.length === 0 ? "Set your first goal." : "Try different filter."}
              </p>
              {goals.length === 0 && (
                <LCARSButton variant="success" onClick={() => setShowForm(true)} size="xs">
                  CREATE FIRST GOAL
                </LCARSButton>
              )}
            </LCARSCard>
          </div>
        )}
      </div>

      {goals.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          <LCARSCard className="p-2 text-center">
            <div className="text-lg font-bold text-purple-400">{goals.length}</div>
            <div className="text-xs text-gray-400">TOTAL</div>
          </LCARSCard>
          <LCARSCard className="p-2 text-center">
            <div className="text-lg font-bold text-green-400">{goals.filter((g) => g.completed).length}</div>
            <div className="text-xs text-gray-400">DONE</div>
          </LCARSCard>
          <LCARSCard className="p-2 text-center">
            <div className="text-lg font-bold text-yellow-400">{goals.filter((g) => !g.completed).length}</div>
            <div className="text-xs text-gray-400">ACTIVE</div>
          </LCARSCard>
          <LCARSCard className="p-2 text-center">
            <div className="text-lg font-bold text-cyan-400">
              {Math.round((goals.filter((g) => g.completed).length / Math.max(goals.length, 1)) * 100)}%
            </div>
            <div className="text-xs text-gray-400">SUCCESS</div>
          </LCARSCard>
        </div>
      )}
    </div>
  )
}
