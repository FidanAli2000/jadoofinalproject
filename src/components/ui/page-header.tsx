import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

export function PageHeader({
  eyebrow,
  title,
  description,
  crumbs,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  crumbs?: Crumb[];
  actions?: ReactNode;
}) {
  return (
    <div className="container-design px-5 pt-10 sm:px-8 lg:px-10 xl:px-[150px] xl:pt-14">
      {crumbs && (
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1 text-[14px] font-medium text-muted">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1">
                {i > 0 && <ChevronRight className="size-3.5" aria-hidden />}
                {c.href ? (
                  <Link href={c.href} className="transition-colors hover:text-coral">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-heading">
                    {c.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div>
          {eyebrow && <p className="text-[16px] font-bold text-coral uppercase sm:text-[18px]">{eyebrow}</p>}
          <h1 className="mt-2 font-volkhov text-[34px] leading-tight font-bold text-heading sm:text-[46px]">{title}</h1>
          {description && <div className="mt-3 max-w-2xl text-[16px] leading-[28px] font-medium text-body">{description}</div>}
        </div>
        {actions}
      </div>
    </div>
  );
}
