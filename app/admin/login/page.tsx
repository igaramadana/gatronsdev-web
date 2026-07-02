import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { AdminLoginForm } from "@/components/admin/login-form";

export default async function AdminLoginPage() {
  const session = await auth();

  if (session?.user) {
    redirect("/admin/catalog");
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-10 text-foreground">
      <div className="pointer-events-none absolute left-1/2 top-[-180px] h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-[-180px] right-[-120px] h-[380px] w-[380px] rounded-full bg-accent/5 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-10 lg:grid-cols-[1fr_420px]">
        <section className="hidden lg:block">
          <p className="font-heading text-xs font-bold uppercase tracking-[0.32em] text-accent">
            Gatrons Development
          </p>

          <h2 className="mt-5 max-w-2xl text-6xl font-black uppercase leading-[0.95] tracking-[-0.06em] text-foreground">
            Simple dashboard for your store catalog.
          </h2>

          <p className="mt-6 max-w-xl text-base leading-7 text-muted-foreground">
            Kelola produk, harga, status publish, link demo, dan dokumentasi dari
            satu admin panel yang ringan dan clean.
          </p>

          <div className="mt-8 grid max-w-xl grid-cols-3 gap-3">
            {[
              ["Auth", "NextAuth"],
              ["ORM", "Prisma"],
              ["DB", "Supabase"],
            ].map(([label, value]) => (
              <div key={label} className="relative isolate overflow-hidden p-4 clip-octagon">
                <div className="absolute inset-0 -z-20 clip-octagon bg-border-soft" />
                <div className="absolute inset-px -z-10 clip-octagon bg-bg-elevated/60" />
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                  {label}
                </p>
                <p className="mt-2 font-heading text-sm font-bold uppercase text-foreground">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>

        <AdminLoginForm />
      </div>
    </main>
  );
}
