"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { ArrowLeft, Save } from "lucide-react";

import {
  createCatalogAction,
  updateCatalogAction,
  type CatalogFormState,
} from "@/app/admin/(panel)/catalog/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

type CatalogFormItem = {
  id: string;
  name: string;
  slug: string;
  shortDescription: string | null;
  description: string | null;
  category: string;
  imageUrl: string | null;
  price: number;
  originalPrice: number | null;
  features: string[];
  demoUrl: string | null;
  documentationUrl: string | null;
  isFeatured: boolean;
  status: "DRAFT" | "PUBLISHED" | "ARCHIVED";
};

type CatalogFormProps = {
  mode: "create" | "edit";
  item?: CatalogFormItem;
};

const initialState: CatalogFormState = {
  message: undefined,
  fieldErrors: {},
};

function SubmitButton({ mode }: { mode: CatalogFormProps["mode"] }) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="gap-2">
      <Save className="size-4" />
      {pending ? "Menyimpan..." : mode === "create" ? "Create Catalog" : "Save Changes"}
    </Button>
  );
}

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-xs text-destructive">{message}</p>;
}

function OctagonFieldFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative isolate overflow-hidden clip-octagon-sm ${className}`}>
      <div className="pointer-events-none absolute inset-0 -z-20 clip-octagon-sm bg-border-muted" />
      <div className="pointer-events-none absolute inset-px -z-10 clip-octagon-sm bg-input" />
      {children}
    </div>
  );
}

export function CatalogForm({ mode, item }: CatalogFormProps) {
  const action = mode === "create" ? createCatalogAction : updateCatalogAction;
  const [state, formAction] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-6">
      {item ? <input type="hidden" name="id" value={item.id} /> : null}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-accent">
            Catalog CRUD
          </p>
          <h2 className="mt-2 font-heading text-3xl font-black uppercase tracking-[-0.04em] text-foreground">
            {mode === "create" ? "Create Product" : "Edit Product"}
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Isi detail produk yang akan dikelola di halaman catalog store.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Button asChild variant="outline" className="gap-2">
            <Link href="/admin/catalog">
              <ArrowLeft className="size-4" />
              Back
            </Link>
          </Button>
          <SubmitButton mode={mode} />
        </div>
      </div>

      {state.message ? (
        <div className="relative isolate overflow-hidden px-4 py-3 text-sm text-destructive clip-octagon-sm">
          <div className="pointer-events-none absolute inset-0 -z-20 clip-octagon-sm bg-destructive/30" />
          <div className="pointer-events-none absolute inset-px -z-10 clip-octagon-sm bg-destructive/10" />
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card variant="elevated" dentSize={14}>
          <CardHeader className="border-b border-white/[0.06] pb-5">
            <CardTitle>Product Information</CardTitle>
            <CardDescription>Data utama yang tampil di card dan detail catalog.</CardDescription>
          </CardHeader>

          <CardContent className="space-y-5 pt-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-foreground">
                  Product Name
                </label>
                <Input
                  id="name"
                  name="name"
                  defaultValue={item?.name ?? ""}
                  placeholder="Gatrons HUD"
                  error={Boolean(state.fieldErrors?.name)}
                  required
                />
                <FieldError message={state.fieldErrors?.name} />
              </div>

              <div>
                <label htmlFor="slug" className="mb-2 block text-sm font-medium text-foreground">
                  Slug
                </label>
                <Input
                  id="slug"
                  name="slug"
                  defaultValue={item?.slug ?? ""}
                  placeholder="gatrons-hud"
                  error={Boolean(state.fieldErrors?.slug)}
                />
                <FieldError message={state.fieldErrors?.slug} />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="category" className="mb-2 block text-sm font-medium text-foreground">
                  Category
                </label>
                <Input
                  id="category"
                  name="category"
                  defaultValue={item?.category ?? "General"}
                  placeholder="HUD"
                />
              </div>

              <div>
                <label htmlFor="imageUrl" className="mb-2 block text-sm font-medium text-foreground">
                  Image URL
                </label>
                <Input
                  id="imageUrl"
                  name="imageUrl"
                  defaultValue={item?.imageUrl ?? ""}
                  placeholder="https://..."
                />
              </div>
            </div>

            <div>
              <label htmlFor="shortDescription" className="mb-2 block text-sm font-medium text-foreground">
                Short Description
              </label>
              <Input
                id="shortDescription"
                name="shortDescription"
                defaultValue={item?.shortDescription ?? ""}
                placeholder="Clean FiveM HUD for QBCore/Qbox server."
              />
            </div>

            <div>
              <label htmlFor="description" className="mb-2 block text-sm font-medium text-foreground">
                Description
              </label>
              <OctagonFieldFrame>
                <textarea
                  id="description"
                  name="description"
                  defaultValue={item?.description ?? ""}
                  rows={7}
                  placeholder="Jelaskan detail produk, benefit, dan use case."
                  className="relative z-[1] min-h-[160px] w-full resize-y bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-muted-foreground"
                />
              </OctagonFieldFrame>
            </div>

            <div>
              <label htmlFor="features" className="mb-2 block text-sm font-medium text-foreground">
                Features
              </label>
              <OctagonFieldFrame>
                <textarea
                  id="features"
                  name="features"
                  defaultValue={item?.features.join("\n") ?? ""}
                  rows={6}
                  placeholder={"Responsive NUI\nOptimized client event\nEasy config"}
                  className="relative z-[1] min-h-[130px] w-full resize-y bg-transparent px-4 py-3 text-sm text-white outline-none placeholder:text-muted-foreground"
                />
              </OctagonFieldFrame>
              <p className="mt-2 text-xs text-muted-foreground">Tulis 1 fitur per baris.</p>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card variant="elevated" dentSize={14}>
            <CardHeader className="border-b border-white/[0.06] pb-5">
              <CardTitle>Pricing & Status</CardTitle>
              <CardDescription>Atur harga, publish state, dan badge featured.</CardDescription>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
              <div>
                <label htmlFor="price" className="mb-2 block text-sm font-medium text-foreground">
                  Price
                </label>
                <Input
                  id="price"
                  name="price"
                  type="number"
                  min={0}
                  defaultValue={item?.price ?? 0}
                  error={Boolean(state.fieldErrors?.price)}
                  required
                />
                <FieldError message={state.fieldErrors?.price} />
              </div>

              <div>
                <label htmlFor="originalPrice" className="mb-2 block text-sm font-medium text-foreground">
                  Original Price
                </label>
                <Input
                  id="originalPrice"
                  name="originalPrice"
                  type="number"
                  min={0}
                  defaultValue={item?.originalPrice ?? ""}
                  error={Boolean(state.fieldErrors?.originalPrice)}
                  placeholder="Optional"
                />
                <FieldError message={state.fieldErrors?.originalPrice} />
              </div>

              <div>
                <label htmlFor="status" className="mb-2 block text-sm font-medium text-foreground">
                  Status
                </label>
                <OctagonFieldFrame>
                  <select
                    id="status"
                    name="status"
                    defaultValue={item?.status ?? "DRAFT"}
                    className="relative z-[1] h-12 w-full appearance-none bg-transparent px-4 text-sm text-white outline-none"
                  >
                    <option value="DRAFT">Draft</option>
                    <option value="PUBLISHED">Published</option>
                    <option value="ARCHIVED">Archived</option>
                  </select>
                </OctagonFieldFrame>
              </div>

              <label className="relative isolate flex items-start gap-3 overflow-hidden p-4 clip-octagon-sm">
                <span className="pointer-events-none absolute inset-0 -z-20 clip-octagon-sm bg-border-soft" />
                <span className="pointer-events-none absolute inset-px -z-10 clip-octagon-sm bg-muted/30" />
                <input
                  type="checkbox"
                  name="isFeatured"
                  defaultChecked={item?.isFeatured ?? false}
                  className="mt-1 size-4 accent-[var(--accent)]"
                />
                <span>
                  <span className="block text-sm font-semibold text-foreground">Featured product</span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">
                    Item akan diprioritaskan di list admin dan public catalog.
                  </span>
                </span>
              </label>
            </CardContent>
          </Card>

          <Card variant="elevated" dentSize={14}>
            <CardHeader className="border-b border-white/[0.06] pb-5">
              <CardTitle>Links</CardTitle>
              <CardDescription>URL demo dan dokumentasi produk.</CardDescription>
            </CardHeader>

            <CardContent className="space-y-5 pt-5">
              <div>
                <label htmlFor="demoUrl" className="mb-2 block text-sm font-medium text-foreground">
                  Demo URL
                </label>
                <Input
                  id="demoUrl"
                  name="demoUrl"
                  defaultValue={item?.demoUrl ?? ""}
                  placeholder="https://youtube.com/..."
                />
              </div>

              <div>
                <label htmlFor="documentationUrl" className="mb-2 block text-sm font-medium text-foreground">
                  Documentation URL
                </label>
                <Input
                  id="documentationUrl"
                  name="documentationUrl"
                  defaultValue={item?.documentationUrl ?? ""}
                  placeholder="https://docs.gatrons.dev/..."
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </form>
  );
}
