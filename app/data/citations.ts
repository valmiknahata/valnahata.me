export interface TopPaper {
  title: string;
  year: number;
  venue: string;
  cites: number;
  note?: string;
}

export interface CitationProfile {
  id: "scholar" | "openalex" | "semantic-scholar";
  name: string;
  shortName: string;
  count: number;
  hIndex: number;
  worksCount: number;
  extraLabel: string;
  extraValue: string;
  href: string;
  domain: string;
  topPapers: TopPaper[];
}

export const CITATION_PROFILES: CitationProfile[] = [
  {
    id: "scholar",
    name: "Google Scholar",
    shortName: "Scholar",
    count: 10,
    hIndex: 2,
    worksCount: 8,
    extraLabel: "i10-index",
    extraValue: "0",
    href: "https://scholar.google.com/citations?user=nv1ym54AAAAJ",
    domain: "scholar.google.com",
    topPapers: [
      {
        title: "A Statistical Analysis of Crab Pulsar Giant Pulse Rates",
        year: 2024,
        venue: "The Astrophysical Journal",
        cites: 8,
      },
      {
        title: "Cover Edge-Based Novel Triangle Counting",
        year: 2025,
        venue: "Algorithms",
        cites: 2,
      },
      {
        title: "Simple Features Beat Most AI Control Monitors",
        year: 2026,
        venue: "NeurIPS EvoRobust",
        cites: 0,
      },
      {
        title: "MAESTRO4IHL: Synthetic Media Harms to POW Protections",
        year: 2026,
        venue: "NeurIPS AI for Peace",
        cites: 0,
      },
      {
        title: "Last Translation Benchmark",
        year: 2026,
        venue: "arXiv:2609.04173",
        cites: 0,
      },
      {
        title: "HydroTuring: Physics Probe Benchmark for Hydrologic Models",
        year: 2026,
        venue: "arXiv:2611.11563",
        cites: 0,
      },
    ],
  },
  {
    id: "openalex",
    name: "OpenAlex",
    shortName: "OpenAlex",
    count: 16,
    hIndex: 2,
    worksCount: 4,
    extraLabel: "2yr mean",
    extraValue: "2.0",
    href: "https://openalex.org/A5107437012",
    domain: "openalex.org",
    topPapers: [
      {
        title: "A Statistical Analysis of Crab Pulsar Giant Pulse Rates",
        year: 2024,
        venue: "The Astrophysical Journal",
        cites: 9,
      },
      {
        title: "Last Translation Benchmark",
        year: 2026,
        venue: "arXiv:2609.04173",
        cites: 6,
      },
      {
        title: "Cover Edge-Based Novel Triangle Counting",
        year: 2025,
        venue: "Algorithms",
        cites: 1,
      },
      {
        title: "Simple Features Beat Most AI Control Monitors",
        year: 2026,
        venue: "arXiv:2610.41713",
        cites: 0,
      },
    ],
  },
  {
    id: "semantic-scholar",
    name: "Semantic Scholar",
    shortName: "S2",
    count: 6,
    hIndex: 1,
    worksCount: 5,
    extraLabel: "Influential",
    extraValue: "1",
    href: "https://www.semanticscholar.org/author/2290019131",
    domain: "semanticscholar.org",
    topPapers: [
      {
        title: "A Statistical Analysis of Crab Pulsar Giant Pulse Rates",
        year: 2024,
        venue: "The Astrophysical Journal",
        cites: 5,
        note: "1 influential",
      },
      {
        title: "Cover Edge-Based Novel Triangle Counting",
        year: 2024,
        venue: "arXiv preprint",
        cites: 1,
      },
      {
        title: "Simple Features Beat Most AI Control Monitors",
        year: 2026,
        venue: "arXiv:2610.41713",
        cites: 0,
      },
      {
        title: "Last Translation Benchmark",
        year: 2026,
        venue: "arXiv:2609.04173",
        cites: 0,
      },
    ],
  },
];

export interface YearlyCitation {
  year: number;
  count: number;
}

export const YEARLY_CITATIONS: YearlyCitation[] = [
  { year: 2024, count: 0 },
  { year: 2025, count: 3 },
  { year: 2026, count: 13 },
];

