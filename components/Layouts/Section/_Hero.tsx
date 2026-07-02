"use client"

import Link from "next/link"
import Image from "next/image"
import {
  ArrowRight,
  Code2,
  Palette,
  Sparkles,
  Headset
} from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { InteractiveGridPattern } from "@/components/ui/interactive-grid-pattern"
import { LineShadowText } from "@/components/ui/line-shadow-text"
import { KineticText } from "@/components/ui/kinetic-text"

const heroStats = [
  {
    icon: Code2,
    value: "Expert Logic",
    label: "Clean, optimized code that ensures your server runs smooth.",
  },
  {
    icon: Palette,
    value: "Modern UI",
    label: "We say no to boring interfaces. Sleek, responsive React & HTML based NUI designs.",
  },
  {
    icon: Headset,
    value: "Support",
    label: "Active developer support and monthly maintenance packages to keep you online.",
  },
]

export function HeroSection() {
  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-background pt-32">
      {/* Background Image */}
      <div className="absolute inset-0 -z-30">
        <Image
          src="https://r2.fivemanage.com/nP7g5u2eXrtzTzHX933A6/GatronsDevWallpaper.png"
          alt="Gatrons Development Background"
          fill
          priority
          className="object-cover opacity-35"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 -z-20 bg-background/80" />
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(circle_at_center,rgba(80,200,120,0.16),transparent_45%)]" />
      <div className="absolute inset-x-0 bottom-0 -z-20 h-1/2 bg-gradient-to-t from-background to-transparent" />

      {/* MagicUI Interactive Grid */}
      <InteractiveGridPattern
        className={cn(
          "absolute inset-x-0 inset-y-[-35%] -z-10 h-[180%] skew-y-12",
          "opacity-45",
          "[mask-image:radial-gradient(520px_circle_at_center,white,transparent)]"
        )}
        squares={[40, 40]}
        squaresClassName="hover:fill-accent/20 stroke-accent/20"
      />

      <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-7xl flex-col items-center justify-center px-6 text-center">
        {/* Badge */}
        <div
          className="relative isolate mb-6 inline-flex h-10 items-center gap-2 px-5"
          style={{ "--dent": "9px" } as React.CSSProperties}
        >
          <div className="absolute inset-0 -z-20 clip-octagon bg-accent/50" />
          <div className="absolute inset-px -z-10 clip-octagon bg-card/80 backdrop-blur-xl" />

          <Sparkles className="size-4 text-accent" />
          <span className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
            Gatrons Development Store
          </span>
        </div>

        {/* Title */}
        <h1 className="max-w-5xl font-heading text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-foreground sm:text-6xl lg:text-7xl">
        <div className="relative justify-center">
          <KineticText text="Elevate Your" className="text-white tracking-[-5%] [font-optical-sizing:auto]" />
        </div>
        <span className="block">
            <LineShadowText
            className="inline-block italic whitespace-nowrap text-accent"
            shadowColor="#ffffff"
            >
            {"FiveM\u00A0Server"}
            </LineShadowText>
        </span>
        </h1>

        {/* Description */}
        <p className="mt-6 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
          Professional scripting, UI/UX design, and complete server solutions. We build the impossible for the Grand Theft Auto roleplay community.
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row">
          <Button asChild size="lg" variant="primary" className="gap-2">
            <Link href="/catalog">
              Explore Catalog
              <ArrowRight className="size-4" />
            </Link>
          </Button>

          <Button asChild size="lg" variant="outline" className="gap-2">
            <Link href="#services">Our Services</Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="mt-14 grid w-full max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {heroStats.map((item) => {
            const Icon = item.icon

            return (
              <div
                key={item.label}
                className="relative isolate flex min-h-[170px] sm:min-h-[185px] px-5 py-4 text-left"
                style={{ "--dent": "12px" } as React.CSSProperties}
              >
                <div className="absolute inset-0 -z-20 clip-octagon bg-border-soft" />
                <div className="absolute inset-px -z-10 clip-octagon bg-card/70 backdrop-blur-xl transition-colors hover:bg-card" />

                <div className="flex h-full flex-col items-start justify-center gap-4">
                  <div
                    className="flex size-11 shrink-0 items-center justify-center text-accent"
                    style={{ "--dent": "8px" } as React.CSSProperties}
                  >
                    <div className="absolute size-11 clip-octagon bg-accent/10" />
                    <Icon className="relative z-10 size-5" />
                  </div>

                  <div>
                    <div className="font-heading text-2xl font-black uppercase leading-none text-foreground">
                      {item.value}
                    </div>
                    <div className="mt-1 font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-muted-foreground">
                      {item.label}
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}