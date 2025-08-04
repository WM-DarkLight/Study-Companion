"use client"

import { useCallback, useEffect, useRef } from "react"
import { useHaptics } from "@/hooks/use-haptics"

interface AutoSaveOptions {
  delay?: number
  onSave?: () => Promise<void>
  onSuccess?: () => void
  onError?: (error: Error) => void
}

export function useAutoSave(data: any, options: AutoSaveOptions = {}) {
  const { delay = 2000, onSave, onSuccess, onError } = options
  const timeoutRef = useRef<NodeJS.Timeout | null>(null)
  const lastSavedRef = useRef<string>("")
  const haptics = useHaptics()

  const triggerSave = useCallback(async () => {
    if (!onSave) return

    try {
      await onSave()
      if (haptics.isSupported) {
        haptics.light() // Subtle save confirmation
      }
      onSuccess?.()
    } catch (error) {
      if (haptics.isSupported) {
        haptics.error()
      }
      onError?.(error as Error)
    }
  }, [onSave, onSuccess, onError, haptics])

  useEffect(() => {
    const currentData = JSON.stringify(data)

    if (currentData !== lastSavedRef.current && lastSavedRef.current !== "") {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }

      timeoutRef.current = setTimeout(() => {
        triggerSave()
        lastSavedRef.current = currentData
      }, delay)
    } else if (lastSavedRef.current === "") {
      lastSavedRef.current = currentData
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [data, delay, triggerSave])

  return { triggerSave }
}