export const EXTRA_STATS = {
  inspireCitations: 6,
  inspireNonSelf: 3,
  inspireHref: "https://inspirehep.net/authors/2810483",
  inspireDomain: "inspirehep.net",
  orcidId: "0000-0003-2162-7286",
  orcidHref: "https://orcid.org/0000-0003-2162-7286",
  orcidDomain: "orcid.org",
  arxivCount: 4,
  arxivHref: "https://arxiv.org/search/?searchtype=author&query=Nahata%2C+V",
  arxivDomain: "arxiv.org",
  twoYrMean: 2.0,
  neurips2026: 2,
};

export interface SelectedWork {
  year: number;
  title: string;
  venue: string;
  cites: number;
  citeLabel?: string;
  href: string;
  domain: string;
}

export interface CanonicalWork {
  id: string;
  shortTitle: string;
  matchKeys: string[];
  year: number;
  venue: string;
  scholar: number;
  openalex: number;
  s2: number;
}

export const CANONICAL_WORKS: CanonicalWork[] = [
  {
    id: "crab-pulsar",
    shortTitle: "Crab Pulsar Giant Pulse Rates",
    matchKeys: ["crab pulsar"],
    year: 2024,
    venue: "ApJ",
    scholar: 8,
    openalex: 9,
    s2: 5,
  },
  {
    id: "ltb",
    shortTitle: "Last Translation Benchmark",
    matchKeys: ["last translation benchmark"],
    year: 2026,
    venue: "arXiv",
    scholar: 0,
    openalex: 6,
    s2: 0,
  },
  {
    id: "triangle-counting",
    shortTitle: "Cover Edge-Based Triangle Counting",
    matchKeys: ["triangle counting"],
    year: 2025,
    venue: "Algorithms",
    scholar: 2,
    openalex: 1,
    s2: 1,
  },
  {
    id: "simple-features",
    shortTitle: "Simple Features Beat Most AI Control Monitors",
    matchKeys: ["simple features beat most ai control monitors"],
    year: 2026,
    venue: "NeurIPS EvoRobust",
    scholar: 0,
    openalex: 0,
    s2: 0,
  },
  {
    id: "maestro4ihl",
    shortTitle: "MAESTRO4IHL",
    matchKeys: ["maestro4ihl"],
    year: 2026,
    venue: "NeurIPS AI for Peace",
    scholar: 0,
    openalex: 0,
    s2: 0,
  },
  {
    id: "hydroturing",
    shortTitle: "HydroTuring",
    matchKeys: ["hydroturing"],
    year: 2026,
    venue: "arXiv",
    scholar: 0,
    openalex: 0,
    s2: 0,
  },
  {
    id: "transformative-ai",
    shortTitle: "Early Economic Impacts of Transformative AI",
    matchKeys: ["early economic impacts of transformative ai"],
    year: 2025,
    venue: "Apart Research",
    scholar: 0,
    openalex: 0,
    s2: 0,
  },
  {
    id: "pathology-rag",
    shortTitle: "RAG for Pathology Reports",
    matchKeys: ["retrieval augmented generation for pathology reports"],
    year: 2024,
    venue: "Dartmouth Health",
    scholar: 0,
    openalex: 0,
    s2: 0,
  },
];

export const SELECTED_WORKS: SelectedWork[] = [
  {
    year: 2026,
    title: "Simple Features Beat Most AI Control Monitors",
    venue: "NeurIPS EvoRobust Workshop",
    cites: 0,
    href: "https://nahatav.github.io/simple-features-ai-control/",
    domain: "nahatav.github.io",
  },
  {
    year: 2026,
    title: "MAESTRO4IHL: Synthetic Media Harms to POW Protections",
    venue: "NeurIPS AI for Peace Workshop",
    cites: 0,
    href: "https://scholar.google.com/citations?user=nv1ym54AAAAJ",
    domain: "scholar.google.com",
  },
  {
    year: 2026,
    title: "Last Translation Benchmark",
    venue: "arXiv:2609.04173",
    cites: 6,
    citeLabel: "6 cites",
    href: "https://arxiv.org/abs/2609.04173",
    domain: "arxiv.org",
  },
  {
    year: 2025,
    title: "Cover Edge-Based Novel Triangle Counting",
    venue: "Algorithms, 18(11), 685",
    cites: 2,
    citeLabel: "2 cites",
    href: "https://doi.org/10.3390/a18110685",
    domain: "doi.org",
  },
  {
    year: 2024,
    title: "A Statistical Analysis of Crab Pulsar Giant Pulse Rates",
    venue: "The Astrophysical Journal, 973(2), 87",
    cites: 9,
    citeLabel: "9 cites",
    href: "https://doi.org/10.3847/1538-4357/ad6304",
    domain: "doi.org",
  },
];
