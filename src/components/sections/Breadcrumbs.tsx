import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/Icons";

export default function Breadcrumbs({
  items,
}: {
  items: { name: string; href: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="container-x py-4 text-sm">
      <ol className="flex flex-wrap items-center gap-1.5 text-slate-500">
        {items.map((it, i) => (
          <li key={it.href} className="flex items-center gap-1.5">
            {i > 0 ? (
              <ArrowRightIcon className="h-3.5 w-3.5 text-slate-400" />
            ) : null}
            {i === items.length - 1 ? (
              <span className="font-semibold text-brand-black">{it.name}</span>
            ) : (
              <Link href={it.href} className="hover:text-brand-red">
                {it.name}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
