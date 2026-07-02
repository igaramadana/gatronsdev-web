import { Navbar } from "@/components/Layouts/_Navbar";
import { FooterSection } from "@/components/Layouts/Section/_Footer";
import { CatalogCard } from "@/components/catalog/catalog-card";
import { prisma } from "@/lib/prisma";

export default async function CatalogPage() {
  const items = (await prisma.catalogItem.findMany({
    where: {
      status: "PUBLISHED",
    },
    orderBy: [
      { isFeatured: "desc" },
      { createdAt: "desc" },
    ],
  })).map((item) => ({
    id: item.id,
    name: item.name,
    slug: item.slug,
    shortDescription: item.shortDescription,
    description: item.description,
    category: item.category,
    imageUrl: item.imageUrl,
    price: item.price,
    originalPrice: item.originalPrice,
    features: item.features,
    demoUrl: item.demoUrl,
    documentationUrl: item.documentationUrl,
    isFeatured: item.isFeatured,
  }));

  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <Navbar />

      <section className="relative px-6 pb-16 pt-36 sm:pt-40">
        <div className="pointer-events-none absolute left-1/2 top-[-180px] -z-10 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />

        <div className="mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.3em] text-accent">
              Store Catalog
            </p>
            <h1 className="mt-5 text-5xl font-black uppercase leading-[0.95] tracking-[-0.06em] sm:text-6xl">
              Browse premium resources.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground">
              Pilih resource yang kamu butuhkan untuk server kamu. Semua item di
              halaman ini sudah berstatus published dari admin panel.
            </p>
          </div>

          {items.length === 0 ? (
            <div className="relative isolate mt-12 overflow-hidden p-10 text-center clip-octagon-lg">
              <div className="absolute inset-0 -z-20 clip-octagon-lg bg-border-soft" />
              <div className="absolute inset-px -z-10 clip-octagon-lg bg-bg-elevated/60" />
              <h2 className="font-heading text-2xl font-black uppercase tracking-[0.04em]">
                Catalog belum tersedia
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-muted-foreground">
                Belum ada item berstatus PUBLISHED. Tambahkan item dari admin panel,
                lalu ubah statusnya menjadi PUBLISHED agar tampil di sini.
              </p>
            </div>
          ) : (
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <CatalogCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
