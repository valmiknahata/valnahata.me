"use client";

import { useEffect, useRef, useState } from "react";
import {
  CANONICAL_WORKS,
  CanonicalWork,
  CITATION_PROFILES,
  EXTRA_STATS,
} from "../data/citations";

function InfoPopover({
  trigger,
  label,
  children,
}: {
  trigger: string;
  label: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [shiftX, setShiftX] = useState(0);
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const cardRef = useRef<HTMLSpanElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  useEffect(() => clearCloseTimer, []);

  useEffect(() => {
    if (!open) return;

    const updateShift = () => {
      const wrap = wrapRef.current;
      const card = cardRef.current;
      if (!wrap) return;
      const wrapRect = wrap.getBoundingClientRect();
      const cardWidth = card?.offsetWidth || 296;
      const center = wrapRect.left + wrapRect.width / 2;
      const pad = 16;
      const leftEdge = center - cardWidth / 2;
      const rightEdge = center + cardWidth / 2;
      let delta = 0;
      if (leftEdge < pad) {
        delta = pad - leftEdge;
      } else if (rightEdge > window.innerWidth - pad) {
        delta = window.innerWidth - pad - rightEdge;
      }
      setShiftX(Math.round(delta));
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearCloseTimer();
        setOpen(false);
      }
    };

    updateShift();
    window.addEventListener("resize", updateShift);
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", updateShift);
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handlePointerEnter = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    clearCloseTimer();
    setOpen(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpen(false);
    }, 140);
  };

  return (
    <span
      ref={wrapRef}
      className="info-popover-wrap"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onFocus={(e) => {
        if (
          e.target instanceof HTMLElement &&
          e.target.matches(":focus-visible")
        ) {
          clearCloseTimer();
          setOpen(true);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          clearCloseTimer();
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        className="info-trigger"
        aria-label={label}
        aria-expanded={open}
        onClick={() => {
          clearCloseTimer();
          setOpen((v) => !v);
        }}
      >
        {trigger}
      </button>
      <span
        ref={cardRef}
        className={`info-card${open ? " is-visible" : ""}`}
        style={{ ["--info-shift" as string]: `${shiftX}px` }}
        role="tooltip"
      >
        {children}
      </span>
    </span>
  );
}

function normalizeTitle(t: string): string {
  return t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export default function CitationStrip() {
  const [works, setWorks] = useState<CanonicalWork[]>(() =>
    CANONICAL_WORKS.map((w) => ({ ...w }))
  );

  useEffect(() => {
    let active = true;

    const mergeWorks = (
      source: "openalex" | "s2",
      incoming: { title: string; cites: number }[]
    ) => {
      setWorks((prev) => {
        const next = prev.map((w) => ({ ...w }));
        const seenMax: Record<string, number> = {};
        for (const item of incoming) {
          const norm = normalizeTitle(item.title);
          if (!norm) continue;
          const idx = next.findIndex((w) =>
            w.matchKeys.some((k) => norm.includes(k))
          );
          if (idx >= 0) {
            const id = next[idx].id;
            seenMax[id] = Math.max(seenMax[id] ?? 0, item.cites);
          } else {
            next.push({
              id: `${source}-${norm.slice(0, 24)}`,
              shortTitle: item.title,
              matchKeys: [norm],
              year: new Date().getFullYear(),
              venue: source === "openalex" ? "OpenAlex" : "Semantic Scholar",
              scholar: 0,
              openalex: source === "openalex" ? item.cites : 0,
              s2: source === "s2" ? item.cites : 0,
            });
          }
        }
        for (const [id, val] of Object.entries(seenMax)) {
          const target = next.find((w) => w.id === id);
          if (target) target[source] = val;
        }
        return next;
      });
    };

    // OpenAlex per-work live counts
    fetch(
      "https://api.openalex.org/works?filter=authorships.author.id:A5107437012&select=display_name,cited_by_count&per-page=25"
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.results)) return;
        const incoming = data.results
          .filter(
            (r: { display_name?: string }) =>
              typeof r?.display_name === "string"
          )
          .map((r: { display_name: string; cited_by_count?: number }) => ({
            title: r.display_name,
            cites: typeof r.cited_by_count === "number" ? r.cited_by_count : 0,
          }));
        if (incoming.length) mergeWorks("openalex", incoming);
      })
      .catch(() => {});

    // Semantic Scholar per-paper live counts
    fetch(
      "https://api.semanticscholar.org/graph/v1/author/2290019131?fields=papers.title,papers.citationCount"
    )
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !Array.isArray(data?.papers)) return;
        const incoming = data.papers
          .filter((p: { title?: string }) => typeof p?.title === "string")
          .map((p: { title: string; citationCount?: number }) => ({
            title: p.title,
            cites: typeof p.citationCount === "number" ? p.citationCount : 0,
          }));
        if (incoming.length) mergeWorks("s2", incoming);
      })
      .catch(() => {});

    return () => {
      active = false;
    };
  }, []);

  const totalWorks = works.length;
  const totalCitations = works.reduce(
    (sum, w) => sum + Math.max(w.scholar, w.openalex, w.s2),
    0
  );

  const scholar = CITATION_PROFILES[0];
  const openalex = CITATION_PROFILES[1];
  const s2 = CITATION_PROFILES[2];

  return (
    <>
      To this date, {totalWorks} works and {totalCitations} citations are{" "}
      <InfoPopover
        trigger="indexed"
        label="Sources and how works and citations are calculated"
      >
        Deduplicated across{" "}
        <a href={scholar.href} target="_blank" rel="noopener noreferrer">
          Google Scholar
        </a>
        ,{" "}
        <a href={openalex.href} target="_blank" rel="noopener noreferrer">
          OpenAlex
        </a>
        ,{" "}
        <a href={s2.href} target="_blank" rel="noopener noreferrer">
          Semantic Scholar
        </a>
        ,{" "}
        <a
          href={EXTRA_STATS.arxivHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          arXiv
        </a>
        , and{" "}
        <a
          href={EXTRA_STATS.orcidHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          ORCID
        </a>
        , using each work&apos;s correct citation count.
      </InfoPopover>
      .
    </>
  );
}
