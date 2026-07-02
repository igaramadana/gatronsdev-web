import * as React from "react"
import { Slot, Slottable } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "isolate group/button relative inline-flex shrink-0 items-center justify-center gap-2",
    "overflow-hidden border-0 bg-transparent outline-none select-none",
    "transition-all duration-200",
    "focus-visible:ring-2 focus-visible:ring-accent/40",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-background",
    "active:not-aria-[haspopup]:translate-y-px",
    "disabled:pointer-events-none disabled:opacity-50",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0",
    "[&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: "",
        secondary: "",
        outline: "",
        ghost: "",
        destructive: "",
        link: "",
      },
      size: {
        default: "h-[42px] px-5 py-3",
        xs: "h-8 px-3 py-2",
        sm: "h-9 px-4 py-2",
        lg: "h-12 px-6 py-3.5",
        xl: "h-14 px-8 py-4",
        icon: "size-[42px] p-0",
        "icon-sm": "size-9 p-0",
        "icon-lg": "size-12 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

const buttonTextVariants = cva(
  [
    "font-heading font-bold uppercase leading-none tracking-[0.06em]",
    "transition-colors duration-200",
  ].join(" "),
  {
    variants: {
      variant: {
        primary: "text-white",
        secondary: "text-fg-muted hover:text-white",
        outline: "text-fg-muted hover:text-white",
        ghost: "text-fg-muted hover:text-white",
        destructive: "text-destructive hover:text-white",
        link: "text-accent hover:text-white",
      },
      size: {
        default: "text-xs",
        xs: "text-[10px]",
        sm: "text-[11px]",
        lg: "text-xs",
        xl: "text-sm",
        icon: "text-xs",
        "icon-sm": "text-xs",
        "icon-lg": "text-xs",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
)

type ButtonProps = React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
    dentSize?: number
  }

function Button({
  className,
  variant = "primary",
  size = "default",
  asChild = false,
  dentSize = 9,
  children,
  style,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button"

  if (variant === "link") {
    return (
      <Comp
        data-slot="button"
        data-variant={variant}
        data-size={size}
        className={cn(
          "inline-flex items-center justify-center gap-2 bg-transparent p-0 outline-none",
          "focus-visible:ring-2 focus-visible:ring-accent/40",
          buttonTextVariants({ variant, size }),
          className
        )}
        {...props}
      >
        <Slottable>{children}</Slottable>
      </Comp>
    )
  }

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(
        buttonVariants({ variant, size }),
        buttonTextVariants({ variant, size }),
        className
      )}
      style={
        {
          "--dent": `${dentSize}px`,
          ...style,
        } as React.CSSProperties
      }
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 clip-octagon transition-colors duration-200",
          variant === "primary" && "bg-accent",
          variant === "secondary" &&
            "bg-border-muted group-hover/button:bg-accent",
          variant === "outline" &&
            "bg-border-muted group-hover/button:bg-accent",
          variant === "ghost" &&
            "bg-transparent group-hover/button:bg-border-muted",
          variant === "destructive" && "bg-destructive"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-px clip-octagon transition-colors duration-200",
            variant === "primary" &&
              "bg-[rgba(46,56,39,0.5)] group-hover/button:bg-[rgba(46,56,39,0.68)]",
            variant === "secondary" &&
              "bg-bg-elevated group-hover/button:bg-bg-elevated-2",
            variant === "outline" &&
              "bg-background group-hover/button:bg-bg-elevated",
            variant === "ghost" &&
              "bg-background group-hover/button:bg-white/[0.06]",
            variant === "destructive" &&
              "bg-background group-hover/button:bg-destructive/15"
          )}
        />
      </span>

      <Slottable>{children}</Slottable>
    </Comp>
  )
}

export { Button, buttonVariants }