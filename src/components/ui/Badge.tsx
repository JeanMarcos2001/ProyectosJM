import * as React from "react"
import { cn } from "@/src/lib/utils"

export interface BadgeProps {
  className?: string;
  variant?: 'urgent' | 'high' | 'medium' | 'low' | 'none' | 'outline' | 'default';
  children?: React.ReactNode;
}

function Badge({ className, variant = 'default', children }: BadgeProps) {
  const variants = {
    urgent: 'bg-red-100 text-red-800',
    high: 'bg-orange-100 text-orange-800',
    medium: 'bg-purple-100 text-purple-800',
    low: 'bg-green-100 text-green-800',
    none: 'bg-gray-100 text-gray-800',
    outline: 'border border-gray-200 text-gray-800',
    default: 'bg-gray-100 text-gray-800',
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2",
        variants[variant],
        className
      )}
    >
      {children}
    </div>
  )
}

export { Badge }
