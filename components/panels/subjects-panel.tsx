"use client"

import { useState } from "react"
import { useApp } from "@/contexts/app-context"
import { LCARSCard, LCARSButton, LCARSBadge } from "@/components/ui/lcars-components"
import { SubjectForm } from "@/components/forms/subject-form"
import { Modal, ModalTrigger } from "@/components/ui/modal"
import { SubjectsSkeleton } from "@/components/ui/loading-skeletons"
import { BookOpen, Edit, Trash2, User, GraduationCap } from "lucide-react"

export function SubjectsPanel() {
  const { state, actions } = useApp()
  const { subjects, loading } = state
  const [editingSubject, setEditingSubject] = useState<any>(null)
  const [showForm, setShowForm] = useState(false)

  const handleDelete = async (id: string) => {
    if (confirm("Delete subject and all related tasks?")) {
      await actions.deleteSubject(id)
    }
  }

  if (loading) {
    return <SubjectsSkeleton />
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between animate-fade-in">
        <div>
          <h2 className="text-lg font-bold text-cyan-400 tracking-wider flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            SUBJECTS
          </h2>
          <div className="bg-cyan-400 h-0.5 w-20 rounded-full mt-1 animate-expand" />
        </div>

        <Modal open={showForm} onOpenChange={setShowForm}>
          <ModalTrigger asChild>
            <LCARSButton variant="primary" size="xs" glow className="bg-cyan-500 hover:bg-cyan-600">
              ADD SUBJECT
            </LCARSButton>
          </ModalTrigger>
          <SubjectForm
            subject={editingSubject}
            onClose={() => {
              setShowForm(false)
              setEditingSubject(null)
            }}
          />
        </Modal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-2">
        {subjects.map((subject, index) => (
          <LCARSCard
            key={subject.id}
            variant="interactive"
            borderColor={subject.color}
            className="p-2 animate-slide-up"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-white text-sm truncate transition-colors duration-200 hover:text-cyan-300">
                    {subject.name}
                  </h3>
                  <div className="flex items-center gap-1 mt-0.5">
                    <LCARSBadge size="xs" style={{ backgroundColor: subject.color, color: "black" }}>
                      {subject.examBoard}
                    </LCARSBadge>
                    <span className="text-xs text-gray-400 transition-colors duration-200">{subject.credits}cr</span>
                  </div>
                </div>

                <div className="flex opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    onClick={() => {
                      setEditingSubject(subject)
                      setShowForm(true)
                    }}
                    className="p-0.5 text-cyan-400 hover:text-cyan-300 transition-all duration-200 hover:scale-110"
                  >
                    <Edit className="h-3 w-3" />
                  </button>
                  <button
                    onClick={() => handleDelete(subject.id)}
                    className="p-0.5 text-red-400 hover:text-red-300 transition-all duration-200 hover:scale-110"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1">
                <div className="text-center transform transition-all duration-300 hover:scale-105">
                  <div className="text-xs text-gray-400">CURRENT</div>
                  <div
                    className="px-1.5 py-0.5 rounded text-black font-bold text-xs transition-all duration-300 hover:shadow-md"
                    style={{ backgroundColor: subject.color }}
                  >
                    {subject.grade || "N/A"}
                  </div>
                </div>
                <div className="text-center transform transition-all duration-300 hover:scale-105">
                  <div className="text-xs text-gray-400">TARGET</div>
                  <div
                    className="px-1.5 py-0.5 rounded border text-xs font-bold transition-all duration-300 hover:shadow-md"
                    style={{ borderColor: subject.color, color: subject.color }}
                  >
                    {subject.target || "N/A"}
                  </div>
                </div>
              </div>

              {subject.teacher && (
                <div className="flex items-center gap-1 text-xs opacity-80 hover:opacity-100 transition-opacity duration-200">
                  <User className="h-2.5 w-2.5 text-gray-400" />
                  <span className="text-gray-300 truncate">{subject.teacher}</span>
                </div>
              )}

              <div className="w-full bg-gray-700 rounded-full h-1 overflow-hidden">
                <div
                  className="h-1 rounded-full transition-all duration-1000 ease-out animate-progress-fill"
                  style={{
                    backgroundColor: subject.color,
                    width: `${Math.random() * 100}%`,
                  }}
                />
              </div>
            </div>
          </LCARSCard>
        ))}

        {subjects.length === 0 && (
          <div className="col-span-full animate-fade-in">
            <LCARSCard className="p-6 text-center">
              <GraduationCap className="h-12 w-12 text-gray-600 mx-auto mb-2 animate-bounce" />
              <h3 className="text-lg font-semibold text-gray-400 mb-1">No Subjects</h3>
              <p className="text-gray-500 text-sm mb-3">Add your first subject to get started.</p>
              <LCARSButton
                variant="primary"
                onClick={() => setShowForm(true)}
                size="xs"
                className="bg-cyan-500 hover:bg-cyan-600"
              >
                ADD SUBJECT
              </LCARSButton>
            </LCARSCard>
          </div>
        )}
      </div>

      {subjects.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <LCARSCard className="p-2 text-center group hover:bg-gray-800/50 transition-colors duration-300">
            <div className="text-lg font-bold text-cyan-400 group-hover:scale-110 transition-transform duration-300">
              {subjects.length}
            </div>
            <div className="text-xs text-gray-400">SUBJECTS</div>
          </LCARSCard>

          <LCARSCard className="p-2 text-center group hover:bg-gray-800/50 transition-colors duration-300">
            <div className="text-lg font-bold text-green-400 group-hover:scale-110 transition-transform duration-300">
              {subjects.reduce((acc, s) => acc + s.credits, 0)}
            </div>
            <div className="text-xs text-gray-400">CREDITS</div>
          </LCARSCard>

          <LCARSCard className="p-2 text-center group hover:bg-gray-800/50 transition-colors duration-300">
            <div className="text-lg font-bold text-purple-400 group-hover:scale-110 transition-transform duration-300">
              {subjects.filter((s) => s.grade).length}
            </div>
            <div className="text-xs text-gray-400">GRADED</div>
          </LCARSCard>

          <LCARSCard className="p-2 text-center group hover:bg-gray-800/50 transition-colors duration-300">
            <div className="text-lg font-bold text-pink-400 group-hover:scale-110 transition-transform duration-300">
              {subjects.filter((s) => s.target).length}
            </div>
            <div className="text-xs text-gray-400">TARGETS</div>
          </LCARSCard>
        </div>
      )}
    </div>
  )
}
