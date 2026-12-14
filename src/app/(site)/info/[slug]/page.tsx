import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/ui/page-header";
import { INFO_PAGES } from "@/lib/info-pages";

export function generateStaticParams() {
  return Object.keys(INFO_PAGES).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/info/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = INFO_PAGES[slug];
  return page ? { title: page.title, description: page.intro, alternates: { canonical: `/info/${slug}` } } : {};
}

export default async function InfoPage({ params }: PageProps<"/info/[slug]">) {
  const { slug } = await params;
  const page = INFO_PAGES[slug];
  if (!page) notFound();

  return (
    <>
      <PageHeader
        eyebrow={page.eyebrow}
        title={page.title}
        description={page.intro}
        crumbs={[{ label: "Home", href: "/" }, { label: page.title }]}
      />
      <div className="container-design px-5 sm:px-8 lg:px-10 xl:px-[150px]">
        <div className="mt-10 max-w-3xl space-y-8">
          {page.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-[20px] font-semibold text-heading">{s.heading}</h2>
              <p className="mt-2 text-[16px] leading-[28px] text-body">{s.body}</p>
            </section>
          ))}
          <Link href="/destinations" className="inline-block font-semibold text-coral hover:underline">
            Explore destinations →
          </Link>
        </div>
      </div>
    </>
  );
}
