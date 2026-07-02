import * as React from "react"

import { cn } from "@/lib/utils"

type CardVariant = "default" | "elevated" | "neon" | "transparent"
type CardSize = "default" | "sm"

type CardProps = React.ComponentProps<"div"> & {
  size?: CardSize
  variant?: CardVariant
  clip?: boolean
  dentSize?: number
}

function Card({
  className,
  size = "default",
  variant = "default",
  clip = true,
  dentSize = 12,
  style,
  ...props
}: CardProps) {
  return (
    <div
      data-slot="card"
      data-size={size}
      data-variant={variant}
      data-clip={clip}
      style={
        {
          "--dent": `${dentSize}px`,
          ...style,
        } as React.CSSProperties
      }
      className={cn(
        "group/card relative isolate flex flex-col gap-(--card-spacing) overflow-hidden",
        "py-(--card-spacing) text-sm text-card-foreground",
        "[--card-spacing:--spacing(4)]",
        "data-[size=sm]:[--card-spacing:--spacing(3)]",
        "has-data-[slot=card-footer]:pb-0",
        "data-[size=sm]:has-data-[slot=card-footer]:pb-0",

        clip
          ? "border-0 bg-transparent"
          : "rounded-xl bg-card ring-1 ring-foreground/10",

        !clip && "*:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl",

        className
      )}
      {...props}
    >
      {clip ? (
        <>
          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 -z-20 clip-octagon transition-colors duration-200",
              variant === "default" && "bg-border",
              variant === "elevated" && "bg-border-muted",
              variant === "neon" && "bg-accent",
              variant === "transparent" && "bg-border-soft"
            )}
          />

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-px -z-10 clip-octagon transition-colors duration-200",
              variant === "default" && "bg-card",
              variant === "elevated" && "bg-bg-elevated",
              variant === "neon" &&
                "bg-[color-mix(in_srgb,var(--accent)_8%,var(--background))]",
              variant === "transparent" && "bg-background/70"
            )}
          />

          <div
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300",
              "bg-[radial-gradient(circle_at_top,rgba(139,229,43,0.14),transparent_42%)]",
              "group-hover/card:opacity-100"
            )}
          />
        </>
      ) : null}

      {props.children}
    </div>
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "group/card-header @container/card-header grid auto-rows-min items-start gap-1 px-(--card-spacing)",
        "has-data-[slot=card-action]:grid-cols-[1fr_auto]",
        "has-data-[slot=card-description]:grid-rows-[auto_auto]",
        "[.border-b]:pb-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn(
        "font-heading text-base font-bold uppercase leading-snug tracking-[0.06em] text-foreground",
        "group-data-[size=sm]/card:text-sm",
        className
      )}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-sm leading-6 text-muted-foreground", className)}
      {...props}
    />
  )
}

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn(
        "col-start-2 row-span-2 row-start-1 self-start justify-self-end",
        className
      )}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-content"
      className={cn("relative z-[1] px-(--card-spacing)", className)}
      {...props}
    />
  )
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "relative z-[1] flex items-center border-t border-white/[0.06] bg-muted/35 p-(--card-spacing)",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
}