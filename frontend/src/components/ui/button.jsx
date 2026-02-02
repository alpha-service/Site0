import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva } from "class-variance-authority";

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        // Primary - Orange accent, authoritative
        default:
          "bg-accent text-accent-foreground hover:bg-accent-dark uppercase tracking-wider font-bold",
        // Secondary - Deep blue
        secondary:
          "bg-primary text-primary-foreground hover:bg-primary-light",
        // Destructive
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        // Outline - Clean border
        outline:
          "border-2 border-border bg-transparent text-foreground hover:border-accent hover:text-accent",
        // Ghost - Minimal
        ghost: 
          "hover:bg-secondary text-foreground",
        // Link
        link: 
          "text-accent underline-offset-4 hover:underline font-medium",
        // Hero Primary - Large, dominant
        "hero-primary":
          "bg-accent text-accent-foreground hover:bg-accent-dark uppercase tracking-wider font-bold text-base shadow-lg",
        // Hero Secondary - Outlined
        "hero-secondary":
          "border-2 border-white/30 bg-transparent text-white hover:bg-white/10 font-semibold",
        // Quick Add - Product card action
        "quick-add":
          "bg-primary text-primary-foreground hover:bg-primary-light uppercase tracking-wider text-xs font-bold",
        // Success
        success:
          "bg-success text-success-foreground hover:bg-success/90",
      },
      size: {
        default: "h-10 px-5 text-sm",
        sm: "h-8 px-3 text-xs",
        lg: "h-12 px-6 text-sm",
        xl: "h-14 px-8 text-base",
        icon: "h-10 w-10",
        "icon-sm": "h-8 w-8",
        "icon-lg": "h-12 w-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

const Button = React.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
  const Comp = asChild ? Slot : "button"
  return (
    <Comp
      className={cn(buttonVariants({ variant, size, className }))}
      ref={ref}
      {...props} />
  );
})
Button.displayName = "Button"

export { Button, buttonVariants }
