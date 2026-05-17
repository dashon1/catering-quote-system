import * as React from "react"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

const Button = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: string; size?: string }>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:opacity-50 disabled:pointer-events-none"

    const variants = {
      default: "bg-slate-900 text-white hover:bg-slate-800",
      outline: "border border-gray-300 bg-white hover:bg-gray-50 text-gray-700",
      secondary: "bg-gray-200 text-gray-900 hover:bg-gray-300",
    }

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-9 px-3",
      lg: "h-12 px-8 text-lg",
    }

    return (
      <button
        className={cn(baseStyles, variants[variant as keyof typeof variants] || variants.default, sizes[size as keyof typeof sizes] || sizes.default, className)}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }