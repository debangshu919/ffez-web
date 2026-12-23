import * as React from "react";
import { cn } from "@/lib/utils";

type IconProps = React.SVGProps<SVGSVGElement>;

function Icon({ className, children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

export function CopyIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <rect x="8" y="8" width="11" height="11" />
      <path d="M5 16V5h11" />
    </Icon>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path className="icon-check-path" d="M5 12.5 9.5 17 19 7.5" />
    </Icon>
  );
}

export function PlusMinusIcon({
  open = false,
  className,
  ...props
}: IconProps & { open?: boolean }) {
  return (
    <Icon className={cn("icon-plusminus", className)} {...props}>
      <path d="M5 12h14" />
      <path
        className={cn(
          "origin-center transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none",
          open && "scale-y-0"
        )}
        d="M12 5v14"
        style={{ transformOrigin: "12px 12px" }}
      />
    </Icon>
  );
}

export function GitHubIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.36 1.09 2.93.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
    </svg>
  );
}

export function StarIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <path d="m12 3.2 2.35 4.76 5.25.76-3.8 3.7.9 5.23L12 15.9l-4.7 2.47.9-5.23-3.8-3.7 5.25-.76L12 3.2Z" />
    </svg>
  );
}

export function XIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <path d="M4 4h4.2l4.05 5.7L16.9 4H20l-6.05 7.05L20.2 20H16l-4.4-6.16L6.7 20H3.6l6.4-7.45L4 4Z" />
    </svg>
  );
}

export function DiscordIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
      {...props}
    >
      <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.1 16.1 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95c0 .02.01.04.03.05c1.8 1.32 3.53 2.12 5.24 2.65c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09 0 .11c-.52.31-1.07.56-1.64.78c-.04.01-.05.06-.04.09c.32.61.68 1.19 1.07 1.74c.03.02.06.03.09.02c1.72-.53 3.45-1.33 5.25-2.65c.02-.01.03-.03.03-.05c.44-4.53-.73-8.46-3.1-11.95c-.01-.01-.02-.02-.04-.02ZM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12Zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12Z" />
    </svg>
  );
}

export function CrateIcon(props: IconProps) {
  return (
    <Icon {...props}>
      <path d="M4.5 8.2 12 4.5l7.5 3.7v7.6L12 19.5 4.5 15.8V8.2Z" />
      <path d="M12 12v7.5M4.5 8.2 12 12l7.5-3.8" />
    </Icon>
  );
}

export function MuteIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("feature-icon feature-icon-mute shrink-0", className)}
      {...props}
    >
      <path
        d="M10 20.5h6.5L24 13v22l-7.5-7.5H10v-7Z"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <g className="mute-waves" stroke="currentColor" strokeWidth="1.75">
        <path d="M29 19.5c2.2 1.6 2.2 7.4 0 9" />
        <path d="M33.5 16.5c3.6 2.6 3.6 12.4 0 15" />
      </g>
      <path
        className="mute-slash"
        d="M12 36 36 12"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function AudioIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("feature-icon feature-icon-audio shrink-0", className)}
      {...props}
    >
      <rect
        x="7"
        y="12"
        width="18"
        height="24"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M7 18h18" stroke="currentColor" strokeWidth="1.75" />
      <path
        className="audio-arrow"
        d="M28 24h7"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <g className="audio-wave" stroke="currentColor" strokeWidth="1.75">
        <path d="M37 29.5v-11" />
        <path d="M41.5 33V15" />
      </g>
    </svg>
  );
}

export function CompressIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("feature-icon feature-icon-compress shrink-0", className)}
      {...props}
    >
      <path
        d="M16 10H10v6M32 10h6v6M16 38H10v-6M32 38h6v-6"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <rect
        className="compress-inner"
        x="17"
        y="17"
        width="14"
        height="14"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}

export function DryRunIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn("feature-icon feature-icon-dryrun shrink-0", className)}
      {...props}
    >
      <rect
        x="7"
        y="10"
        width="26"
        height="28"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path d="M7 16.5h26" stroke="currentColor" strokeWidth="1.75" />
      <path
        d="M12 23.5h8M12 29h12"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle
        className="dryrun-lens"
        cx="33.5"
        cy="30"
        r="6"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        className="dryrun-handle"
        d="M38 34.5 42.5 39"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}
