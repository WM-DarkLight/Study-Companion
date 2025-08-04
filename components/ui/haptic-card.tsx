"use client"

import type React from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { LCARSCard } from "@/components/ui/lcars-components"

interface HapticCardProps extends React.ComponentProps<typeof LCARSCard> {
  hapticOnHover?: boolean
  hapticOnClick?: boolean
  hapticPattern?: "light" | "medium" | "heavy" | "selection"
}

export function HapticCard({
  children,
  onClick,
  onMouseEnter,
  hapticOnHover = false,
  hapticOnClick = true,
  hapticPattern = "selection",
  ...props
}: HapticCardProps) {
  const haptics = useHaptics()

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hapticOnClick && onClick) {
      haptics.trigger({ pattern: hapticPattern })
    }
    onClick?.(e)
  }

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hapticOnHover) {
      haptics.selection()
    }
    onMouseEnter?.(e)
  }

  return (
    <LCARSCard {...props} onClick={handleClick} onMouseEnter={handleMouseEnter}>
      {children}
    </LCARSCard>
  )
}
