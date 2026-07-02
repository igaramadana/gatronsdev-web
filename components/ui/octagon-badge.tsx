import * as React from "react";

import { cn } from "@/lib/utils";

type OctagonBadgeProps = React.ComponentProps<"span"> & {
  borderClassName?: string;
  surfaceClassName?: string;
  dentSize?: number;
};

export function OctagonBadge({
  className,
  borderClassName = "bg-border-muted",
  surfaceClassName = "bg-background/85",
  dentSize = 6,
  style,
  children,
  ...props
}: OctagonBadgeProps) {
  return (
    <span
      className={cn(
        "relative isolate inline-flex items-center gap-1.5 overflow-hidden px-3 py-1",
        "font-heading text-[10px] font-bold uppercase tracking-[0.14em]",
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
        className={cn("pointer-events-none absolute inset-0 -z-20 clip-octagon", borderClassName)}
      />
      <span
        aria-hidden="true"
        className={cn("pointer-events-none absolute inset-px -z-10 clip-octagon", surfaceClassName)}
      />
      {children}
    </span>
  );
}
