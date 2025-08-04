"use client"

import type React from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { LCARSButton } from "@/components/ui/lcars-components"

interface HapticButtonProps extends React.ComponentProps<typeof LCARSButton> {
  hapticPattern?: "light" | "medium" | "heavy" | "success" | "warning" | "error" | "selection" | "impact"
  hapticOnHover?: boolean
  hapticOnPress?: boolean
}

export function HapticButton({
  children,
  onClick,
  onMouseEnter,
  onMouseDown,
  hapticPattern = "light",
  hapticOnHover = false,
  hapticOnPress = true,
  ...props
}: HapticButtonProps) {
  const haptics = useHaptics()

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (hapticOnPress) {
      haptics.trigger({ pattern: hapticPattern })
    }
    onClick?.(e)
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (hapticOnHover) {
      haptics.selection()
    }
    onMouseEnter?.(e)
  }

  const handleMouseDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (hapticOnPress) {
      haptics.trigger({ pattern: hapticPattern })
    }
    onMouseDown?.(e)
  }

  return (
    <LCARSButton {...props} onClick={handleClick} onMouseEnter={handleMouseEnter} onMouseDown={handleMouseDown}>
      {children}
    </LCARSButton>
  )
}
