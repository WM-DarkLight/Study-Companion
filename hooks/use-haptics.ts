"use client"

import { useCallback } from "react"

type HapticPattern = "light" | "medium" | "heavy" | "success" | "warning" | "error" | "selection" | "impact"

interface HapticOptions {
  pattern?: HapticPattern
  duration?: number
  intensity?: number
}

export function useHaptics() {
  const isHapticsSupported = useCallback(() => {
    return (
      typeof window !== "undefined" &&
      "navigator" in window &&
      ("vibrate" in navigator || "hapticFeedback" in navigator)
    )
  }, [])

  const getVibrationPattern = useCallback((pattern: HapticPattern): number | number[] => {
    switch (pattern) {
      case "light":
        return 10
      case "medium":
        return 20
      case "heavy":
        return 50
      case "success":
        return [10, 50, 10, 50, 10]
      case "warning":
        return [20, 100, 20]
      case "error":
        return [50, 100, 50, 100, 50]
      case "selection":
        return 5
      case "impact":
        return [10, 20, 30]
      default:
        return 15
    }
  }, [])

  const triggerHaptic = useCallback(
    (options: HapticOptions = {}) => {
      if (!isHapticsSupported()) return

      const { pattern = "light" } = options

      try {
        // Modern Haptic Feedback API (iOS Safari, some Android browsers)
        if ("hapticFeedback" in navigator) {
          const hapticFeedback = (navigator as any).hapticFeedback
          switch (pattern) {
            case "light":
            case "selection":
              hapticFeedback?.impact?.({ intensity: "light" })
              break
            case "medium":
              hapticFeedback?.impact?.({ intensity: "medium" })
              break
            case "heavy":
            case "impact":
              hapticFeedback?.impact?.({ intensity: "heavy" })
              break
            case "success":
              hapticFeedback?.notification?.({ type: "success" })
              break
            case "warning":
              hapticFeedback?.notification?.({ type: "warning" })
              break
            case "error":
              hapticFeedback?.notification?.({ type: "error" })
              break
          }
          return
        }

        // Fallback to Vibration API
        if ("vibrate" in navigator) {
          const vibrationPattern = getVibrationPattern(pattern)
          navigator.vibrate(vibrationPattern)
        }
      } catch (error) {
        // Silently fail if haptics are not supported or blocked
        console.debug("Haptic feedback not available:", error)
      }
    },
    [isHapticsSupported, getVibrationPattern],
  )

  // Convenience methods for common patterns
  const light = useCallback(() => triggerHaptic({ pattern: "light" }), [triggerHaptic])
  const medium = useCallback(() => triggerHaptic({ pattern: "medium" }), [triggerHaptic])
  const heavy = useCallback(() => triggerHaptic({ pattern: "heavy" }), [triggerHaptic])
  const success = useCallback(() => triggerHaptic({ pattern: "success" }), [triggerHaptic])
  const warning = useCallback(() => triggerHaptic({ pattern: "warning" }), [triggerHaptic])
  const error = useCallback(() => triggerHaptic({ pattern: "error" }), [triggerHaptic])
  const selection = useCallback(() => triggerHaptic({ pattern: "selection" }), [triggerHaptic])
  const impact = useCallback(() => triggerHaptic({ pattern: "impact" }), [triggerHaptic])

  return {
    isSupported: isHapticsSupported(),
    trigger: triggerHaptic,
    light,
    medium,
    heavy,
    success,
    warning,
    error,
    selection,
    impact,
  }
}
