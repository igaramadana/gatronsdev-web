"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, BookOpen, Star, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { OctagonBadge } from "@/components/ui/octagon-badge";

const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

type CatalogCardProps = {
  item: {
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
  };
};

const cardSurface =
  "linear-gradient(155deg, rgba(255, 255, 255, 0.04) 0%, rgba(153, 153, 153, 0.04) 100%)";

export function CatalogCard({ item }: CatalogCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      <article className="relative isolate h-full overflow-hidden bg-border-muted p-px card-clip">
        <div className="absolute inset-[1px] card-clip" aria-hidden="true" style={{ background: cardSurface }} />

        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="relative z-[1] flex h-full w-full flex-col p-4 text-left outline-none"
          aria-label={`Lihat detail ${item.name}`}
        >
          <div className="relative aspect-[16/10] overflow-hidden bg-bg-elevated card-clip">
            {item.imageUrl ? (
              <Image
                src={item.imageUrl}
                alt={item.name}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center bg-bg-elevated">
                <span className="font-heading text-3xl font-black text-accent">G</span>
              </div>
            )}

            {item.isFeatured ? (
              <OctagonBadge
                className="absolute left-3 top-3 text-accent"
                borderClassName="bg-accent/30"
                surfaceClassName="bg-background/85"
              >
                <Star className="size-3 fill-current" /> Featured
              </OctagonBadge>
            ) : null}
          </div>

          <div className="flex flex-1 flex-col pt-5">
            <p className="font-heading text-xs font-bold uppercase tracking-[0.16em] text-accent">
              {item.category}
            </p>

            <h2 className="mt-2 font-heading text-lg font-bold uppercase leading-tight tracking-[0.04em] text-foreground">
              {item.name}
            </h2>

            <p className="mt-3 line-clamp-2 min-h-[48px] text-sm leading-6 text-muted-foreground">
              {item.shortDescription ?? "Premium resource by Gatrons Development."}
            </p>

            {item.features.length > 0 ? (
              <ul className="mt-4 space-y-2">
                {item.features.slice(0, 3).map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="size-1.5 shrink-0 rotate-45 bg-accent" />
                    <span className="line-clamp-1">{feature}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            <div className="mt-auto flex items-end justify-between gap-4 pt-6">
              <div>
                {item.originalPrice ? (
                  <p className="text-xs text-muted-foreground line-through">
                    {rupiahFormatter.format(item.originalPrice)}
                  </p>
                ) : null}
                <p className="font-heading text-lg font-black text-foreground">
                  {rupiahFormatter.format(item.price)}
                </p>
              </div>

              <span className="font-heading text-xs font-bold uppercase tracking-[0.14em] text-accent">
                Detail
              </span>
            </div>
          </div>
        </button>
      </article>

      {isOpen ? <CatalogDetailModal item={item} onClose={() => setIsOpen(false)} /> : null}
    </>
  );
}

function CatalogDetailModal({
  item,
  onClose,
}: {
  item: CatalogCardProps["item"];
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-6" role="dialog" aria-modal="true">
      <button
        type="button"
        aria-label="Tutup modal detail catalog"
        className="absolute inset-0 bg-background/85"
        onClick={onClose}
      />

      <div className="relative z-[1] max-h-[90vh] w-full max-w-4xl overflow-hidden bg-border-muted p-px card-clip">
        <div className="absolute inset-[1px] card-clip" aria-hidden="true" style={{ background: cardSurface }} />

        <div className="relative z-[1] max-h-[90vh] overflow-y-auto p-5 sm:p-6">
          <div className="mb-5 flex items-start justify-between gap-4">
            <div>
              <p className="font-heading text-xs font-bold uppercase tracking-[0.22em] text-accent">
                {item.category}
              </p>
              <h2 className="mt-2 font-heading text-3xl font-black uppercase tracking-[-0.04em] text-foreground">
                {item.name}
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="relative isolate flex size-10 shrink-0 items-center justify-center overflow-hidden text-muted-foreground transition-colors hover:text-foreground clip-octagon-sm"
              aria-label="Close detail"
            >
              <span className="absolute inset-0 -z-20 clip-octagon-sm bg-border-muted" />
              <span className="absolute inset-px -z-10 clip-octagon-sm bg-background" />
              <X className="size-4" />
            </button>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative aspect-[16/10] overflow-hidden bg-bg-elevated card-clip">
              {item.imageUrl ? (
                <Image
                  src={item.imageUrl}
                  alt={item.name}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-bg-elevated">
                  <span className="font-heading text-5xl font-black text-accent">G</span>
                </div>
              )}
            </div>

            <div className="flex flex-col">
              {item.isFeatured ? (
                <OctagonBadge className="mb-4 w-fit text-accent" borderClassName="bg-accent/30" surfaceClassName="bg-background/85">
                  <Star className="size-3 fill-current" /> Featured
                </OctagonBadge>
              ) : null}

              <p className="text-sm leading-7 text-muted-foreground">
                {item.description || item.shortDescription || "Belum ada deskripsi detail untuk produk ini."}
              </p>

              {item.features.length > 0 ? (
                <div className="mt-6">
                  <h3 className="font-heading text-sm font-bold uppercase tracking-[0.14em] text-foreground">
                    Features
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {item.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm text-muted-foreground">
                        <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-accent" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/[0.06] pt-5">
                <div>
                  {item.originalPrice ? (
                    <p className="text-xs text-muted-foreground line-through">
                      {rupiahFormatter.format(item.originalPrice)}
                    </p>
                  ) : null}
                  <p className="font-heading text-2xl font-black text-foreground">
                    {rupiahFormatter.format(item.price)}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                {item.demoUrl ? (
                  <Button asChild size="sm" className="gap-2">
                    <a href={item.demoUrl} target="_blank" rel="noreferrer">
                      Demo
                      <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                ) : null}

                {item.documentationUrl ? (
                  <Button asChild variant="outline" size="sm" className="gap-2">
                    <a href={item.documentationUrl} target="_blank" rel="noreferrer">
                      Docs
                      <BookOpen className="size-4" />
                    </a>
                  </Button>
                ) : null}

                <Button asChild variant="outline" size="sm" className="gap-2">
                  <a href="https://discord.gg/4XCSaj6Ar" target="_blank" rel="noreferrer">
                    Contact
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
