import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferingDetail from "@/components/ui/OfferingDetail";
import { findProduct, products } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findProduct((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function ProductPage({ params }: Props) {
  const item = findProduct((await params).slug);
  if (!item) notFound();
  return <OfferingDetail item={item} siblings={products} base="/products" section="Products & Solutions" />;
}
