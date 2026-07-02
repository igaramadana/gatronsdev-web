"use server";

import { AuthError } from "next-auth";
import { signIn } from "@/auth";

export type AdminLoginState = {
  message?: string;
};

export async function adminLoginAction(
  _prevState: AdminLoginState,
  formData: FormData
): Promise<AdminLoginState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!username || !password) {
    return {
      message: "Username dan password wajib diisi.",
    };
  }

  try {
    await signIn("credentials", {
      username,
      password,
      redirectTo: "/admin/catalog",
    });

    return {};
  } catch (error) {
    if (error instanceof AuthError) {
      return {
        message: "Username atau password salah.",
      };
    }

    throw error;
  }
}
