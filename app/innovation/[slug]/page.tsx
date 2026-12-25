import type { Metadata } from "next";
import { notFound } from "next/navigation";
import OfferingDetail from "@/components/ui/OfferingDetail";
import { findInnovation, innovations } from "@/lib/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return innovations.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = findInnovation((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function InnovationPage({ params }: Props) {
  const item = findInnovation((await params).slug);
  if (!item) notFound();
  return <OfferingDetail item={item} siblings={innovations} base="/innovation" section="Innovation" />;
}
