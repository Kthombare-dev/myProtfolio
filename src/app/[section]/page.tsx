import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HomePage } from "@/components/HomePage";
import { sections } from "@/lib/site";

/** The home page opened at a section, so search engines are pointed back to `/`. */
export const metadata: Metadata = { alternates: { canonical: "/" } };

export const dynamicParams = false;

export const generateStaticParams = () => sections.map(({ id }) => ({ section: id }));

export default async function SectionPage({ params }: PageProps<"/[section]">) {
  const { section } = await params;
  const match = sections.find(({ id }) => id === section);
  if (!match) notFound();
  return <HomePage openAt={match.id} />;
}
