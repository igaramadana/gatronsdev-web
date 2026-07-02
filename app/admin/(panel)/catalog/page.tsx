import Link from "next/link";
import {
  Edit3,
  ExternalLink,
  FileText,
  Globe2,
  Package,
  Plus,
  Star,
  Tag,
  Trash2,
} from "lucide-react";

import { prisma } from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { OctagonBadge } from "@/components/ui/octagon-badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { deleteCatalogAction } from "./actions";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

const statusStyles: Record<
  string,
  { className: string; borderClassName: string; surfaceClassName: string }
> = {
  DRAFT: {
    className: "text-white/70",
    borderClassName: "bg-white/10",
    surfaceClassName: "bg-white/5",
  },
  PUBLISHED: {
    className: "text-accent",
    borderClassName: "bg-accent/30",
    surfaceClassName: "bg-accent/10",
  },
  ARCHIVED: {
    className: "text-destructive-foreground",
    borderClassName: "bg-destructive/30",
    surfaceClassName: "bg-destructive/10",
  },
};

export default async function AdminCatalogPage() {
  const items = await prisma.catalogItem.findMany({
    orderBy: [{ isFeatured: "desc" }, { createdAt: "desc" }],
  });

  const publishedCount = items.filter((item) => item.status === "PUBLISHED").length;
  const draftCount = items.filter((item) => item.status === "DRAFT").length;
  const featuredCount = items.filter((item) => item.isFeatured).length;

  return (
    <div className="space-y-6">
      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Total Catalog",
            value: items.length,
            icon: Package,
          },
          {
            title: "Published",
            value: publishedCount,
            icon: Globe2,
          },
          {
            title: "Featured",
            value: featuredCount,
            icon: Star,
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <Card key={stat.title} variant="elevated">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between gap-4">
                  <CardDescription className="font-heading text-xs font-bold uppercase tracking-[0.16em]">
                    {stat.title}
                  </CardDescription>
                  <Icon className="size-4 text-accent" />
                </div>
              </CardHeader>
              <CardContent>
                <p className="font-heading text-4xl font-black tracking-[-0.05em] text-foreground">
                  {stat.value}
                </p>
              </CardContent>
            </Card>
          );
        })}
      </section>

      <Card variant="elevated" dentSize={14}>
        <CardHeader className="border-b border-white/[0.06] pb-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle>Catalog Items</CardTitle>
              <CardDescription>
                Create, edit, publish, dan hapus produk yang tampil di public catalog.
              </CardDescription>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild variant="outline" size="sm" className="gap-2">
                <Link href="/catalog">
                  <ExternalLink className="size-4" />
                  Public Catalog
                </Link>
              </Button>

              <Button asChild size="sm" className="gap-2">
                <Link href="/admin/catalog/new">
                  <Plus className="size-4" />
                  Add Product
                </Link>
              </Button>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          {items.length === 0 ? (
            <div className="flex min-h-[360px] flex-col items-center justify-center px-6 text-center">
              <div className="relative isolate mb-4 flex size-14 items-center justify-center overflow-hidden clip-octagon">
                <div className="absolute inset-0 -z-20 clip-octagon bg-border-soft" />
                <div className="absolute inset-px -z-10 clip-octagon bg-bg-elevated" />
                <Package className="size-6 text-accent" />
              </div>
              <h2 className="font-heading text-xl font-black uppercase tracking-[0.04em]">
                Catalog masih kosong
              </h2>
              <p className="mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                Tambahkan produk pertama kamu lewat CRUD form. Setelah status item
                menjadi PUBLISHED, item akan muncul di halaman public catalog.
              </p>
              <Button asChild className="mt-5 gap-2">
                <Link href="/admin/catalog/new">
                  <Plus className="size-4" />
                  Create First Product
                </Link>
              </Button>
              <div className="mt-5 rounded-full border border-border-soft bg-bg-elevated px-4 py-2 text-xs text-muted-foreground">
                Draft: {draftCount} · Published: {publishedCount}
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[1040px] text-left text-sm">
                <thead className="border-b border-white/[0.06] bg-muted/20 text-xs uppercase tracking-[0.14em] text-muted-foreground">
                  <tr>
                    <th className="px-5 py-4 font-bold">Product</th>
                    <th className="px-5 py-4 font-bold">Category</th>
                    <th className="px-5 py-4 font-bold">Price</th>
                    <th className="px-5 py-4 font-bold">Status</th>
                    <th className="px-5 py-4 font-bold">Featured</th>
                    <th className="px-5 py-4 text-right font-bold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {items.map((item) => (
                    <tr key={item.id} className="transition-colors hover:bg-white/[0.03]">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="relative isolate flex size-11 shrink-0 items-center justify-center overflow-hidden clip-octagon">
                            <div className="absolute inset-0 -z-20 clip-octagon bg-border-soft" />
                            <div className="absolute inset-px -z-10 clip-octagon bg-bg-elevated" />
                            {item.imageUrl ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={item.imageUrl}
                                alt=""
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              <FileText className="size-4 text-accent" />
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-foreground">{item.name}</p>
                            <p className="mt-1 max-w-[340px] truncate text-xs text-muted-foreground">
                              {item.shortDescription ?? item.slug}
                            </p>
                            <p className="mt-1 text-[11px] text-muted-foreground/70">/{item.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-2 text-muted-foreground">
                          <Tag className="size-3.5 text-accent" />
                          {item.category}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-semibold text-foreground">
                        <div>{rupiahFormatter.format(item.price)}</div>
                        {item.originalPrice ? (
                          <div className="mt-1 text-xs text-muted-foreground line-through">
                            {rupiahFormatter.format(item.originalPrice)}
                          </div>
                        ) : null}
                      </td>
                      <td className="px-5 py-4">
                        <OctagonBadge
                          className={statusStyles[item.status].className}
                          borderClassName={statusStyles[item.status].borderClassName}
                          surfaceClassName={statusStyles[item.status].surfaceClassName}
                        >
                          {item.status}
                        </OctagonBadge>
                      </td>
                      <td className="px-5 py-4">
                        {item.isFeatured ? (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                            <Star className="size-3.5 fill-current" /> Featured
                          </span>
                        ) : (
                          <span className="text-xs text-muted-foreground">Normal</span>
                        )}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <Button asChild variant="outline" size="icon-sm" aria-label={`Edit ${item.name}`}>
                            <Link href={`/admin/catalog/${item.id}/edit`}>
                              <Edit3 className="size-4" />
                            </Link>
                          </Button>

                          <form action={deleteCatalogAction}>
                            <input type="hidden" name="id" value={item.id} />
                            <Button
                              type="submit"
                              variant="destructive"
                              size="icon-sm"
                              aria-label={`Delete ${item.name}`}
                              title={`Delete ${item.name}`}
                            >
                              <Trash2 className="size-4" />
                            </Button>
                          </form>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
