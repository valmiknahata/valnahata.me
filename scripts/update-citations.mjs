import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const PUBLIC_JSON = path.join(ROOT, "public", "citations.json");
const DOCS_JSON = path.join(ROOT, "docs", "citations.json");

const OPENALEX_AUTHOR_ID = "A5107437012";
const ORCID_ID = "0000-0003-2162-7286";
const S2_AUTHOR_ID = "2290019131";
const SCHOLAR_AUTHOR_ID = "nv1ym54AAAAJ";
const USER_AGENT = "valnahata.me-citation-updater/1.0 (https://valnahata.me)";

function normalizeTitle(t) {
  return String(t || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function decodeXml(s) {
  return String(s || "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

function matchesWork(work, norm) {
  return work.matchKeys.some(
    (k) => norm.includes(k) || (norm.length >= 14 && k.includes(norm))
  );
}

async function fetchJson(url, headers = {}) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT, ...headers },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.warn(`[warn] ${res.status} ${url}`);
      return null;
    }
    return await res.json();
  } catch (err) {
    console.warn(`[warn] fetch failed ${url}: ${err.message}`);
    return null;
  }
}

async function fetchText(url) {
  try {
    const res = await fetch(url, {
      headers: { "User-Agent": USER_AGENT },
      signal: AbortSignal.timeout(15000),
    });
    if (!res.ok) {
      console.warn(`[warn] ${res.status} ${url}`);
      return null;
    }
    return await res.text();
  } catch (err) {
    console.warn(`[warn] fetch failed ${url}: ${err.message}`);
    return null;
  }
}

async function fetchOpenAlexWorks() {
  const urls = [
    `https://api.openalex.org/works?filter=authorships.author.id:${OPENALEX_AUTHOR_ID}&select=display_name,cited_by_count&per-page=100`,
    `https://api.openalex.org/works?filter=authorships.author.orcid:${ORCID_ID}&select=display_name,cited_by_count&per-page=100`,
  ];
  const results = await Promise.all(urls.map((u) => fetchJson(u)));
  const items = [];
  for (const data of results) {
    if (!Array.isArray(data?.results)) continue;
    for (const r of data.results) {
      if (typeof r?.display_name === "string") {
        items.push({
          title: r.display_name,
          cites: typeof r.cited_by_count === "number" ? r.cited_by_count : 0,
        });
      }
    }
  }
  return items;
}

async function fetchS2Works() {
  const data = await fetchJson(
    `https://api.semanticscholar.org/graph/v1/author/${S2_AUTHOR_ID}?fields=papers.title,papers.citationCount`
  );
  if (!Array.isArray(data?.papers)) return [];
  return data.papers
    .filter((p) => typeof p?.title === "string")
    .map((p) => ({
      title: p.title,
      cites: typeof p.citationCount === "number" ? p.citationCount : 0,
    }));
}

async function fetchArxivWorks() {
  const xml = await fetchText(
    "https://export.arxiv.org/api/query?search_query=au:%22Valmik+Nahata%22&max_results=50"
  );
  if (!xml) return [];
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) || [];
  const items = [];
  for (const entry of entries) {
    const m = entry.match(/<title>([\s\S]*?)<\/title>/);
    if (!m) continue;
    const title = decodeXml(m[1]).replace(/\s+/g, " ").trim();
    if (title) items.push({ title, cites: 0 });
  }
  return items;
}

async function fetchOrcidWorks() {
  const data = await fetchJson(
    `https://pub.orcid.org/v3.0/${ORCID_ID}/works`,
    { Accept: "application/json" }
  );
  if (!Array.isArray(data?.group)) return [];
  const items = [];
  for (const g of data.group) {
    const summary = g?.["work-summary"]?.[0];
    const title = summary?.title?.title?.value;
    if (typeof title === "string" && title.trim()) {
      items.push({ title: title.trim(), cites: 0 });
    }
  }
  return items;
}

