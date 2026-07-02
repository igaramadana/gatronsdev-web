import * as React from "react"

import { cn } from "@/lib/utils"

type InputSize = "default" | "sm" | "lg"

type InputProps = React.ComponentProps<"input"> & {
  inputSize?: InputSize
  leftIcon?: React.ReactNode
  rightIcon?: React.ReactNode
  error?: boolean
  dentSize?: number
}

function Input({
  className,
  type = "text",
  inputSize = "default",
  leftIcon,
  rightIcon,
  error = false,
  dentSize = 9,
  style,
  ...props
}: InputProps) {
  return (
    <div
      data-slot="input-wrapper"
      data-size={inputSize}
      data-error={error}
      className={cn(
        "group/input relative isolate w-full",
        "data-[size=sm]:[--input-height:2.25rem]",
        "data-[size=default]:[--input-height:3rem]",
        "data-[size=lg]:[--input-height:3.25rem]"
      )}
      style={
        {
          "--dent": `${dentSize}px`,
          ...style,
        } as React.CSSProperties
      }
    >
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-20 clip-octagon transition-colors duration-200",
          error
            ? "bg-destructive"
            : "bg-border-muted group-focus-within/input:bg-accent"
        )}
      />

      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-px -z-10 clip-octagon transition-colors duration-200",
          "bg-input group-focus-within/input:bg-bg-elevated"
        )}
      />

      {leftIcon ? (
        <div className="pointer-events-none absolute left-4 top-1/2 z-[2] flex -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within/input:text-accent">
          {leftIcon}
        </div>
      ) : null}

      <input
        type={type}
        data-slot="input"
        aria-invalid={error || props["aria-invalid"]}
        className={cn(
          "relative z-[1] h-[var(--input-height)] w-full min-w-0 bg-transparent",
          "px-4 py-2 text-sm text-white outline-none transition-colors",
          "placeholder:text-muted-foreground",
          "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
          "file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
          leftIcon && "pl-11",
          rightIcon && "pr-12",
          inputSize === "sm" && "text-xs",
          inputSize === "lg" && "text-sm",
          className
        )}
        {...props}
      />

      {rightIcon ? (
        <div className="absolute right-4 top-1/2 z-[2] flex -translate-y-1/2 text-muted-foreground transition-colors duration-200 group-focus-within/input:text-accent">
          {rightIcon}
        </div>
      ) : null}
    </div>
  )
}

export { Input }