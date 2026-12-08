import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tcodeBySlug } from "@/lib/fico/engine";
import { FicoScreen } from "@/components/fico/FicoScreen";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { screen } = await params;
  const t = tcodeBySlug(screen);
  return { title: t ? `${t.code} ${t.title}` : "SAP FICO lab" };
}

export default async function TcodePage({ params }: PageProps) {
  const { screen } = await params;
  if (!tcodeBySlug(screen)) notFound();
  return <FicoScreen key={screen} slug={screen} />;
}
