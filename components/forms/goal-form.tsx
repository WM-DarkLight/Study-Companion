"use client"

import type React from "react"

import { useState } from "react"
import { useApp } from "@/contexts/app-context"
import { LCARSButton, LCARSInput } from "@/components/ui/lcars-components"
import { ModalContent, ModalHeader, ModalTitle, ModalFooter } from "@/components/ui/modal"
import { Target } from "lucide-react"

const CATEGORIES = [
  { value: "academic", label: "Academic", color: "#00FFFF" },
  { value: "personal", label: "Personal", color: "#FF1493" },
  { value: "skill", label: "Skill", color: "#9932CC" },
]

interface GoalFormProps {
  goal?: any
  onClose: () => void
}

export function GoalForm({ goal, onClose }: GoalFormProps) {
  const { actions } = useApp()

  const [formData, setFormData] = useState({
    title: goal?.title || "",
    description: goal?.description || "",
    target: goal?.target || "",
    current: goal?.current || 0,
    deadline: goal?.deadline || "",
    category: goal?.category || "academic",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.title.trim()) return

    try {
      const goalData = { ...formData, milestones: goal?.milestones || [] }
      if (goal) {
        await actions.updateGoal({ ...goal, ...goalData })
      } else {
        await actions.addGoal(goalData)
      }
      onClose()
    } catch (error) {
      console.error("Failed to save goal:", error)
    }
  }

  return (
    <ModalContent className="max-w-lg">
      <ModalHeader>
        <ModalTitle className="flex items-center gap-2 text-base">
          <Target className="h-4 w-4" />
          {goal ? "EDIT GOAL" : "ADD GOAL"}
        </ModalTitle>
      </ModalHeader>

      <form onSubmit={handleSubmit} className="space-y-3">
        <LCARSInput
          label="Title"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
          placeholder="Achieve A* in Math"
          required
        />

        <div className="space-y-1">
          <label className="block text-xs font-medium text-gray-300 uppercase">Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            placeholder="Goal details..."
            className="w-full h-16 px-2 py-1 bg-black border border-purple-400 text-purple-100 rounded text-sm resize-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <LCARSInput
            label="Target"
            value={formData.target}
            onChange={(e) => setFormData({ ...formData, target: e.target.value })}
            placeholder="100"
            required
          />

          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Current</label>
            <input
              type="number"
              min="0"
              value={formData.current}
              onChange={(e) => setFormData({ ...formData, current: Number.parseInt(e.target.value) || 0 })}
              className="w-full h-8 px-2 bg-black border border-purple-400 text-purple-100 rounded text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Category</label>
            <div className="grid grid-cols-1 gap-1">
              {CATEGORIES.map((category) => (
                <button
                  key={category.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: category.value as any })}
                  className={`px-2 py-1 rounded text-xs font-semibold transition-all ${
                    formData.category === category.value
                      ? "text-black scale-105"
                      : "border border-gray-600 text-white hover:border-gray-400"
                  }`}
                  style={{
                    backgroundColor: formData.category === category.value ? category.color : "transparent",
                  }}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Deadline</label>
            <input
              type="date"
              value={formData.deadline}
              onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
              className="w-full h-8 px-2 bg-black border border-purple-400 text-purple-100 rounded text-sm"
            />
          </div>
        </div>

        <ModalFooter className="flex gap-2 pt-2">
          <LCARSButton type="button" variant="secondary" onClick={onClose} size="xs">
            Cancel
          </LCARSButton>
          <LCARSButton type="submit" variant="primary" size="xs">
            {goal ? "UPDATE GOAL" : "CREATE GOAL"}
          </LCARSButton>
        </ModalFooter>
      </form>
    </ModalContent>
  )
}
