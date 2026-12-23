import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage, LegalSection } from "@/components/legal-page";
import {
  GITHUB_REPO_URL,
  LICENSE_APACHE_URL,
  LICENSE_MIT_URL,
} from "@/lib/constants";

export const metadata: Metadata = {
  title: "License | ffez",
  description:
    "ffez is dual-licensed under MIT or Apache-2.0. FFmpeg is a separate dependency with its own license.",
};

export default function LicensePage() {
  return (
    <LegalPage
      current="/license"
      title="License"
      description="ffez is open source. You may use it under the MIT license or the Apache License 2.0, at your option."
    >
      <LegalSection title="Dual license">
        <p>
          Copyright for ffez is held by Debangshu. The project is offered
          under either of these licenses:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <a href={LICENSE_MIT_URL} target="_blank" rel="noopener noreferrer">
              MIT License
            </a>
          </li>
          <li>
            <a
              href={LICENSE_APACHE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apache License 2.0
            </a>
          </li>
        </ul>
        <p>
          The full license texts in the repository are the controlling
          documents. This page is a plain-language summary.
        </p>
      </LegalSection>

      <LegalSection title="What that means in practice">
        <p>
          You can use, copy, modify, and redistribute ffez, including in
          commercial work, as long as you follow the license you choose. Keep
          the copyright notice and license text with copies of the software.
        </p>
        <p>
          Apache-2.0 also includes an express patent grant and a notice
          requirement for modifications. MIT is shorter and does not include
          that patent language. Pick the license that fits your use.
        </p>
      </LegalSection>

      <LegalSection title="FFmpeg">
        <p>
          ffez does not bundle FFmpeg. You install FFmpeg yourself and keep it
          on your PATH. FFmpeg is a separate project with its own license
          terms.
        </p>
      </LegalSection>

      <LegalSection title="This website">
        <p>
          This website is a project page for ffez. Third-party names and
          logos, such as GitHub or Discord, belong to their owners.
        </p>
      </LegalSection>

      <LegalSection title="Source">
        <p>
          Read the repository at{" "}
          <a href={GITHUB_REPO_URL} target="_blank" rel="noopener noreferrer">
            github.com/debangshu919/ffez
          </a>
          . Rules for using the site are on the{" "}
          <Link href="/terms">Terms of Use</Link> page.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
