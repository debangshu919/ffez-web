import { cn } from "@/lib/utils";
import type React from "react";
import { FullWidthDivider } from "@/components/full-width-divider";
import { Crosshair } from "@/components/crosshair";
import {
  AudioIcon,
  CompressIcon,
  DryRunIcon,
  MuteIcon,
} from "@/components/icons";

type FeatureType = {
  title: string;
  icon: React.ReactNode;
  description: string;
  command: string;
};

export function FeatureSection({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-6xl relative border-x border-border py-24 sm:py-28 md:py-32",
        className
      )}
      {...props}
    >
      <Crosshair type="plus" className="-top-[7px] -left-[7px]" />
      <Crosshair type="plus" className="-top-[7px] -right-[7px]" />

      <div className="max-w-2xl space-y-5 px-6 sm:px-10 mb-16 sm:mb-20">
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-foreground leading-[1.15]">
          Four jobs. Short commands.
        </h2>
        <p className="text-base sm:text-lg text-muted-foreground leading-relaxed font-sans max-w-xl">
          Mute a clip, pull the audio, size it for a platform, or preview the
          FFmpeg flags first.
        </p>
      </div>

      <div className="relative grid grid-cols-1 gap-px bg-border md:grid-cols-2">
        <FullWidthDivider position="top" />

        {features.map((feature) => (
          <FeatureCard feature={feature} key={feature.title} />
        ))}

        <FullWidthDivider position="bottom" />
      </div>
    </div>
  );
}

export function FeatureCard({
  feature,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  feature: FeatureType;
}) {
  return (
    <div
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden bg-background p-8 sm:p-10 md:p-12 min-h-[240px] transition-colors hover:bg-muted/20",
        className
      )}
      {...props}
    >
      <div className="text-primary">{feature.icon}</div>

      <div className="mt-10 space-y-3">
        <h3 className="font-heading font-medium text-foreground text-xl sm:text-2xl">
          {feature.title}
        </h3>
        <p className="text-muted-foreground text-sm sm:text-base leading-relaxed font-sans max-w-sm">
          {feature.description}
        </p>
        <p className="pt-3 font-mono text-xs sm:text-[13px] text-foreground/80">
          {feature.command}
        </p>
      </div>
    </div>
  );
}

const features: FeatureType[] = [
  {
    title: "Mute",
    icon: <MuteIcon className="size-16" />,
    description: "Strip the audio track and copy the video through untouched.",
    command: "ffez mute demo.mov clean.mp4",
  },
  {
    title: "Extract audio",
    icon: <AudioIcon className="size-16" />,
    description: "Pull MP3, WAV, or FLAC out of a recording.",
    command: "ffez audio talk.mp4 talk.mp3",
  },
  {
    title: "Fit a platform",
    icon: <CompressIcon className="size-16" />,
    description: "Size a clip for Discord, X, or YouTube upload limits.",
    command: "ffez platform clip.mp4 --target discord",
  },
  {
    title: "Preview first",
    icon: <DryRunIcon className="size-16" />,
    description: "Print the planned FFmpeg command before any file is written.",
    command: "ffez mute demo.mov clean.mp4 --dry-run",
  },
];
