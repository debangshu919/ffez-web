import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import {
  AUTHOR_URL,
  GITHUB_ISSUES_URL,
  GITHUB_REPO_URL,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "Terms of Use | ffez",
  description:
    "Terms for using the ffez website and the open-source ffez command-line tool.",
};

export default function TermsPage() {
  return (
    <LegalPage
      current="/terms"
      title="Terms of Use"
      description="These terms cover this website and the ffez command-line tool. The software itself is licensed separately under MIT or Apache-2.0."
    >
      <LegalSection title="Who these terms apply to">
        <p>
          ffez is an open-source CLI maintained by{" "}
          <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">
            Debangshu
          </a>
          . By using this website or installing ffez, you agree to these terms.
        </p>
      </LegalSection>

      <LegalSection title="The website">
        <p>
          This site explains what ffez does and how to install it. Install
          commands, GitHub links, and documentation links are provided so you
          can get the tool and read the source.
        </p>
        <p>
          The site may change as the project changes. Star counts and other
          GitHub figures come from GitHub and can be out of date.
        </p>
      </LegalSection>

      <LegalSection title="The software">
        <p>
          ffez runs on your computer and calls the FFmpeg binary already on
          your PATH. You choose the input files, output paths, and flags. You
          are responsible for the files you process and for keeping backups
          before you overwrite anything.
        </p>
        <p>
          Use{" "}
          <code className="font-mono text-foreground">--dry-run</code> when you
          want to inspect the planned FFmpeg command before ffez writes a file.
        </p>
      </LegalSection>

      <LegalSection title="License">
        <p>
          The ffez source code is available under the MIT license or the
          Apache License 2.0, at your option. Those licenses control copying,
          modification, and redistribution of the software. Read them on the{" "}
          <Link href="/license">License</Link> page.
        </p>
        <p>
          FFmpeg is a separate project. ffez does not bundle FFmpeg, and
          FFmpeg has its own license.
        </p>
      </LegalSection>

      <LegalSection title="Acceptable use">
        <p>
          Use ffez and this website only with files and systems you have the
          right to use. Do not use the project to break the law, attack other
          systems, or misrepresent the software as something it is not.
        </p>
      </LegalSection>

      <LegalSection title="No warranty">
        <p>
          The website and the software are provided as-is. There is no promise
          that ffez will work for every file, codec, or FFmpeg build, or that
          the site will always be available.
        </p>
        <p>
          To the extent the law allows, Debangshu is not liable for lost
          files, failed encodes, downtime, or other damages that come from
          using the site or the CLI.
        </p>
      </LegalSection>

      <LegalSection title="Third-party services">
        <p>
          This site links to GitHub, crates.io, and other third-party
          services. Those services have their own terms. Installing ffez with
          Cargo, Homebrew, or the install script also depends on those
          services.
        </p>
      </LegalSection>

      <LegalSection title="Changes">
        <p>
          These terms may be updated when the site or the tool changes. The
          date at the top of this page shows the latest revision.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>
          Questions about these terms can go to{" "}
          <a href={GITHUB_ISSUES_URL} target="_blank" rel="noopener noreferrer">
            GitHub Issues
          </a>{" "}
          or through{" "}
          <a href={AUTHOR_URL} target="_blank" rel="noopener noreferrer">
            debangshu.dev
          </a>
          . The source lives at{" "}
          <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
            github.com/debangshu919/ffez
          </a>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
