"use client";

import { useActionState } from "react";
import { ArrowRight, LockKeyhole, UserRound } from "lucide-react";

import {
  adminLoginAction,
  type AdminLoginState,
} from "@/app/admin/login/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const initialState: AdminLoginState = {
  message: undefined,
};

export function AdminLoginForm() {
  const [state, formAction, isPending] = useActionState(
    adminLoginAction,
    initialState
  );

  return (
    <form
      action={formAction}
      className="relative isolate w-full max-w-[420px] overflow-hidden rounded-none p-px"
    >
      <div className="absolute inset-0 -z-20 clip-octagon-lg bg-border-soft" />
      <div className="absolute inset-px -z-10 clip-octagon-lg bg-card" />

      <div className="relative z-10 p-6 sm:p-8">
        <div className="mb-8">
          <div className="relative isolate mb-5 flex h-12 w-12 items-center justify-center overflow-hidden clip-octagon">
            <div className="absolute inset-0 -z-20 clip-octagon bg-border-soft" />
            <div className="absolute inset-px -z-10 clip-octagon bg-bg-elevated" />
            <span className="font-heading text-lg font-black text-accent">G</span>
          </div>

          <p className="font-heading text-xs font-bold uppercase tracking-[0.24em] text-accent">
            Admin Panel
          </p>

          <h1 className="mt-3 text-3xl font-black uppercase tracking-[-0.04em] text-foreground">
            Welcome Back
          </h1>

          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            Login untuk mengelola catalog dan produk Gatrons Development.
          </p>
        </div>

        {state.message ? (
          <div className="relative isolate mb-5 overflow-hidden px-4 py-3 text-sm text-destructive-foreground clip-octagon">
            <div className="absolute inset-0 -z-20 clip-octagon bg-destructive/30" />
            <div className="absolute inset-px -z-10 clip-octagon bg-destructive/10" />
            {state.message}
          </div>
        ) : null}

        <div className="space-y-4">
          <div>
            <label
              htmlFor="username"
              className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground"
            >
              Username
            </label>
            <Input
              id="username"
              name="username"
              type="text"
              autoComplete="username"
              placeholder="gatrons"
              required
              inputSize="lg"
              leftIcon={<UserRound className="size-4" />}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground"
            >
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
              inputSize="lg"
              leftIcon={<LockKeyhole className="size-4" />}
            />
          </div>

          <Button type="submit" disabled={isPending} size="lg" className="mt-2 w-full">
            {isPending ? "Memproses..." : "Login"}
            <ArrowRight className="size-4" />
          </Button>
        </div>
      </div>
    </form>
  );
}
