"use client"

import type React from "react"
import { createContext, useContext, useReducer, useEffect } from "react"
import { database, type Subject, type Todo, type Goal, type StudySession, type AnalyticsData } from "@/lib/database"

interface AppState {
  subjects: Subject[]
  todos: Todo[]
  goals: Goal[]
  sessions: StudySession[]
  analytics: AnalyticsData[]
  loading: boolean
  error: string | null
  filters: {
    subjects: string[]
    priorities: string[]
    completed: boolean | null
    dateRange: { start: string; end: string } | null
  }
  searchQuery: string
  activeView: "dashboard" | "subjects" | "todos" | "goals" | "analytics" | "timer"
}

type AppAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_SUBJECTS"; payload: Subject[] }
  | { type: "SET_TODOS"; payload: Todo[] }
  | { type: "SET_GOALS"; payload: Goal[] }
  | { type: "SET_SESSIONS"; payload: StudySession[] }
  | { type: "SET_ANALYTICS"; payload: AnalyticsData[] }
  | { type: "ADD_SUBJECT"; payload: Subject }
  | { type: "UPDATE_SUBJECT"; payload: Subject }
  | { type: "DELETE_SUBJECT"; payload: string }
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "UPDATE_TODO"; payload: Todo }
  | { type: "DELETE_TODO"; payload: string }
  | { type: "ADD_GOAL"; payload: Goal }
  | { type: "UPDATE_GOAL"; payload: Goal }
  | { type: "DELETE_GOAL"; payload: string }
  | { type: "SET_FILTERS"; payload: Partial<AppState["filters"]> }
  | { type: "SET_SEARCH_QUERY"; payload: string }
  | { type: "SET_ACTIVE_VIEW"; payload: AppState["activeView"] }

const initialState: AppState = {
  subjects: [],
  todos: [],
  goals: [],
  sessions: [],
  analytics: [],
  loading: true,
  error: null,
  filters: {
    subjects: [],
    priorities: [],
    completed: null,
    dateRange: null,
  },
  searchQuery: "",
  activeView: "dashboard",
}

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case "SET_LOADING":
      return { ...state, loading: action.payload }
    case "SET_ERROR":
      return { ...state, error: action.payload }
    case "SET_SUBJECTS":
      return { ...state, subjects: action.payload }
    case "SET_TODOS":
      return { ...state, todos: action.payload }
    case "SET_GOALS":
      return { ...state, goals: action.payload }
    case "SET_SESSIONS":
      return { ...state, sessions: action.payload }
    case "SET_ANALYTICS":
      return { ...state, analytics: action.payload }
    case "ADD_SUBJECT":
      return { ...state, subjects: [...state.subjects, action.payload] }
    case "UPDATE_SUBJECT":
      return {
        ...state,
        subjects: state.subjects.map((s) => (s.id === action.payload.id ? action.payload : s)),
      }
    case "DELETE_SUBJECT":
      return {
        ...state,
        subjects: state.subjects.filter((s) => s.id !== action.payload),
        todos: state.todos.filter((t) => t.subjectId !== action.payload),
      }
    case "ADD_TODO":
      return { ...state, todos: [...state.todos, action.payload] }
    case "UPDATE_TODO":
      return {
        ...state,
        todos: state.todos.map((t) => (t.id === action.payload.id ? action.payload : t)),
      }
    case "DELETE_TODO":
      return { ...state, todos: state.todos.filter((t) => t.id !== action.payload) }
    case "ADD_GOAL":
      return { ...state, goals: [...state.goals, action.payload] }
    case "UPDATE_GOAL":
      return {
        ...state,
        goals: state.goals.map((g) => (g.id === action.payload.id ? action.payload : g)),
      }
    case "DELETE_GOAL":
      return { ...state, goals: state.goals.filter((g) => g.id !== action.payload) }
    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } }
    case "SET_SEARCH_QUERY":
      return { ...state, searchQuery: action.payload }
    case "SET_ACTIVE_VIEW":
      return { ...state, activeView: action.payload }
    default:
      return state
  }
}

