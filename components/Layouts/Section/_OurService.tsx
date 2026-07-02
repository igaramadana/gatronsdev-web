"use client"

import Link from "next/link"
import {
  ArrowRight,
  Code2,
  Gauge,
  Headset,
  MonitorSmartphone,
  ShieldCheck,
  Wrench,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card"
import { WarpBackground } from "@/components/ui/warp-background"
import { LineShadowText } from "@/components/ui/line-shadow-text"
import { KineticText } from "@/components/ui/kinetic-text"

const services = [
  {
    icon: Code2,
    title: "Script Development",
    description:
      "Custom standalone or framework-based (ESX/QB/QBOX/Custom) scripts tailored to your server's needs",
    features: ["ESX, Qbox / QBCore Base", "Clean Code", "Optimized Resource"],
  },
  {
    icon: MonitorSmartphone,
    title: "Modern NUI Design",
    description:
      "Redesign your NUI interface using React, TypeScript, Vite, and TailwindCSS to give your server UI a modern, clean, and premium look.",
    features: ["React UI", "Responsive Layout", "HTML, CSS, JS"],
  },
  {
    icon: ShieldCheck,
    title: "Secure Server Events",
    description:
      "Helps improve the event server so that it is more secure, less vulnerable to exploitation by cheaters, and remains stable for use on live servers.",
    features: ["Server Validation", "Anti Exploit Logic", "Safe Callback"],
  },
  {
    icon: Gauge,
    title: "Performance Optimization",
    description:
      "Optimize resources to make the system run more efficiently, reduce lag, fix heavy loops, and ensure the script runs smoothly.”",
    features: ["Low Resmon", "Better Threading", "Optimized Logic"],
  },
  {
    icon: Wrench,
    title: "Script Rework",
    description:
      "Rewrite the old script to make it cleaner, more modern, and compatible with the latest dependencies, such as ox_lib, ox_inventory, and ox_target.",
    features: ["ox_lib Support", "ox_target Interaction", "Code Refactor"],
  },
  {
    icon: Headset,
    title: "Maintenance Support",
    description:
      "Support the development and maintenance of scripts to ensure the server remains up to date, bugs are fixed quickly, and the system remains stable.",
    features: ["Bug Fixing", "Monthly Update", "Developer Support"],
  },
]

export function OurServicesSection() {
  return (
    <section id="services" className="relative isolate overflow-hidden bg-background py-24">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 -z-20 h-[420px] w-[720px] -translate-x-1/2 bg-[radial-gradient(circle,rgba(80,200,120,0.14),transparent_65%)]" />
      <div className="absolute inset-x-0 top-0 -z-20 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="relative isolate mx-auto mb-5 inline-flex h-10 items-center px-5"
            style={{ "--dent": "9px" } as React.CSSProperties}
          >
            <div className="absolute inset-0 -z-20 clip-octagon bg-accent/50" />
            <div className="absolute inset-px -z-10 clip-octagon bg-card/80 backdrop-blur-xl" />

            <span className="font-heading text-[11px] font-bold uppercase tracking-[0.16em] text-accent">
              Our Service
            </span>
          </div>

          <h2 className="font-heading text-3xl font-black uppercase leading-none tracking-[-0.04em] text-foreground sm:text-5xl">
            <div className="relative flex justify-center">
              <KineticText text="Services Built For" className="text-white tracking-[-5%] [font-optical-sizing:auto]"/>
            </div>
            <span className="block">
              <LineShadowText className="inline-block italic whitespace-nowrap text-accent" shadowColor="#ffffff">
                {"FiveM\u00A0Development"}
              </LineShadowText>
            </span>
          </h2>

          <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
            Gatrons Development focuses on creating, redesigning, reworking, and
            optimizing FiveM scripts that want to be more
            modern, secure, and stable.
          </p>
        </div>

        {/* Services Grid */}
        <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon

            return (
              <article
                key={service.title}
                className="group relative isolate flex min-h-[320px] flex-col px-6 py-6"
                style={{ "--dent": "14px" } as React.CSSProperties}
              >
                <div className="absolute inset-0 -z-20 clip-octagon bg-border-soft transition-colors group-hover:bg-accent/60" />
                <div className="absolute inset-px -z-10 clip-octagon bg-card/70 backdrop-blur-xl transition-colors group-hover:bg-card" />

                <div className="flex flex-1 flex-col">
                  <div
                    className="relative isolate mb-6 flex size-13 items-center justify-center text-accent"
                    style={{ "--dent": "10px" } as React.CSSProperties}
                  >
                    <div className="absolute inset-0 -z-20 clip-octagon bg-accent/30" />
                    <div className="absolute inset-px -z-10 clip-octagon bg-accent/10 transition-colors group-hover:bg-accent/15" />
                    <Icon className="size-6" />
                  </div>

                  <h3 className="font-heading text-xl font-black uppercase leading-none tracking-[-0.02em] text-foreground">
                    {service.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-6 space-y-2">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <span
                          className="size-2 shrink-0 bg-accent"
                          style={{
                            clipPath:
                              "polygon(50% 0, 100% 50%, 50% 100%, 0 50%)",
                          }}
                        />
                        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-muted-foreground">
                          {feature}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {/* CTA */}
        <div className="mt-16">
        <div className="overflow-hidden">
            <WarpBackground>
            <Card
                className="relative isolate overflow-hidden border-0 bg-transparent shadow-none"
                style={{ "--dent": "16px" } as React.CSSProperties}
            >
                <div className="absolute inset-0 -z-20 clip-octagon bg-border-soft" />
                <div className="absolute inset-px -z-10 clip-octagon bg-card/85 backdrop-blur-xl" />

                <CardContent className="flex flex-col items-center px-6 py-10 text-center sm:px-10 sm:py-12">
                <CardTitle className="font-heading text-2xl font-black uppercase leading-none tracking-[-0.03em] text-foreground sm:text-4xl">
                    Need Custom Script For Your Server?
                </CardTitle>

                <CardDescription className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                    Discuss your server needs with us, and we’ll help you build a system tailored to your roleplay flow, UI, framework, and server dependencies.
                </CardDescription>

                <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
                    <Button asChild variant="primary" size="lg" className="gap-2">
                    <Link href="/catalog">
                        Explore Services
                        <ArrowRight className="size-4" />
                    </Link>
                    </Button>

                    <Button asChild variant="outline" size="lg" className="gap-2">
                    <Link href="#contact">Contact Us</Link>
                    </Button>
                </div>
                </CardContent>
            </Card>
            </WarpBackground>
        </div>
        </div>
      </div>
    </section>
  )
}