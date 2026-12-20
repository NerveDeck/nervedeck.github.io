import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LEGAL, type LegalDoc } from "@/content/legal";
import { markdown } from "@/lib/markdown";

export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL).map((doc) => ({ doc }));

const docOf = (doc: string) => (doc in LEGAL ? LEGAL[doc as LegalDoc] : null);

export async function generateMetadata({ params }: { params: Promise<{ doc: string }> }): Promise<Metadata> {
  const d = docOf((await params).doc);
  return d ? { title: d.title } : {};
}

export default async function LegalPage({ params }: { params: Promise<{ doc: string }> }) {
  const d = docOf((await params).doc);
  if (!d) notFound();
  return (
    <article
      className="legal mx-auto max-w-3xl px-4 py-20 sm:px-6"
      dangerouslySetInnerHTML={{ __html: markdown(d.body) }}
    />
  );
}
