"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import {
  CheckIcon,
  GitHubIcon,
  GitLabIcon,
  HuggingFaceIcon,
  LinkedInIcon,
  MailIcon,
  ScholarIcon,
  XIcon,
} from "./components/ContactIcons";
import LinkPreview from "./components/LinkPreview";
import PolaroidGallery, { LightboxImage } from "./components/PolaroidGallery";

const EMAIL = "vnahata@ucsd.edu";

const ESSAY_PHOTOS: LightboxImage[] = [
  {
    src: "/images/gallery/metro-blur.jpg",
    alt: "Subway train in motion",
    caption: "",
  },
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    ESSAY_PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleEmailClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "transparent" }}>
      <section className="section-essay">
        <div className="essay-content">
          <p className="bio" style={{ margin: "0 0 1.45em 0" }}>
            I&apos;m Valmik Nahata, though most people know me as Val. I&apos;m an instaurator, and I research machine intelligence for science. Science was built by finite, extraordinary minds, each handing its unfinished work to the next. Systems that reason alongside us can hold that work whole, so a problem need not outlast the people who began it.
          </p>

          <p className="bio" style={{ margin: "0 0 1.45em 0" }}>
            I study Data Science at UC San Diego and have worked on clinical AI at Mass General and Dartmouth Health. Recently I co-authored{" "}
            <LinkPreview href="https://nahatav.github.io/simple-features-ai-control/">
              Simple Features Beat Most AI Control Monitors
            </LinkPreview>{" "}
            (NeurIPS 2026 EvoRobust) and MAESTRO4IHL (NeurIPS 2026 AI for Peace), and I contribute to open AI evaluation efforts across benchmarks, datasets, and standards.
          </p>

          <p className="bio" style={{ margin: "0 0 0.55em 0" }}>
            If you&apos;d like to talk or collaborate, I&apos;d love to hear from you.
          </p>

          <div
            className="contact-pills"
            aria-label="Contact and links"
            style={{ marginTop: "0.15em", marginBottom: "1.4em" }}
          >
            <LinkPreview
              href={`mailto:${EMAIL}`}
              linkClassName={copied ? "contact-pill is-copied" : "contact-pill"}
              title={copied ? "Copied email address" : "Copy email address"}
              ariaLabel={copied ? "Copied email address" : "Copy email address"}
              previewLabel={copied ? `Copied ${EMAIL}` : EMAIL}
              onLinkClick={handleEmailClick}
            >
              {copied ? <CheckIcon size={21} /> : <MailIcon size={21} />}
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">{copied ? "Copied" : "Email"}</span>
              </span>
            </LinkPreview>

            <LinkPreview
              href="https://scholar.google.com/citations?user=nv1ym54AAAAJ"
              domain="scholar.google.com"
              linkClassName="contact-pill"
              title="Google Scholar"
              ariaLabel="Google Scholar"
            >
              <ScholarIcon size={21} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">Scholar</span>
              </span>
            </LinkPreview>

            <LinkPreview
              href="https://linkedin.com/in/valmiknahata"
              domain="linkedin.com"
              linkClassName="contact-pill"
              title="LinkedIn"
              ariaLabel="LinkedIn"
            >
              <LinkedInIcon size={20} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">LinkedIn</span>
              </span>
            </LinkPreview>

            <LinkPreview
              href="https://github.com/nahatav"
              domain="github.com"
              linkClassName="contact-pill"
              title="GitHub"
              ariaLabel="GitHub"
            >
              <GitHubIcon size={21} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">GitHub</span>
              </span>
            </LinkPreview>

            <LinkPreview
              href="https://huggingface.co/vnahata"
              domain="huggingface.co"
              linkClassName="contact-pill"
              title="Hugging Face"
              ariaLabel="Hugging Face"
            >
              <HuggingFaceIcon size={21} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">Hugging Face</span>
              </span>
            </LinkPreview>

            <LinkPreview
              href="https://opensource.unicc.org/vnahata"
              domain="opensource.unicc.org"
              linkClassName="contact-pill"
              title="GitLab"
              ariaLabel="GitLab"
            >
              <GitLabIcon size={20} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">GitLab</span>
              </span>
            </LinkPreview>

            <LinkPreview
              href="https://x.com/valmiknahata"
              domain="x.com"
              linkClassName="contact-pill"
              title="X"
              ariaLabel="X"
            >
              <XIcon size={19} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">X</span>
              </span>
            </LinkPreview>
          </div>

          <div className="bottom-photo-wrap" style={{ marginTop: 0 }}>
            <PolaroidGallery photos={ESSAY_PHOTOS} />
          </div>
        </div>
      </section>
    </div>
  );
}
