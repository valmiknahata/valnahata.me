"use client";

import { useEffect } from "react";
import {
  GitHubIcon,
  GitLabIcon,
  HuggingFaceIcon,
  LinkedInIcon,
  MailIcon,
  ScholarIcon,
  XIcon,
} from "./components/ContactIcons";
import CitationStrip from "./components/CitationStrip";
import LinkPreview from "./components/LinkPreview";
import PolaroidGallery, { LightboxImage } from "./components/PolaroidGallery";
import { CITATION_PROFILES } from "./data/citations";

const ESSAY_PHOTOS: LightboxImage[] = [
  {
    src: "/images/gallery/metro-blur.jpg",
    alt: "Subway train in motion",
    caption: "",
  },
];

export default function Home() {
  useEffect(() => {
    ESSAY_PHOTOS.forEach((photo) => {
      const img = new Image();
      img.src = photo.src;
    });
  }, []);

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "transparent" }}>
      <section className="section-essay">
        <div className="essay-content">
          <p className="bio" style={{ margin: "0 0 1.45em 0" }}>
            I&apos;m Valmik Nahata, though most people know me as Val. I&apos;m an instaurator, and I research machine intelligence for science. Science was built by finite, extraordinary minds, each handing its unfinished work to the next. If machines can hold that thought intact, we stop losing a lifetime&apos;s intuition with every generation.
          </p>

          <p className="bio" style={{ margin: "0 0 1.45em 0" }}>
            I study Data Science at UC San Diego and have worked on applied AI at Mass General and Dartmouth Health. Recently I co-authored{" "}
            <LinkPreview href="https://nahatav.github.io/simple-features-ai-control/">
              Simple Features Beat Most AI Control Monitors
            </LinkPreview>{" "}
            and MAESTRO4IHL, presented at the EvoRobust and AI for Peace workshops at NeurIPS 2026. I also contribute to open AI evaluation efforts across benchmarks, datasets, and standards at scale.{" "}
            <CitationStrip />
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
              href="mailto:vnahata@ucsd.edu"
              linkClassName="contact-pill"
              title="Email"
              ariaLabel="Email"
            >
              <MailIcon size={21} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">Email</span>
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
              href={CITATION_PROFILES[0].href}
              domain={CITATION_PROFILES[0].domain}
              linkClassName="contact-pill"
              title="Google Scholar"
              ariaLabel="Google Scholar"
            >
              <ScholarIcon size={21} />
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">Google Scholar</span>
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
