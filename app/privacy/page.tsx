import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import { AUTHOR_URL, GITHUB_ISSUES_URL } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy | ffez",
  description:
    "How the ffez website and CLI handle data. The CLI processes files on your computer.",
};

export default function PrivacyPage() {
  return (
    <LegalPage
      current="/privacy"
      title="Privacy Policy"
      description="ffez is a local command-line tool. This page explains what this website can see, and what stays on your machine."
    >
      <LegalSection title="The short version">
        <p>
          The ffez CLI does not upload your video or audio files. It reads and
          writes files on the computer where you run it, using the FFmpeg
          binary on your PATH.
        </p>
        <p>
          This website does not ask you to create an account, and it does not
          include analytics or advertising trackers.
        </p>
      </LegalSection>

      <LegalSection title="What the CLI does with your files">
        <p>
          When you run a command such as{" "}
          <code className="font-mono text-foreground">ffez mute</code> or{" "}
          <code className="font-mono text-foreground">ffez audio</code>, ffez
          inspects the input path you provide, plans an FFmpeg command, and
          writes the output file you asked for. That work happens locally.
        </p>
        <p>
          Terminal output can include file names, codecs, and other details
          from the media you process. Treat that output like any other local
          log if the file names are sensitive.
        </p>
      </LegalSection>

      <LegalSection title="What this website does">
        <p>
          The navbar asks the public GitHub API for the repository star count.
          That request goes from your browser to GitHub. GitHub can see the
          request, including your IP address, under GitHub&apos;s own privacy
          policy.
        </p>
        <p>
          Copy buttons write an install command or example command to your
          clipboard. That stays on your device.
        </p>
        <p>
          If a hosting provider serves this site, that provider may keep
          standard request logs such as IP address, user agent, and the page
          you requested. This project does not add a separate analytics
          service on top of that.
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          This site does not set tracking cookies. Your browser may still
          store ordinary technical data needed to load pages.
        </p>
      </LegalSection>

      <LegalSection title="Links to other sites">
        <p>
          Documentation, releases, licenses, and social links open GitHub,
          crates.io, X, Discord, or debangshu.dev. Those sites have their own
          privacy policies.
        </p>
      </LegalSection>

      <LegalSection title="Children">
        <p>
          This project is a developer tool. It is not directed at children,
          and it does not knowingly collect personal information from
          children.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          This policy may be updated when the site or the tool changes. The
          date at the top of this page shows the latest revision. Related
          rules for using the site are on the{" "}
          <Link href="/terms">Terms of Use</Link> page.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Privacy questions can go to{" "}
          <a href={GITHUB_ISSUES_URL} target="_blank" rel="noopener noreferrer">
            GitHub Issues
          </a>{" "}
          or through{" "}
          <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">
            debangshu.dev
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
