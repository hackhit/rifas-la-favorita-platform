import * as React from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { cn } from "@/lib/utils"

export type MessageBoxVariant = "default" | "success" | "warning" | "error" | "info"

interface MessageBoxProps extends React.ComponentProps<"div"> {
  title?: string
  description?: string
  variant?: MessageBoxVariant
  icon?: React.ReactNode
}

const variantStyles: Record<MessageBoxVariant, string> = {
  default: "border-border bg-card",
  success: "border-green-500/50 bg-green-50 dark:bg-green-950/20",
  warning: "border-yellow-500/50 bg-yellow-50 dark:bg-yellow-950/20",
  error: "border-red-500/50 bg-red-50 dark:bg-red-950/20",
  info: "border-blue-500/50 bg-blue-50 dark:bg-blue-950/20",
}

const variantIconStyles: Record<MessageBoxVariant, string> = {
  default: "text-foreground",
  success: "text-green-600 dark:text-green-400",
  warning: "text-yellow-600 dark:text-yellow-400",
  error: "text-red-600 dark:text-red-400",
  info: "text-blue-600 dark:text-blue-400",
}

export function MessageBox({
  title,
  description,
  variant = "default",
  icon,
  className,
  children,
  ...props
}: MessageBoxProps) {
  return (
    <Card
      className={cn(
        variantStyles[variant],
        "transition-all duration-200",
        className
      )}
      {...props}
    >
      {(title || description || icon) && (
        <CardHeader className="pb-2">
          <div className="flex items-start gap-3">
            {icon && (
              <div className={cn("mt-0.5 shrink-0", variantIconStyles[variant])}>
                {icon}
              </div>
            )}
            <div className="flex-1 space-y-1">
              {title && <CardTitle className="text-base">{title}</CardTitle>}
              {description && (
                <CardDescription>{description}</CardDescription>
              )}
            </div>
          </div>
        </CardHeader>
      )}
      {children && <CardContent className="pt-0">{children}</CardContent>}
    </Card>
  )
}

export default MessageBox
