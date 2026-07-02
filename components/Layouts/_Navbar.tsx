"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { Menu, UserRound } from "lucide-react"

import { cn } from "@/lib/utils"
import { navLinks } from "@/constanst/landing"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Separator } from "@/components/ui/separator"

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false)
  const pathname = usePathname()

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/"
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  return (
    <header className="fixed left-1/2 top-5 z-50 w-[92%] max-w-7xl -translate-x-1/2">
      <div className="relative isolate h-[68px]">
        {/* Octagon border */}
        <div className="absolute inset-0 -z-20 clip-octagon-lg bg-border-soft" />

        {/* Octagon background */}
        <div className="absolute inset-px -z-10 clip-octagon-lg bg-card/80 shadow-inner backdrop-blur-xl" />

        {/* Content */}
        <div className="relative flex h-full items-center justify-between px-3 md:px-4">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative h-10 w-10">
              <Image
                src="https://r2.fivemanage.com/nP7g5u2eXrtzTzHX933A6/GatronsDevelopment2.png"
                alt="Gatrons Development"
                fill
                priority
                className="object-contain object-left"
              />
            </div>
            <div className="flex mr-[-20px]">
              <h5 className="font-heading text-md font-black uppercase tracking-[0.08em] text-foreground">
                Gatrons{" "}
                <span className="text-accent">Development</span>
              </h5>
            </div>
          </Link>

          {/* Desktop Menu - Real Center */}
          <nav className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2 lg:flex">
            {navLinks.map((item) => {
              const active = isActive(item.href)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative isolate flex h-10 items-center justify-center px-5",
                    "font-heading text-xs font-bold uppercase tracking-[0.12em]",
                    "transition-colors duration-200",
                    active
                      ? "text-accent"
                      : "text-muted-foreground hover:text-accent"
                  )}
                  style={{ "--dent": "8px" } as React.CSSProperties}
                >
                  {active && (
                    <>
                      <span className="absolute inset-0 -z-20 clip-octagon bg-surface-2" />
                      <span className="absolute inset-px -z-10 clip-octagon bg-accent/10" />
                    </>
                  )}

                  <span className="relative z-10">{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Desktop Action */}
          <div className="hidden items-center gap-2 lg:flex">
            <Button asChild variant="primary" size="sm" className="gap-2">
              <Link href="/admin/login">
                <UserRound className="size-4" />
                Login
              </Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="flex items-center lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="size-5" />
                </Button>
              </SheetTrigger>

              <SheetContent
                side="left"
                className="flex flex-col justify-between border-border-soft bg-card"
              >
                <div>
                  <SheetHeader className="mb-6">
                    <SheetTitle asChild>
                      <Link
                        href="/"
                        onClick={() => setIsOpen(false)}
                        className="flex items-center gap-3"
                      >
                        <div className="relative h-10 w-[150px]">
                          <Image
                            src="https://r2.fivemanage.com/nP7g5u2eXrtzTzHX933A6/GatronsDevelopment2.png"
                            alt="Gatrons Development"
                            fill
                            priority
                            className="object-contain object-left"
                          />
                        </div>
                      </Link>
                    </SheetTitle>
                  </SheetHeader>

                  <nav className="flex flex-col gap-2">
                    {navLinks.map((item) => {
                      const active = isActive(item.href)

                      return (
                        <Button
                          key={item.href}
                          asChild
                          variant={active ? "primary" : "ghost"}
                          className="justify-start font-heading text-sm font-bold uppercase tracking-[0.08em]"
                          onClick={() => setIsOpen(false)}
                        >
                          <Link href={item.href}>{item.label}</Link>
                        </Button>
                      )
                    })}
                  </nav>
                </div>

                <SheetFooter className="flex-col items-stretch gap-3 sm:flex-col">
                  <Separator />

                  <Button
                    asChild
                    variant="primary"
                    className="w-full gap-2"
                    onClick={() => setIsOpen(false)}
                  >
                    <Link href="/admin/login">Login</Link>
                  </Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}