const AppContext = createContext<{
  state: AppState
  dispatch: React.Dispatch<AppAction>
  actions: {
    loadData: () => Promise<void>
    addSubject: (subject: Omit<Subject, "id" | "createdAt" | "updatedAt">) => Promise<void>
    updateSubject: (subject: Subject) => Promise<void>
    deleteSubject: (id: string) => Promise<void>
    addTodo: (todo: Omit<Todo, "id" | "createdAt" | "updatedAt">) => Promise<void>
    updateTodo: (todo: Todo) => Promise<void>
    deleteTodo: (id: string) => Promise<void>
    addGoal: (goal: Omit<Goal, "id" | "createdAt" | "updatedAt">) => Promise<void>
    updateGoal: (goal: Goal) => Promise<void>
    deleteGoal: (id: string) => Promise<void>
  }
} | null>(null)

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState)

  useEffect(() => {
    const initDatabase = async () => {
      try {
        await database.init()
        await loadData()
      } catch (error) {
        dispatch({ type: "SET_ERROR", payload: "Failed to initialize database" })
      }
    }
    initDatabase()
  }, [])

  const loadData = async () => {
    try {
      dispatch({ type: "SET_LOADING", payload: true })
      const [subjects, todos, goals, sessions, analytics] = await Promise.all([
        database.getAll("subjects"),
        database.getAll("todos"),
        database.getAll("goals"),
        database.getAll("sessions"),
        database.getAll("analytics"),
      ])

      dispatch({ type: "SET_SUBJECTS", payload: subjects })
      dispatch({ type: "SET_TODOS", payload: todos })
      dispatch({ type: "SET_GOALS", payload: goals })
      dispatch({ type: "SET_SESSIONS", payload: sessions })
      dispatch({ type: "SET_ANALYTICS", payload: analytics })
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: "Failed to load data" })
    } finally {
      dispatch({ type: "SET_LOADING", payload: false })
    }
  }

  const addSubject = async (subjectData: Omit<Subject, "id" | "createdAt" | "updatedAt">) => {
    const subject: Subject = {
      ...subjectData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    await database.add("subjects", subject)
    dispatch({ type: "ADD_SUBJECT", payload: subject })
  }

  const updateSubject = async (subject: Subject) => {
    const updatedSubject = { ...subject, updatedAt: new Date() }
    await database.update("subjects", updatedSubject)
    dispatch({ type: "UPDATE_SUBJECT", payload: updatedSubject })
  }

  const deleteSubject = async (id: string) => {
    await database.delete("subjects", id)
    dispatch({ type: "DELETE_SUBJECT", payload: id })
  }

  const addTodo = async (todoData: Omit<Todo, "id" | "createdAt" | "updatedAt">) => {
    const todo: Todo = {
      ...todoData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    await database.add("todos", todo)
    dispatch({ type: "ADD_TODO", payload: todo })
  }

  const updateTodo = async (todo: Todo) => {
    const updatedTodo = { ...todo, updatedAt: new Date() }
    await database.update("todos", updatedTodo)
    dispatch({ type: "UPDATE_TODO", payload: updatedTodo })
  }

  const deleteTodo = async (id: string) => {
    await database.delete("todos", id)
    dispatch({ type: "DELETE_TODO", payload: id })
  }

  const addGoal = async (goalData: Omit<Goal, "id" | "createdAt" | "updatedAt">) => {
    const goal: Goal = {
      ...goalData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    await database.add("goals", goal)
    dispatch({ type: "ADD_GOAL", payload: goal })
  }

  const updateGoal = async (goal: Goal) => {
    const updatedGoal = { ...goal, updatedAt: new Date() }
    await database.update("goals", updatedGoal)
    dispatch({ type: "UPDATE_GOAL", payload: updatedGoal })
  }

  const deleteGoal = async (id: string) => {
    await database.delete("goals", id)
    dispatch({ type: "DELETE_GOAL", payload: id })
  }

  const actions = {
    loadData,
    addSubject,
    updateSubject,
    deleteSubject,
    addTodo,
    updateTodo,
    deleteTodo,
    addGoal,
    updateGoal,
    deleteGoal,
  }

  return <AppContext.Provider value={{ state, dispatch, actions }}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error("useApp must be used within an AppProvider")
  }
  return context
}
