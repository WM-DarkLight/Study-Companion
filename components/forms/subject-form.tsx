"use client"

import type React from "react"

import { useState } from "react"
import { useApp } from "@/contexts/app-context"
import { LCARSButton, LCARSInput } from "@/components/ui/lcars-components"
import { ModalContent, ModalHeader, ModalTitle, ModalFooter } from "@/components/ui/modal"
import { BookOpen } from "lucide-react"

const COLORS = [
  { name: "Cyan", value: "#00FFFF" },
  { name: "Pink", value: "#FF1493" },
  { name: "Purple", value: "#9932CC" },
  { name: "Blue", value: "#0080FF" },
  { name: "Red", value: "#FF4444" },
  { name: "Green", value: "#00FF00" },
]

const EXAM_BOARDS = ["AQA", "Edexcel", "OCR", "WJEC", "CIE", "IB", "Other"]

interface SubjectFormProps {
  subject?: any
  onClose: () => void
}

export function SubjectForm({ subject, onClose }: SubjectFormProps) {
  const { actions } = useApp()
  const [formData, setFormData] = useState({
    name: subject?.name || "",
    color: subject?.color || COLORS[0].value,
    grade: subject?.grade || "",
    target: subject?.target || "",
    credits: subject?.credits || 1,
    examBoard: subject?.examBoard || EXAM_BOARDS[0],
    teacher: subject?.teacher || "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name.trim()) return

    try {
      if (subject) {
        await actions.updateSubject({ ...subject, ...formData })
      } else {
        await actions.addSubject(formData)
      }
      onClose()
    } catch (error) {
      console.error("Failed to save subject:", error)
    }
  }

  return (
    <ModalContent className="max-w-lg">
      <ModalHeader>
        <ModalTitle className="flex items-center gap-2 text-base">
          <BookOpen className="h-4 w-4" />
          {subject ? "EDIT SUBJECT" : "ADD SUBJECT"}
        </ModalTitle>
      </ModalHeader>

      <form onSubmit={handleSubmit} className="space-y-3">
        <LCARSInput
          label="Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Mathematics"
          required
        />

        <div className="grid grid-cols-2 gap-3">
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Color</label>
            <div className="grid grid-cols-3 gap-1">
              {COLORS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  onClick={() => setFormData({ ...formData, color: color.value })}
                  className={`h-6 rounded border transition-all ${
                    formData.color === color.value ? "border-white scale-110" : "border-gray-600 hover:border-gray-400"
                  }`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Board</label>
            <select
              value={formData.examBoard}
              onChange={(e) => setFormData({ ...formData, examBoard: e.target.value })}
              className="w-full h-8 px-2 bg-black border border-cyan-400 text-cyan-100 rounded text-sm"
            >
              {EXAM_BOARDS.map((board) => (
                <option key={board} value={board}>
                  {board}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <LCARSInput
            label="Current"
            value={formData.grade}
            onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
            placeholder="B+"
          />
          <LCARSInput
            label="Target"
            value={formData.target}
            onChange={(e) => setFormData({ ...formData, target: e.target.value })}
            placeholder="A*"
          />
          <div className="space-y-1">
            <label className="block text-xs font-medium text-gray-300 uppercase">Credits</label>
            <input
              type="number"
              min="1"
              max="10"
              value={formData.credits}
              onChange={(e) => setFormData({ ...formData, credits: Number.parseInt(e.target.value) || 1 })}
              className="w-full h-8 px-2 bg-black border border-cyan-400 text-cyan-100 rounded text-sm"
            />
          </div>
        </div>

        <LCARSInput
          label="Teacher"
          value={formData.teacher}
          onChange={(e) => setFormData({ ...formData, teacher: e.target.value })}
          placeholder="Mr. Smith"
        />

        <ModalFooter className="flex gap-2 pt-2">
          <LCARSButton type="button" variant="secondary" onClick={onClose} size="xs">
            Cancel
          </LCARSButton>
          <LCARSButton type="submit" variant="primary" size="xs">
            {subject ? "UPDATE SUBJECT" : "CREATE SUBJECT"}
          </LCARSButton>
        </ModalFooter>
      </form>
    </ModalContent>
  )
}