async function fetchSerpApiScholarWorks() {
  const key = process.env.SERPAPI_KEY;
  if (!key) return [];
  const url = `https://serpapi.com/search.json?engine=google_scholar_author&author_id=${SCHOLAR_AUTHOR_ID}&num=100&api_key=${encodeURIComponent(key)}`;
  const data = await fetchJson(url);
  if (!Array.isArray(data?.articles)) return [];
  return data.articles
    .filter((a) => typeof a?.title === "string")
    .map((a) => ({
      title: a.title,
      cites:
        typeof a?.cited_by?.value === "number" ? a.cited_by.value : 0,
    }));
}

function mergeSource(works, source, incoming) {
  const seenMax = new Map();
  for (const item of incoming) {
    const norm = normalizeTitle(item.title);
    if (!norm) continue;
    let target = works.find((w) => matchesWork(w, norm));
    if (!target) {
      target = {
        id: `${source}-${norm.slice(0, 24).replace(/\s+/g, "-")}`,
        shortTitle: item.title,
        matchKeys: [norm],
        scholar: 0,
        openalex: 0,
        s2: 0,
      };
      works.push(target);
    }
    if (source === "scholar" || source === "openalex" || source === "s2") {
      seenMax.set(target.id, Math.max(seenMax.get(target.id) ?? 0, item.cites));
    }
  }
  for (const [id, val] of seenMax.entries()) {
    const target = works.find((w) => w.id === id);
    if (target) {
      target[source] = Math.max(target[source] ?? 0, val);
    }
  }
}

function semanticPayload(obj) {
  return JSON.stringify({
    totalWorks: obj.totalWorks,
    totalCitations: obj.totalCitations,
    works: obj.works.map((w) => ({
      id: w.id,
      shortTitle: w.shortTitle,
      matchKeys: w.matchKeys,
      scholar: w.scholar,
      openalex: w.openalex,
      s2: w.s2,
    })),
  });
}

async function main() {
  const existing = JSON.parse(fs.readFileSync(PUBLIC_JSON, "utf8"));
  const works = existing.works.map((w) => ({
    id: w.id,
    shortTitle: w.shortTitle,
    matchKeys: [...w.matchKeys],
    scholar: Number(w.scholar) || 0,
    openalex: Number(w.openalex) || 0,
    s2: Number(w.s2) || 0,
  }));

  const [oa, s2, arxiv, orcid, scholar] = await Promise.all([
    fetchOpenAlexWorks(),
    fetchS2Works(),
    fetchArxivWorks(),
    fetchOrcidWorks(),
    fetchSerpApiScholarWorks(),
  ]);

  console.log(
    `Fetched: OpenAlex=${oa.length}, S2=${s2.length}, arXiv=${arxiv.length}, ORCID=${orcid.length}, Scholar(SerpApi)=${scholar.length}`
  );

  if (oa.length) mergeSource(works, "openalex", oa);
  if (s2.length) mergeSource(works, "s2", s2);
  if (arxiv.length) mergeSource(works, "arxiv", arxiv);
  if (orcid.length) mergeSource(works, "orcid", orcid);
  if (scholar.length) mergeSource(works, "scholar", scholar);

  const totalWorks = works.length;
  const totalCitations = works.reduce(
    (sum, w) => sum + Math.max(w.scholar, w.openalex, w.s2),
    0
  );

  const next = {
    totalWorks,
    totalCitations,
    updatedAt: new Date().toISOString(),
    works,
  };

  const changed = semanticPayload(next) !== semanticPayload(existing);
  const docsMissing =
    fs.existsSync(path.join(ROOT, "docs")) && !fs.existsSync(DOCS_JSON);

  if (!changed && !docsMissing) {
    console.log(
      `No change (${totalWorks} works, ${totalCitations} citations).`
    );
    return;
  }

  const outText = JSON.stringify(next, null, 2) + "\n";
  if (changed) {
    fs.writeFileSync(PUBLIC_JSON, outText, "utf8");
    console.log(
      `Updated public/citations.json: ${existing.totalWorks}→${totalWorks} works, ${existing.totalCitations}→${totalCitations} citations.`
    );
  }
  if (fs.existsSync(path.join(ROOT, "docs"))) {
    fs.writeFileSync(DOCS_JSON, changed ? outText : fs.readFileSync(PUBLIC_JSON), "utf8");
    console.log("Synced docs/citations.json.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
