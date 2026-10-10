"use client";

import { useEffect } from "react";
import { LightboxImage } from "./components/ImageLightbox";
import PolaroidGallery from "./components/PolaroidGallery";

const ESSAY_PHOTOS: LightboxImage[] = [
  {
    src: "/images/gallery/oculus.jpg",
    alt: "World Trade Center Oculus",
    caption: "",
  },
];

export default function Home() {
  // Eagerly prefetch and decode photo immediately on site start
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
            I'm Valmik Nahata, though most people know me as Val. I'm an instaurator, and I research machine intelligence for science. Science was built by finite, extraordinary minds, each handing its unfinished work to the next. Systems that reason alongside us can hold that work whole, so a problem need not outlast the people who began it.
          </p>

          <p className="bio" style={{ margin: "0 0 0 0" }}>
            More to come soon.
          </p>

          <div className="contact-pills" aria-label="Contact and links" style={{ marginTop: "1.1em", marginBottom: "1.6em" }}>
            <a href="mailto:vnahata@ucsd.edu" className="contact-pill" title="Email" aria-label="Email">
              {/* @ts-ignore */}
              <iconify-icon icon="lucide:mail" width="21" height="21" style={{ display: "block" }}></iconify-icon>
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">Email</span>
              </span>
            </a>

            <a href="https://scholar.google.com/citations?user=nv1ym54AAAAJ" target="_blank" rel="noopener noreferrer" className="contact-pill" title="Google Scholar" aria-label="Google Scholar">
              {/* @ts-ignore */}
              <iconify-icon icon="simple-icons:googlescholar" width="21" height="21" style={{ display: "block" }}></iconify-icon>
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">Scholar</span>
              </span>
            </a>

            <a href="https://linkedin.com/in/valmiknahata" target="_blank" rel="noopener noreferrer" className="contact-pill" title="LinkedIn" aria-label="LinkedIn">
              {/* @ts-ignore */}
              <iconify-icon icon="simple-icons:linkedin" width="20" height="20" style={{ display: "block" }}></iconify-icon>
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">LinkedIn</span>
              </span>
            </a>

            <a href="https://github.com/nahatav" target="_blank" rel="noopener noreferrer" className="contact-pill" title="GitHub" aria-label="GitHub">
              {/* @ts-ignore */}
              <iconify-icon icon="simple-icons:github" width="21" height="21" style={{ display: "block" }}></iconify-icon>
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">GitHub</span>
              </span>
            </a>

            <a href="https://x.com/valmiknahata" target="_blank" rel="noopener noreferrer" className="contact-pill" title="X" aria-label="X">
              {/* @ts-ignore */}
              <iconify-icon icon="simple-icons:x" width="19" height="19" style={{ display: "block" }}></iconify-icon>
              <span className="contact-pill-label-wrap">
                <span className="contact-pill-label">X</span>
              </span>
            </a>
          </div>

          <div className="bottom-photo-wrap" style={{ marginTop: 0 }}>
            <PolaroidGallery photos={ESSAY_PHOTOS} />
          </div>
        </div>
      </section>
    </div>
  );
}
