import { notFound } from "next/navigation";

import { prisma } from "@/lib/prisma";
import { CatalogForm } from "@/components/admin/catalog-form";

type EditCatalogPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function EditCatalogPage({ params }: EditCatalogPageProps) {
  const { id } = await params;

  const item = await prisma.catalogItem.findUnique({
    where: { id },
  });

  if (!item) {
    notFound();
  }

  return <CatalogForm mode="edit" item={item} />;
}
