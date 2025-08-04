"use client"

import type React from "react"
import { useHaptics } from "@/hooks/use-haptics"
import { Checkbox } from "@/components/ui/checkbox"

interface HapticCheckboxProps extends React.ComponentProps<typeof Checkbox> {
  hapticOnCheck?: boolean
  hapticOnUncheck?: boolean
}

export function HapticCheckbox({
  onCheckedChange,
  hapticOnCheck = true,
  hapticOnUncheck = true,
  ...props
}: HapticCheckboxProps) {
  const haptics = useHaptics()

  const handleCheckedChange = (checked: boolean) => {
    if (checked && hapticOnCheck) {
      haptics.success()
    } else if (!checked && hapticOnUncheck) {
      haptics.light()
    }
    onCheckedChange?.(checked)
  }

  return <Checkbox {...props} onCheckedChange={handleCheckedChange} />
}
