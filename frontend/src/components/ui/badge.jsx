import * as React from "react"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground text-xs uppercase tracking-wider px-2 py-1",
        secondary:
          "bg-secondary text-secondary-foreground text-xs px-2 py-1",
        destructive:
          "bg-destructive text-destructive-foreground text-xs px-2 py-1",
        outline: 
          "border border-border text-foreground text-xs px-2 py-1",
        // Sale - Bold, attention-grabbing
        sale:
          "bg-sale text-sale-foreground text-xs font-bold uppercase tracking-wider px-2 py-1",
        // Best seller
        bestseller:
          "bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider px-2 py-1",
        // Accent
        accent:
          "bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider px-2 py-1",
        // Success
        success:
          "bg-success text-success-foreground text-xs font-semibold px-2 py-1",
        // Warning
        warning:
          "bg-warning text-warning-foreground text-xs font-semibold px-2 py-1",
        // Stock status badges
        "in-stock":
          "bg-success/10 text-success text-xs font-semibold px-2 py-1",
        "low-stock":
          "bg-warning/10 text-warning text-xs font-semibold px-2 py-1",
        "out-of-stock":
          "bg-destructive/10 text-destructive text-xs font-semibold px-2 py-1",
        // Tag - Subtle
        tag:
          "bg-muted text-muted-foreground text-xs px-2 py-1 border border-border",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function Badge({
  className,
  variant,
  ...props
}) {
  return (<div className={cn(badgeVariants({ variant }), className)} {...props} />);
}

export { Badge, badgeVariants }
