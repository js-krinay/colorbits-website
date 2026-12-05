import * as React from "react"
import { cn } from "@/lib/utils"

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "flex field-sizing-content min-h-32 w-full px-3 py-2.5 text-base rounded-md border-2 border-charcoal bg-white text-charcoal transition-colors placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:bg-error-wash",
        className
      )}
      {...props}
    />
  )
}

export { Textarea }
