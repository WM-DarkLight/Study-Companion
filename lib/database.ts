interface DBSchema {
  subjects: {
    key: string
    value: Subject
    indexes: { name: string; color: string }
  }
  todos: {
    key: string
    value: Todo
    indexes: { subjectId: string; priority: string; completed: boolean; dueDate: string }
  }
  goals: {
    key: string
    value: Goal
    indexes: { completed: boolean; deadline: string }
  }
  sessions: {
    key: string
    value: StudySession
    indexes: { subjectId: string; date: string; duration: number }
  }
  analytics: {
    key: string
    value: AnalyticsData
    indexes: { date: string; type: string }
  }
}

export interface Subject {
  id: string
  name: string
  color: string
  grade: string
  target: string
  credits: number
  examBoard: string
  teacher: string
  createdAt: Date
  updatedAt: Date
}

export interface Todo {
  id: string
  title: string
  description: string
  subjectId: string
  completed: boolean
  priority: "low" | "medium" | "high" | "critical"
  dueDate: string
  estimatedTime: number
  actualTime?: number
  tags: string[]
  createdAt: Date
  updatedAt: Date
}

export interface Goal {
  id: string
  title: string
  description: string
  target: string
  current: number
  deadline: string
  completed: boolean
  category: "academic" | "personal" | "skill"
  milestones: Milestone[]
  createdAt: Date
  updatedAt: Date
}

export interface Milestone {
  id: string
  title: string
  completed: boolean
  dueDate: string
}

export interface StudySession {
  id: string
  subjectId: string
  duration: number
  date: string
  notes: string
  productivity: number
  type: "study" | "revision" | "practice" | "research"
}

export interface AnalyticsData {
  id: string
  date: string
  type: "daily" | "weekly" | "monthly"
  studyTime: number
  completedTasks: number
  productivity: number
  subjectBreakdown: Record<string, number>
}

class LCARSDatabase {
  private db: IDBDatabase | null = null
  private readonly dbName = "lcars-study-manager"
  private readonly version = 1

  async init(): Promise<void> {
    return new Promise((resolve, reject) => {
      const request = indexedDB.open(this.dbName, this.version)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        resolve()
      }

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result

        // Subjects store
        if (!db.objectStoreNames.contains("subjects")) {
          const subjectStore = db.createObjectStore("subjects", { keyPath: "id" })
          subjectStore.createIndex("name", "name", { unique: false })
          subjectStore.createIndex("color", "color", { unique: false })
        }

        // Todos store
        if (!db.objectStoreNames.contains("todos")) {
          const todoStore = db.createObjectStore("todos", { keyPath: "id" })
          todoStore.createIndex("subjectId", "subjectId", { unique: false })
          todoStore.createIndex("priority", "priority", { unique: false })
          todoStore.createIndex("completed", "completed", { unique: false })
          todoStore.createIndex("dueDate", "dueDate", { unique: false })
        }

        // Goals store
        if (!db.objectStoreNames.contains("goals")) {
          const goalStore = db.createObjectStore("goals", { keyPath: "id" })
          goalStore.createIndex("completed", "completed", { unique: false })
          goalStore.createIndex("deadline", "deadline", { unique: false })
        }

        // Study sessions store
        if (!db.objectStoreNames.contains("sessions")) {
          const sessionStore = db.createObjectStore("sessions", { keyPath: "id" })
          sessionStore.createIndex("subjectId", "subjectId", { unique: false })
          sessionStore.createIndex("date", "date", { unique: false })
          sessionStore.createIndex("duration", "duration", { unique: false })
        }

        // Analytics store
        if (!db.objectStoreNames.contains("analytics")) {
          const analyticsStore = db.createObjectStore("analytics", { keyPath: "id" })
          analyticsStore.createIndex("date", "date", { unique: false })
          analyticsStore.createIndex("type", "type", { unique: false })
        }
      }
    })
  }

  async add<T extends keyof DBSchema>(storeName: T, data: DBSchema[T]["value"]): Promise<void> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readwrite")
      const store = transaction.objectStore(storeName)
      const request = store.add(data)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  async update<T extends keyof DBSchema>(storeName: T, data: DBSchema[T]["value"]): Promise<void> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readwrite")
      const store = transaction.objectStore(storeName)
      const request = store.put(data)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  async delete<T extends keyof DBSchema>(storeName: T, id: string): Promise<void> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readwrite")
      const store = transaction.objectStore(storeName)
      const request = store.delete(id)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve()
    })
  }

  async getAll<T extends keyof DBSchema>(storeName: T): Promise<DBSchema[T]["value"][]> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readonly")
      const store = transaction.objectStore(storeName)
      const request = store.getAll()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  async getByIndex<T extends keyof DBSchema>(
    storeName: T,
    indexName: string,
    value: any,
  ): Promise<DBSchema[T]["value"][]> {
    if (!this.db) throw new Error("Database not initialized")

    return new Promise((resolve, reject) => {
      const transaction = this.db!.transaction([storeName], "readonly")
      const store = transaction.objectStore(storeName)
      const index = store.index(indexName)
      const request = index.getAll(value)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  async query<T extends keyof DBSchema>(
    storeName: T,
    filter?: (item: DBSchema[T]["value"]) => boolean,
  ): Promise<DBSchema[T]["value"][]> {
    const items = await this.getAll(storeName)
    return filter ? items.filter(filter) : items
  }
}

export const database = new LCARSDatabase()
