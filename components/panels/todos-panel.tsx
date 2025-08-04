"use client"

import { useState, useMemo } from "react"
import { useApp } from "@/contexts/app-context"
import { useHaptics } from "@/hooks/use-haptics"
import { LCARSCard, LCARSButton, LCARSBadge } from "@/components/ui/lcars-components"
import { HapticCheckbox } from "@/components/ui/haptic-checkbox"
import { TodoForm } from "@/components/forms/todo-form"
import { Modal, ModalTrigger } from "@/components/ui/modal"
import { TodosSkeleton } from "@/components/ui/loading-skeletons"
import { CheckSquare, Edit, Trash2, Calendar, Clock, Tag, Search } from "lucide-react"

export function TodosPanel() {
  const { state, actions } = useApp()
  const { todos, subjects, loading } = state
  const haptics = useHaptics()
  const [editingTodo, setEditingTodo] = useState<any>(null)
  const [showForm, setShowForm] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const [filterCompleted, setFilterCompleted] = useState<string>("pending")

  const filteredTodos = useMemo(() => {
    return todos
      .filter((todo) => {
        const matchesSearch = todo.title.toLowerCase().includes(searchQuery.toLowerCase())
        const matchesPriority = filterPriority === "all" || todo.priority === filterPriority
        const matchesCompleted =
          filterCompleted === "all" ||
          (filterCompleted === "completed" && todo.completed) ||
          (filterCompleted === "pending" && !todo.completed)

        return matchesSearch && matchesPriority && matchesCompleted
      })
      .sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1
        const priorityOrder = { critical: 4, high: 3, medium: 2, low: 1 }
        return (
          (priorityOrder[b.priority as keyof typeof priorityOrder] || 0) -
          (priorityOrder[a.priority as keyof typeof priorityOrder] || 0)
        )
      })
  }, [todos, searchQuery, filterPriority, filterCompleted])

  const handleToggle = async (todo: any) => {
    if (haptics.isSupported) {
      if (!todo.completed) {
        haptics.success() // Task completed
      } else {
        haptics.light() // Task unchecked
      }
    }
    await actions.updateTodo({ ...todo, completed: !todo.completed })
  }

  const handleDelete = async (id: string) => {
    if (confirm("Delete this task?")) {
      if (haptics.isSupported) {
        haptics.error()
      }
      await actions.deleteTodo(id)
    }
  }

  const handleEdit = (todo: any) => {
    if (haptics.isSupported) {
      haptics.medium()
    }
    setEditingTodo(todo)
    setShowForm(true)
  }

  const getPriorityColor = (priority: string) => {
    const colors = { critical: "#FF0000", high: "#FF8C00", medium: "#FFD700", low: "#00FF00" }
    return colors[priority as keyof typeof colors] || "#888888"
  }

  const getSubjectName = (subjectId: string) => subjects.find((s) => s.id === subjectId)?.name || "No Subject"
  const getSubjectColor = (subjectId: string) => subjects.find((s) => s.id === subjectId)?.color || "#888888"

  if (loading) {
    return <TodosSkeleton />
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h2 className="text-lg font-bold text-pink-400 tracking-wider flex items-center gap-2">
            <CheckSquare className="h-5 w-5" />
            TASKS
          </h2>
          <div className="bg-pink-400 h-0.5 w-16 rounded-full mt-1 animate-expand" />
        </div>

        <Modal open={showForm} onOpenChange={setShowForm}>
          <ModalTrigger asChild>
            <LCARSButton variant="secondary" size="xs" glow hapticPattern="medium">
              ADD TASK
            </LCARSButton>
          </ModalTrigger>
          <TodoForm
            todo={editingTodo}
            onClose={() => {
              setShowForm(false)
              setEditingTodo(null)
            }}
          />
        </Modal>
      </div>

      <LCARSCard className="p-2 animate-slide-up" haptic>
        <div className="grid grid-cols-4 gap-2">
          <div className="relative">
            <Search className="absolute left-2 top-1.5 h-3 w-3 text-gray-400 transition-colors duration-200" />
            <input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => haptics.isSupported && haptics.selection()}
              className="w-full h-7 pl-6 pr-2 bg-black border border-pink-400 text-pink-100 rounded text-xs transition-all duration-300 focus:scale-[1.02] focus:shadow-md focus:shadow-pink-400/20"
            />
          </div>

          <select
            value={filterPriority}
            onChange={(e) => {
              if (haptics.isSupported) haptics.selection()
              setFilterPriority(e.target.value)
            }}
            onFocus={() => haptics.isSupported && haptics.selection()}
            className="h-7 px-2 bg-black border border-pink-400 text-pink-100 rounded text-xs transition-all duration-300 hover:border-pink-300 focus:scale-[1.02]"
          >
            <option value="all">All Priorities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <select
            value={filterCompleted}
            onChange={(e) => {
              if (haptics.isSupported) haptics.selection()
              setFilterCompleted(e.target.value)
            }}
            onFocus={() => haptics.isSupported && haptics.selection()}
            className="h-7 px-2 bg-black border border-pink-400 text-pink-100 rounded text-xs transition-all duration-300 hover:border-pink-300 focus:scale-[1.02]"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="completed">Done</option>
          </select>

          <div className="text-xs text-gray-400 flex items-center justify-end animate-pulse">
            {filteredTodos.length} tasks
          </div>
        </div>
      </LCARSCard>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
        {filteredTodos.map((todo, index) => (
          <LCARSCard
            key={todo.id}
            variant="interactive"
            borderColor={getPriorityColor(todo.priority)}
            className={`p-2 group animate-slide-up ${todo.completed ? "opacity-60" : ""}`}
            style={{ animationDelay: `${index * 0.05}s` }}
            haptic
          >
            <div className="flex items-start gap-2">
              <HapticCheckbox
                checked={todo.completed}
                onCheckedChange={() => handleToggle(todo)}
                className="mt-0.5 h-3 w-3 transition-all duration-300 hover:scale-110"
              />

              <div className="flex-1 min-w-0 space-y-1">
                <div className="flex items-start justify-between">
                  <h3
                    className={`font-semibold text-sm ${todo.completed ? "line-through text-gray-500" : "text-white"} truncate transition-all duration-300 hover:text-cyan-300`}
                  >
                    {todo.title}
                  </h3>

                  <div className="flex opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <button
                      onClick={() => handleEdit(todo)}
                      className="p-0.5 text-cyan-400 hover:text-cyan-300 transition-all duration-200 hover:scale-110"
                    >
                      <Edit className="h-3 w-3" />
                    </button>
                    <button
                      onClick={() => handleDelete(todo.id)}
                      className="p-0.5 text-red-400 hover:text-red-300 transition-all duration-200 hover:scale-110"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                {todo.description && (
                  <p className="text-gray-400 text-xs truncate transition-colors duration-200">{todo.description}</p>
                )}

                <div className="flex flex-wrap items-center gap-1">
                  <LCARSBadge
                    variant={todo.priority === "critical" ? "danger" : todo.priority === "high" ? "warning" : "default"}
                    size="xs"
                  >
                    {todo.priority}
                  </LCARSBadge>

                  {todo.subjectId && (
                    <LCARSBadge size="xs" style={{ backgroundColor: getSubjectColor(todo.subjectId), color: "black" }}>
                      {getSubjectName(todo.subjectId).slice(0, 6)}
                    </LCARSBadge>
                  )}

                  {todo.dueDate && (
                    <div className="flex items-center gap-0.5 text-xs text-gray-400 transition-colors duration-200 hover:text-gray-300">
                      <Calendar className="h-2.5 w-2.5" />
                      {new Date(todo.dueDate).toLocaleDateString().slice(0, 5)}
                    </div>
                  )}

                  {todo.estimatedTime && (
                    <div className="flex items-center gap-0.5 text-xs text-gray-400 transition-colors duration-200 hover:text-gray-300">
                      <Clock className="h-2.5 w-2.5" />
                      {todo.estimatedTime}m
                    </div>
                  )}
                </div>

                {todo.tags && todo.tags.length > 0 && (
                  <div className="flex items-center gap-1">
                    <Tag className="h-2.5 w-2.5 text-gray-400" />
                    <div className="flex gap-1">
                      {todo.tags.slice(0, 2).map((tag: string, index: number) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-700 px-1 py-0.5 rounded transition-all duration-200 hover:bg-gray-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </LCARSCard>
        ))}

        {filteredTodos.length === 0 && (
          <div className="col-span-full animate-fade-in">
            <LCARSCard className="p-6 text-center">
              <CheckSquare className="h-12 w-12 text-gray-600 mx-auto mb-2 animate-bounce" />
              <h3 className="text-lg font-semibold text-gray-400 mb-1">No Tasks Found</h3>
              <p className="text-gray-500 text-sm mb-3">
                {todos.length === 0 ? "Create your first task." : "Try adjusting filters."}
              </p>
              {todos.length === 0 && (
                <LCARSButton variant="secondary" onClick={() => setShowForm(true)} size="xs" hapticPattern="medium">
                  CREATE FIRST TASK
                </LCARSButton>
              )}
            </LCARSCard>
          </div>
        )}
      </div>

      {todos.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 animate-slide-up" style={{ animationDelay: "0.4s" }}>
          {[
            { label: "TOTAL", value: todos.length, color: "text-pink-400" },
            { label: "DONE", value: todos.filter((t) => t.completed).length, color: "text-green-400" },
            {
              label: "CRITICAL",
              value: todos.filter((t) => !t.completed && t.priority === "critical").length,
              color: "text-red-400",
            },
            {
              label: "HIGH",
              value: todos.filter((t) => !t.completed && t.priority === "high").length,
              color: "text-orange-400",
            },
            {
              label: "DUE SOON",
              value: todos.filter(
                (t) => !t.completed && t.dueDate && new Date(t.dueDate) <= new Date(Date.now() + 24 * 60 * 60 * 1000),
              ).length,
              color: "text-yellow-400",
            },
            {
              label: "RATE",
              value: `${Math.round((todos.filter((t) => t.completed).length / Math.max(todos.length, 1)) * 100)}%`,
              color: "text-cyan-400",
            },
          ].map((stat, index) => (
            <LCARSCard
              key={stat.label}
              className="p-2 text-center group hover:bg-gray-800/50 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
              haptic
            >
              <div
                className={`text-lg font-bold ${stat.color} group-hover:scale-110 transition-transform duration-300`}
              >
                {stat.value}
              </div>
              <div className="text-xs text-gray-400">{stat.label}</div>
            </LCARSCard>
          ))}
        </div>
      )}
    </div>
  )
}
