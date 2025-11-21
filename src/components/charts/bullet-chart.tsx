"use client"

import { cn } from "@/lib/utils"

interface BulletChartProps {
  value: number
  goal: number
  maxValue: number
}

export function BulletChart({ value, goal, maxValue }: BulletChartProps) {
  const valuePercentage = (value / maxValue) * 100
  const goalPercentage = (goal / maxValue) * 100
  const hasMetGoal = value >= goal

  return (
    <div className="relative h-4 w-full rounded-full bg-muted">
      {/* Actual Value Bar */}
      <div
        className={cn(
          "absolute h-4 rounded-full",
          hasMetGoal ? "bg-green-500" : "bg-primary"
        )}
        style={{ width: `${Math.min(valuePercentage, 100)}%` }}
      />
      {/* Target Marker */}
      <div
        className="absolute top-0 h-4 w-1 bg-foreground rounded-full -translate-x-1/2"
        style={{ left: `${goalPercentage}%` }}
        title={`Goal: ${goal}`}
      />
    </div>
  )
}
