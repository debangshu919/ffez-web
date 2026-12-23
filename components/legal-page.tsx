import type { ReactNode } from "react";
import Link from "next/link";
import { Crosshair } from "@/components/crosshair";
import { DiagonalHatch } from "@/components/diagonal-hatch";
import { LEGAL_UPDATED } from "@/lib/constants";
import { cn } from "@/lib/utils";

const LEGAL_NAV = [
  { href: "/terms", label: "Terms of Use" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/license", label: "License" },
] as const;

interface LegalPageProps {
  title: string;
  description: string;
  current: (typeof LEGAL_NAV)[number]["href"];
  children: ReactNode;
}

export function LegalPage({
  title,
  description,
  current,
  children,
}: LegalPageProps) {
  return (
    <div className="dark flex flex-1 flex-col bg-background text-foreground">
      <main className="relative mx-auto flex w-full max-w-7xl flex-1 flex-col border-x border-border">
        <Crosshair type="plus" className="-top-[7px] -left-[7px]" />
        <Crosshair type="plus" className="-top-[7px] -right-[7px]" />

        <div className="grid flex-1 grid-cols-1 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="border-b border-border px-6 py-8 lg:border-r lg:border-b-0 lg:px-8 lg:py-16">
            <p className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
              Legal
            </p>
            <nav className="mt-4 flex flex-wrap gap-x-5 gap-y-2 lg:flex-col lg:gap-3">
              {LEGAL_NAV.map((item) => {
                const isCurrent = item.href === current;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isCurrent ? "page" : undefined}
                    className={cn(
                      "text-sm transition-colors",
                      isCurrent
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </aside>

          <article className="px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
            <p className="text-sm text-muted-foreground">
              Updated {LEGAL_UPDATED}
            </p>
            <h1 className="mt-4 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-foreground sm:text-4xl md:text-5xl leading-[1.15]">
              {title}
            </h1>
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {description}
            </p>
            <div className="legal-copy mt-12 max-w-3xl">{children}</div>
          </article>
        </div>

        <Crosshair type="minus" className="-bottom-[7px] -left-[7px]" />
        <Crosshair type="minus" className="-bottom-[7px] -right-[7px]" />
      </main>
      <DiagonalHatch className="dark" />
    </div>
  );
}

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-border py-8 first:border-t-0 first:pt-0">
      <h2 className="font-heading text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
        {title}
      </h2>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
        {children}
      </div>
    </section>
  );
}
