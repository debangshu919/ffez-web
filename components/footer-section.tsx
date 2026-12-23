"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CrateIcon,
  DiscordIcon,
  GitHubIcon,
  XIcon,
} from "@/components/icons";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  APP_VERSION,
  AUTHOR_URL,
  GITHUB_DOCS_URL,
  GITHUB_REPO_URL,
  LICENSE_APACHE_URL,
  LICENSE_MIT_URL,
} from "@/lib/constants";

const SOCIAL_LINKS = [
  {
    name: "GitHub",
    href: GITHUB_REPO_URL,
    icon: GitHubIcon,
    ariaLabel: "ffez GitHub repository",
  },
  {
    name: "X (Twitter)",
    href: "https://x.com/itzchromavision",
    icon: XIcon,
    ariaLabel: "Follow ffez on X",
  },
  {
    name: "Discord",
    href: "https://discord.gg",
    icon: DiscordIcon,
    ariaLabel: "Join Discord community",
  },
  {
    name: "Crates.io",
    href: "https://crates.io/crates/ffez",
    icon: CrateIcon,
    ariaLabel: "ffez crate on crates.io",
  },
] as const;

interface NavLink {
  title: string;
  href: string;
  external?: boolean;
}

const FOOTER_LINKS: readonly NavLink[] = [
  { title: "Documentation", href: GITHUB_DOCS_URL, external: true },
  { title: "Releases", href: `${GITHUB_REPO_URL}/releases`, external: true },
  { title: "FAQ", href: "/#faq" },
  { title: "Terms of Use", href: "/terms" },
  { title: "Privacy Policy", href: "/privacy" },
  { title: "License", href: "/license" },
];

const LEGAL_LINKS: readonly NavLink[] = [
  { title: "Terms", href: "/terms" },
  { title: "Privacy", href: "/privacy" },
  { title: "License", href: "/license" },
  { title: "MIT", href: LICENSE_MIT_URL, external: true },
  { title: "Apache-2.0", href: LICENSE_APACHE_URL, external: true },
];

export function FooterSection() {
  return (
    <footer className="dark w-full bg-background text-foreground relative border-t border-border">
      <div className="mx-auto max-w-6xl relative border-x border-border px-6 sm:px-10 pt-16 sm:pt-20 pb-10 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 relative z-10">
          <div className="md:col-span-7 flex flex-col items-start gap-5">
            <Link
              href="/"
              className="w-max inline-flex items-center gap-2 focus-visible:outline-hidden"
              aria-label="ffez home"
            >
              <Image
                src="/dark-mode-logo.svg"
                alt="ffez"
                width={100}
                height={34}
                className="h-7 w-auto object-contain opacity-95 hover:opacity-100 transition-opacity"
              />
              <span className="font-mono text-[10px] text-primary/80 border border-primary/30 bg-primary/10 px-1.5 py-0.5 select-none">
                {APP_VERSION}
              </span>
            </Link>

            <p className="max-w-sm text-sm text-muted-foreground leading-relaxed font-sans">
              Local CLI for mute, extract, trim, and export.
            </p>

            <div className="flex items-center gap-2 mt-1">
              {SOCIAL_LINKS.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.ariaLabel}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "icon" }),
                      "size-9 rounded-none border-border/80 bg-card/60 hover:bg-muted/80 hover:border-foreground/30 hover:text-foreground text-muted-foreground transition-all duration-150"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="md:col-span-5 md:ml-auto w-full md:max-w-xs">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-foreground/80 select-none">
              Links
            </span>
            <ul className="mt-4 flex flex-col gap-3">
              {FOOTER_LINKS.map((link) => (
                <li key={link.title}>
                  <Link
                    href={link.href}
                    target={link.external ? "_blank" : undefined}
                    rel={link.external ? "noopener noreferrer" : undefined}
                    className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground font-sans relative z-10">
          <span>
            &copy; 2026&nbsp;
            <Link
              href={AUTHOR_URL}
              target="_blank"
              className="text-foreground/80 hover:text-foreground"
            >
              Debangshu
            </Link>
          </span>
          <nav className="flex flex-wrap items-center gap-x-4 gap-y-2">
            {LEGAL_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="hover:text-foreground transition-colors"
              >
                {link.title}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
