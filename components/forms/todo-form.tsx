"use client"

import type React from "react"

import { useState } from "react"
import { useApp } from "@/contexts/app-context"
import { LCARSButton, LCARSInput } from "@/components/ui/lcars-components"
import { ModalContent, ModalHeader, ModalTitle, ModalFooter } from "@/components/ui/modal"
import { CheckSquare } from "lucide-react"

const PRIORITIES = [
  { value: "low", label: "Low", color: "#00FF00" },
  { value: "medium", label: "Med", color: "#FFD700" },
  { value: "high", label: "High", color: "#FF8C00" },
  { value: "critical", label: "Crit", color: "#FF0000" },
]

interface TodoFormProps {
  todo?: any
  onClose: () => void
}

export function TodoForm({ todo, onClose }: TodoFormProps) {
  const { state, actions } = useApp()
  const { subjects } = state

  const [formData, setFormData] = useState({
    title: todo?.title || "",
    description: todo?.description || "",
    subjectId: todo?.subjectId || "",
    priority: todo?.priority || "medium",
    dueDate: todo?.dueDate || "",
    estimatedTime: todo?.estimatedTime || 60,
    tags: todo?.tags?.join(", ") || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    try {
      const todoData = {
        ...formData,
        tags: formData.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
      }

      if (todo) {
        await actions.updateTodo({ ...todo, ...todoData })
      } else {
        await actions.addTodo(todoData)
      }
      onClose()
    } catch (error) {
      console.error("Failed to save todo:", error)
    }
  }

  return (
    <ModalContent className="max-w-lg">
      <ModalHeader>
        <ModalTitle className="flex items-center gap-2 text-base">
          <CheckSquare className="h-4 w-4" />
          {todo ? "EDIT TASK" : "ADD TASK"}
        </ModalTitle>
      </ModalHeader>

      <form onSubmit={handleSubmit} className="space-y-3">
        <LCARSInput
          label="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Complete homework"
          required
        />

        <div className="space-y-1">
          <label className="block text-xs font-medium text-gray-300 uppercase">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Details..."
            className="w-full h-16 px-2 py-1 bg-black border border-pink-400 text-pink-100 rounded text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Subject</label>
            <select
              value={formData.subjectId}
              onChange={(e) => setFormData({ ...formData, subjectId: e.target.value })}
              className="w-full h-8 px-2 bg-black border border-pink-400 text-pink-100 rounded text-sm"
            >
              <option value="">Select</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Priority</label>
            <div className="grid grid-cols-2 gap-1">
              {PRIORITIES.map((priority) => (
                <button
                  key={priority.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, priority: priority.value as any })}
                  className={`px-1 py-1 rounded text-xs font-semibold transition-all ${
                    formData.priority === priority.value
                      ? "text-black scale-105"
                      : "border border-gray-600 text-white hover:border-gray-400"
                  }`}
                  style={{
                    backgroundColor: formData.priority === priority.value ? priority.color : "transparent",
                  }}
                >
                  {priority.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Due Date</label>
            <input
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
              className="w-full h-8 px-2 bg-black border border-pink-400 text-pink-100 rounded text-sm"
            />
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Time (min)</label>
            <input
              type="number"
              min="5"
              step="5"
              value={formData.estimatedTime}
              onChange={(e) => setFormData({ ...formData, estimatedTime: Number.parseInt(e.target.value) || 60 })}
              className="w-full h-8 px-2 bg-black border border-pink-400 text-pink-100 rounded text-sm"
            />
          </div>
        </div>

        <LCARSInput
          label="Tags"
          value={formData.tags}
          onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
          placeholder="homework, revision"
        />

        <ModalFooter className="flex gap-2 pt-2">
          <LCARSButton type="button" variant="secondary" onClick={onClose} size="xs">
            Cancel
          </LCARSButton>
          <LCARSButton type="submit" variant="primary" size="xs">
            {todo ? "UPDATE TASK" : "CREATE TASK"}
          </LCARSButton>
        </ModalFooter>
      </form>
    </ModalContent>
  )
}
