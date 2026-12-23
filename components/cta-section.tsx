"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { CheckIcon, CopyIcon } from "@/components/icons";

interface InstallMethod {
  id: "cargo" | "brew" | "curl";
  label: string;
  command: string;
  helper: string;
}

const INSTALL_METHODS: readonly InstallMethod[] = [
  {
    id: "cargo",
    label: "cargo",
    command: "cargo install ffez",
    helper: "Builds from crates.io",
  },
  {
    id: "brew",
    label: "brew",
    command: "brew install debangshu919/tap/ffez",
    helper: "macOS bottles for Apple Silicon and Intel",
  },
  {
    id: "curl",
    label: "curl",
    command: "curl -sSf https://raw.githubusercontent.com/debangshu919/ffez/main/install.sh | sh",
    helper: "Standalone binary for Linux, macOS, and Windows",
  },
];

interface CtaSectionProps extends React.ComponentProps<"div"> {
  heading?: string;
  subheading?: string;
}

export function CtaSection({
  className,
  heading = "Stop fighting FFmpeg flags.",
  subheading = "Install ffez, then mute, extract, or export from your shell.",
  ...props
}: CtaSectionProps) {
  const [activeMethod, setActiveMethod] = React.useState<InstallMethod["id"]>("cargo");
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const currentMethod =
    INSTALL_METHODS.find((m) => m.id === activeMethod) || INSTALL_METHODS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentMethod.command);
      setCopied(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setCopied(false);
        timeoutRef.current = null;
      }, 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-7xl relative border-x border-border flex flex-col items-center justify-center text-center px-6 sm:px-10 lg:px-16 py-24 sm:py-28 md:py-36 overflow-hidden bg-background",
        className
      )}
      {...props}
    >
      <div className="pointer-events-none absolute top-0 left-1/2 -z-0 h-full border-l border-dashed border-border/60 -translate-x-1/2" />

      <h2 className="relative z-10 font-heading text-center font-semibold text-3xl sm:text-4xl md:text-5xl text-foreground tracking-tight max-w-2xl leading-[1.15]">
        {heading}
      </h2>

      <p className="relative z-10 mt-5 sm:mt-6 text-balance text-center font-sans text-muted-foreground text-base sm:text-lg leading-relaxed max-w-2xl">
        {subheading}
      </p>

      <div className="relative z-10 mt-10 sm:mt-12 flex flex-col items-center w-full max-w-xl">
        <div className="inline-flex items-center gap-1 p-1 border border-border bg-card/60 rounded-none mb-4 text-xs font-mono">
          {INSTALL_METHODS.map((method) => {
            const isActive = activeMethod === method.id;
            return (
              <button
                key={method.id}
                type="button"
                onClick={() => {
                  setActiveMethod(method.id);
                  setCopied(false);
                  if (timeoutRef.current) {
                    clearTimeout(timeoutRef.current);
                  }
                }}
                className={cn(
                  "px-3 py-1.5 transition-all cursor-pointer select-none",
                  isActive
                    ? "bg-foreground text-background font-medium"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {method.label}
              </button>
            );
          })}
        </div>

        <div className="w-full flex items-center justify-between gap-3 px-4 py-3.5 bg-card/80 border border-border rounded-none font-mono text-xs sm:text-sm text-foreground relative overflow-hidden">
          <div className="flex items-center gap-2.5 min-w-0 overflow-x-auto scrollbar-none py-0.5">
            <span className="text-muted-foreground/60 select-none font-semibold">$</span>
            <span className="select-all text-left font-mono whitespace-nowrap">
              {currentMethod.command}
            </span>
          </div>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={`Copy ${currentMethod.command} to clipboard`}
            className="p-1.5 shrink-0 rounded-none text-muted-foreground hover:text-foreground hover:bg-muted/80 transition-colors cursor-pointer relative focus-visible:outline-hidden"
          >
            {copied ? (
              <CheckIcon className="size-4 text-primary" />
            ) : (
              <CopyIcon className="size-4" />
            )}
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between w-full px-1 text-[11px] font-mono text-muted-foreground">
          <span className="truncate">{currentMethod.helper}</span>
          <span
            className={cn(
              "shrink-0 font-medium transition-opacity duration-150",
              copied ? "opacity-100 text-primary" : "opacity-0"
            )}
          >
            Copied
          </span>
        </div>

        <p className="mt-8 text-xs text-muted-foreground/80 font-sans">
          Requires ffmpeg on PATH
        </p>
      </div>
    </div>
  );
}
