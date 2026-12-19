"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { CSSProperties, MouseEvent } from "react";
import { LOCAL_PREVIEWS } from "../data/previews";
import { MailIcon } from "./ContactIcons";

function getDomain(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function LinkPreview({
  href,
  domain,
  children,
  linkStyle,
  linkClassName,
  ariaLabel,
  title,
  target,
  onLinkClick,
  previewLabel,
}: {
  href: string;
  domain?: string;
  children: React.ReactNode;
  linkStyle?: CSSProperties;
  linkClassName?: string;
  ariaLabel?: string;
  title?: string;
  target?: string;
  onLinkClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
  previewLabel?: string;
}) {
  const [hovered, setHovered] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [failed, setFailed] = useState(false);

  const isMailto = href.startsWith("mailto:");
  const isInternal = href.startsWith("/");
  const isContactPill = Boolean(linkClassName?.includes("contact-pill"));
  const displayDomain = isMailto
    ? href.replace(/^mailto:/, "")
    : domain ?? getDomain(isInternal ? `https://valnahata.me${href}` : href);

  const localPreview = isMailto ? undefined : LOCAL_PREVIEWS[href];
  const faviconUrl = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(displayDomain)}&sz=128`;
  const className = linkClassName ?? (linkStyle ? undefined : "blue-link");

  useEffect(() => {
    if (localPreview) {
      const img = new Image();
      img.src = localPreview;
    }
  }, [localPreview]);

  const updatePos = (e: MouseEvent<HTMLSpanElement>) => {
    const left = Math.max(12, Math.min(e.clientX + 20, window.innerWidth - 196));
    const preferAbove = isContactPill || e.clientY > window.innerHeight - 190;
    const top = preferAbove
      ? Math.max(12, e.clientY - 165)
      : Math.max(12, Math.min(e.clientY - 65, window.innerHeight - 158));
    setPos({ x: left, y: top });
  };

  return (
    <span
      className="link-preview-wrap"
      onMouseEnter={(e) => {
        updatePos(e);
        setHovered(true);
      }}
      onMouseMove={updatePos}
      onMouseLeave={() => setHovered(false)}
    >
      {isInternal ? (
        <Link
          href={href}
          style={linkStyle}
          className={className}
          title={title}
          aria-label={ariaLabel}
          onClick={onLinkClick}
        >
          {children}
        </Link>
      ) : (
        <a
          href={href}
          target={isMailto ? undefined : (target ?? "_blank")}
          rel={isMailto ? undefined : "noopener noreferrer"}
          style={linkStyle}
          className={className}
          title={title}
          aria-label={ariaLabel}
          onClick={onLinkClick}
        >
          {children}
        </a>
      )}
      <span
        className={`preview-card${hovered ? " preview-card-visible" : ""}`}
        style={{ left: pos.x, top: pos.y }}
        aria-hidden="true"
      >
        <span className="preview-chrome">
          <span className="preview-dot preview-dot-red" />
          <span className="preview-dot preview-dot-yellow" />
          <span className="preview-dot preview-dot-green" />
          <span className="preview-url">
            <svg className="preview-lock" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" stroke="currentColor" strokeWidth="2" />
            </svg>
            {displayDomain}
          </span>
        </span>
        <span className="preview-img-wrap">
          {isMailto ? (
            <span className="preview-body">
              <span style={{ color: "#444444", display: "block" }}>
                <MailIcon size={26} />
              </span>
              <span className="preview-domain-label">{previewLabel ?? displayDomain}</span>
            </span>
          ) : localPreview && !failed ? (
            <img
              src={localPreview}
              alt=""
              className="preview-img"
              loading="eager"
              decoding="async"
              onError={() => setFailed(true)}
            />
          ) : (
            <span className="preview-body">
              <img src={faviconUrl} alt="" className="preview-favicon" loading="eager" />
              <span className="preview-domain-label">{previewLabel ?? displayDomain}</span>
            </span>
          )}
        </span>
      </span>
    </span>
  );
}
