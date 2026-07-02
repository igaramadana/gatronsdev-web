"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export type CatalogFormState = {
  message?: string;
  fieldErrors?: {
    name?: string;
    slug?: string;
    price?: string;
    originalPrice?: string;
  };
};

const validStatuses = ["DRAFT", "PUBLISHED", "ARCHIVED"] as const;

type CatalogStatusValue = (typeof validStatuses)[number];

async function requireAdminSession() {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  return session;
}

function normalizeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseOptionalNumber(value: FormDataEntryValue | null) {
  const rawValue = String(value ?? "").trim();

  if (!rawValue) {
    return null;
  }

  const numberValue = Number(rawValue);

  if (!Number.isFinite(numberValue)) {
    return NaN;
  }

  return Math.max(0, Math.round(numberValue));
}

function parseFeatures(value: FormDataEntryValue | null) {
  return String(value ?? "")
    .split("\n")
    .map((feature) => feature.trim())
    .filter(Boolean);
}

function parseCatalogForm(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const rawSlug = String(formData.get("slug") ?? "").trim();
  const slug = normalizeSlug(rawSlug || name);
  const shortDescription = String(formData.get("shortDescription") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim() || "General";
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  const price = parseOptionalNumber(formData.get("price"));
  const originalPrice = parseOptionalNumber(formData.get("originalPrice"));
  const features = parseFeatures(formData.get("features"));
  const demoUrl = String(formData.get("demoUrl") ?? "").trim();
  const documentationUrl = String(formData.get("documentationUrl") ?? "").trim();
  const isFeatured = formData.get("isFeatured") === "on";
  const rawStatus = String(formData.get("status") ?? "DRAFT").trim();
  const status: CatalogStatusValue = validStatuses.includes(rawStatus as CatalogStatusValue)
    ? (rawStatus as CatalogStatusValue)
    : "DRAFT";

  const fieldErrors: CatalogFormState["fieldErrors"] = {};

  if (!name) {
    fieldErrors.name = "Nama produk wajib diisi.";
  }

  if (!slug) {
    fieldErrors.slug = "Slug wajib diisi.";
  }

  if (price === null || Number.isNaN(price)) {
    fieldErrors.price = "Harga wajib berupa angka valid.";
  }

  if (Number.isNaN(originalPrice)) {
    fieldErrors.originalPrice = "Harga awal wajib berupa angka valid.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      data: null,
      fieldErrors,
    };
  }

  return {
    data: {
      name,
      slug,
      shortDescription: shortDescription || null,
      description: description || null,
      category,
      imageUrl: imageUrl || null,
      price: price ?? 0,
      originalPrice,
      features,
      demoUrl: demoUrl || null,
      documentationUrl: documentationUrl || null,
      isFeatured,
      status,
    },
    fieldErrors: {},
  };
}

function getCatalogMutationError(error: unknown) {
  const message = error instanceof Error ? error.message : "";

  if (message.includes("Unique constraint") || message.includes("P2002")) {
    return "Slug sudah dipakai. Gunakan slug lain.";
  }

  return "Gagal menyimpan catalog. Cek kembali data yang kamu isi.";
}

export async function createCatalogAction(
  _prevState: CatalogFormState,
  formData: FormData
): Promise<CatalogFormState> {
  await requireAdminSession();

  const parsed = parseCatalogForm(formData);

  if (!parsed.data) {
    return {
      message: "Beberapa field belum valid.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  try {
    await prisma.catalogItem.create({
      data: parsed.data,
    });
  } catch (error) {
    return {
      message: getCatalogMutationError(error),
    };
  }

  revalidatePath("/admin/catalog");
  revalidatePath("/catalog");
  redirect("/admin/catalog");
}

export async function updateCatalogAction(
  _prevState: CatalogFormState,
  formData: FormData
): Promise<CatalogFormState> {
  await requireAdminSession();

  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    return {
      message: "Catalog tidak ditemukan.",
    };
  }

  const parsed = parseCatalogForm(formData);

  if (!parsed.data) {
    return {
      message: "Beberapa field belum valid.",
      fieldErrors: parsed.fieldErrors,
    };
  }

  try {
    await prisma.catalogItem.update({
      where: { id },
      data: parsed.data,
    });
  } catch (error) {
    return {
      message: getCatalogMutationError(error),
    };
  }

  revalidatePath("/admin/catalog");
  revalidatePath("/catalog");
  redirect("/admin/catalog");
}

export async function deleteCatalogAction(formData: FormData) {
  await requireAdminSession();

  const id = String(formData.get("id") ?? "").trim();

  if (!id) {
    redirect("/admin/catalog");
  }

  await prisma.catalogItem.delete({
    where: { id },
  });

  revalidatePath("/admin/catalog");
  revalidatePath("/catalog");
  redirect("/admin/catalog");
}
