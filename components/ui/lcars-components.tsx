"use client"

import type React from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useHaptics } from "@/hooks/use-haptics"
import { ChevronRight } from "lucide-react"

interface LCARSButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "danger" | "success"
  size?: "xs" | "sm" | "md"
  glow?: boolean
  haptic?: boolean
  hapticPattern?: "light" | "medium" | "heavy" | "success" | "warning" | "error"
}

export function LCARSButton({
  children,
  variant = "primary",
  size = "sm",
  glow = false,
  haptic = true,
  hapticPattern,
  onClick,
  className,
  ...props
}: LCARSButtonProps) {
  const haptics = useHaptics()

  const variants = {
    primary: "bg-gradient-to-r from-cyan-400 to-blue-500 text-black hover:from-cyan-300 hover:to-blue-400",
    secondary: "bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:from-purple-400 hover:to-pink-400",
    danger: "bg-gradient-to-r from-red-500 to-red-600 text-white hover:from-red-400 hover:to-red-500",
    success: "bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-400 hover:to-emerald-400",
  }

  const sizes = {
    xs: "px-2 py-1 text-xs",
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
  }

  const getHapticPattern = () => {
    if (hapticPattern) return hapticPattern
    switch (variant) {
      case "success":
        return "success"
      case "danger":
        return "warning"
      case "secondary":
        return "medium"
      default:
        return "light"
    }
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (haptic && haptics.isSupported) {
      haptics.trigger({ pattern: getHapticPattern() })
    }
    onClick?.(e)
  }

  return (
    <Button
      className={cn(
        "lcars-button font-semibold tracking-wider uppercase transition-all duration-300 ease-out transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2",
        variants[variant],
        sizes[size],
        glow && "shadow-md shadow-cyan-500/20 hover:shadow-lg hover:shadow-cyan-500/30",
        className,
      )}
      onClick={handleClick}
      {...props}
    >
      {children}
      {variant !== "danger" && <ChevronRight className="w-4 h-4" />}
    </Button>
  )
}

interface LCARSCardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "interactive"
  borderColor?: string
  haptic?: boolean
}

export function LCARSCard({
  children,
  variant = "default",
  borderColor = "#00ffff",
  haptic = false,
  onClick,
  className,
  ...props
}: LCARSCardProps) {
  const haptics = useHaptics()

  const variants = {
    default: "bg-gradient-to-br from-gray-900 to-gray-800",
    elevated: "bg-gradient-to-br from-gray-800 to-gray-700 shadow-lg",
    interactive:
      "bg-gradient-to-br from-gray-900 to-gray-800 hover:from-gray-800 hover:to-gray-700 cursor-pointer transform transition-all duration-300 ease-out hover:scale-[1.02] hover:-translate-y-1",
  }

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (haptic && haptics.isSupported && onClick) {
      haptics.selection()
    }
    onClick?.(e)
  }

  return (
    <Card
      className={cn("lcars-card border transition-all duration-300 ease-out", variants[variant], className)}
      style={{ borderColor }}
      onClick={handleClick}
      {...props}
    >
      {children}
    </Card>
  )
}

interface LCARSInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  borderColor?: string
  label?: string
  haptic?: boolean
}

export function LCARSInput({
  borderColor = "#00ffff",
  label,
  haptic = true,
  onFocus,
  className,
  ...props
}: LCARSInputProps) {
  const haptics = useHaptics()

  const handleFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    if (haptic && haptics.isSupported) {
      haptics.selection()
    }
    onFocus?.(e)
  }

  return (
    <div className="space-y-1">
      {label && (
        <label className="block text-xs font-medium text-gray-300 uppercase tracking-wider transition-colors duration-200">
          {label}
        </label>
      )}
      <Input
        className={cn(
          "lcars-input bg-black text-white border focus:ring-1 focus:ring-opacity-50 h-8 transition-all duration-300 ease-out focus:scale-[1.01] focus:-translate-y-0.5",
          className,
        )}
        style={
          {
            borderColor,
            "--tw-ring-color": borderColor + "50",
          } as React.CSSProperties
        }
        onFocus={handleFocus}
        {...props}
      />
    </div>
  )
}

interface LCARSProgressProps {
  value: number
  max: number
  color?: string
  label?: string
  showPercentage?: boolean
}

export function LCARSProgress({ value, max, color = "#00ffff", label, showPercentage = true }: LCARSProgressProps) {
  const percentage = Math.min((value / max) * 100, 100)

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex justify-between items-center">
          <span className="text-xs font-medium text-gray-300 uppercase tracking-wider transition-colors duration-200">
            {label}
          </span>
          {showPercentage && (
            <span className="text-xs text-gray-400 transition-colors duration-200">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
        <div
          className="h-full transition-all duration-700 ease-out relative overflow-hidden"
          style={{
            width: `${percentage}%`,
            backgroundColor: color,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 animate-pulse" />
        </div>
      </div>
    </div>
  )
}

interface LCARSBadgeProps {
  children: React.ReactNode
  variant?: "default" | "success" | "warning" | "danger" | "info"
  size?: "xs" | "sm" | "md"
}

export function LCARSBadge({ children, variant = "default", size = "xs" }: LCARSBadgeProps) {
  const variants = {
    default: "bg-gray-600 text-white",
    success: "bg-green-500 text-black",
    warning: "bg-yellow-500 text-black",
    danger: "bg-red-500 text-white",
    info: "bg-cyan-400 text-black",
  }

  const sizes = {
    xs: "px-1.5 py-0.5 text-xs",
    sm: "px-2 py-0.5 text-xs",
    md: "px-3 py-1 text-sm",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center font-semibold uppercase tracking-wider rounded-full transition-all duration-200 ease-out hover:scale-105",
        variants[variant],
        sizes[size],
      )}
    >
      {children}
    </span>
  )
}
