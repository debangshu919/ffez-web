"use client";

import * as React from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";
import { PlusMinusIcon } from "@/components/icons";
import { GITHUB_REPO_URL } from "@/lib/constants";

export interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

export const DEFAULT_FAQS: FaqItem[] = [
  {
    id: 1,
    question: "What can ffez do?",
    answer:
      "Mute screen recordings, extract audio, trim clips, and size files for Discord or social uploads. It covers the routine media chores that usually send you looking up FFmpeg flags.",
  },
  {
    id: 2,
    question: "Does ffez install FFmpeg?",
    answer:
      "No. It uses the ffmpeg already on your PATH, checks that it is there, and prints install steps if it is missing.",
  },
  {
    id: 3,
    question: "Can I see the FFmpeg command first?",
    answer:
      "Yes. Add --dry-run to any command to print the planned invocation without writing files.",
  },
  {
    id: 4,
    question: "What if I need a custom filter graph?",
    answer:
      "Use raw FFmpeg for multi-layer edits. ffez is for the everyday mute, extract, trim, and export jobs.",
  },
  {
    id: 5,
    question: "Which systems are supported?",
    answer:
      "macOS, Linux, and Windows. You need a native ffez binary and ffmpeg on your PATH.",
  },
];

interface FaqSectionProps extends React.ComponentProps<"div"> {
  items?: FaqItem[];
  defaultOpenId?: number | null;
  heading?: string;
  subheading?: string;
  contactText?: string;
  contactHref?: string;
}

export function FaqSection({
  className,
  items = DEFAULT_FAQS,
  defaultOpenId = null,
  heading = "Questions",
  subheading = "Short answers for install, dry-run, and what ffez leaves to FFmpeg.",
  contactText = "Open an issue",
  contactHref = `${GITHUB_REPO_URL}/issues`,
  ...props
}: FaqSectionProps) {
  const [openId, setOpenId] = React.useState<number | null>(defaultOpenId);

  const toggleItem = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl relative border-x border-border",
        className
      )}
      {...props}
    >
      <div className="grid grid-cols-1 lg:grid-cols-2">
        <div className="lg:col-span-1 p-8 sm:p-12 lg:p-16 xl:p-20 lg:border-r border-b lg:border-b-0 border-border flex flex-col justify-between gap-12">
          <div className="space-y-5">
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight text-foreground leading-[1.12]">
              {heading}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed font-sans max-w-md">
              {subheading}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-muted-foreground font-sans">
            Still stuck?{" "}
            <Link
              href={contactHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground font-medium hover:underline transition-colors"
            >
              {contactText}
            </Link>
          </p>
        </div>

        <div className="lg:col-span-1 flex flex-col">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="border-b border-border last:border-b-0 transition-colors hover:bg-muted/10 px-6 py-6 sm:px-8 sm:py-7 lg:px-10"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start justify-between gap-6 text-left cursor-pointer focus-visible:outline-hidden group/trigger"
                >
                  <span className="font-heading font-medium sm:font-semibold text-foreground text-sm sm:text-base md:text-[17px] leading-snug">
                    {item.question}
                  </span>
                  <PlusMinusIcon
                    open={isOpen}
                    className={cn(
                      "size-5 shrink-0 mt-0.5 text-muted-foreground transition-colors",
                      isOpen
                        ? "text-foreground"
                        : "group-hover/trigger:text-foreground"
                    )}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 text-sm text-muted-foreground leading-relaxed font-sans pr-8">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
