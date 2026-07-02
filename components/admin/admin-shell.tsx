import Link from "next/link";
import { Package, LayoutDashboard, LogOut } from "lucide-react";

import { signOut } from "@/auth";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type AdminShellProps = {
  children: React.ReactNode;
  user: {
    name?: string | null;
    username?: string | null;
  };
};

const navItems = [
  {
    label: "Catalog",
    href: "/admin/catalog",
    icon: Package,
  },
];

export function AdminShell({ children, user }: AdminShellProps) {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="fixed right-[-180px] top-[-180px] -z-10 h-[420px] w-[420px] rounded-full bg-accent/5 blur-3xl" />

      <aside className="fixed left-0 top-0 hidden h-screen w-[280px] border-r border-border-soft bg-background/95 p-5 lg:block">
        <Link href="/admin/catalog" className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center bg-accent text-primary-foreground clip-octagon">
            <LayoutDashboard className="size-5" />
          </div>
          <div>
            <p className="font-heading text-sm font-black uppercase tracking-[0.08em]">
              Gatrons
            </p>
            <p className="text-xs text-muted-foreground">Admin Panel</p>
          </div>
        </Link>

        <nav className="mt-8 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group flex items-center gap-3 px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors clip-octagon",
                  "hover:bg-bg-elevated hover:text-foreground"
                )}
              >
                <Icon className="size-4 text-accent" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      <section className="lg:pl-[280px]">
        <header className="sticky top-0 z-40 border-b border-border-soft bg-background/90 px-4 py-4 backdrop-blur-md sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="font-heading text-[10px] font-bold uppercase tracking-[0.24em] text-accent">
                Dashboard
              </p>
              <h1 className="mt-1 font-heading text-lg font-black uppercase tracking-[0.04em]">
                Catalog Manager
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden text-right sm:block">
                <p className="text-sm font-semibold text-foreground">
                  {user.name ?? user.username ?? "Admin"}
                </p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>

              <form
                action={async () => {
                  "use server";

                  await signOut({ redirectTo: "/admin/login" });
                }}
              >
                <Button type="submit" variant="outline" size="sm" className="gap-2">
                  <LogOut className="size-4" />
                  Logout
                </Button>
              </form>
            </div>
          </div>
        </header>

        <div className="px-4 py-6 sm:px-6 lg:px-8">{children}</div>
      </section>
    </main>
  );
}
