// ============================================
// Nadu Nammude — RSS Feed Fetcher
// Free public sources, no API key required
// ============================================

import { LiveNewsItem } from './types';

// ── Feed registry ─────────────────────────────────────────────────────────────

export const RSS_FEEDS = {
  kerala: [
    {
      url: 'https://www.thehindu.com/news/national/kerala/feeder/default.rss',
      name: 'The Hindu',
      category: 'kerala',
    },
    {
      url: 'https://www.mathrubhumi.com/rss/news.xml',
      name: 'Mathrubhumi',
      category: 'kerala',
    },
    {
      url: 'https://www.manoramaonline.com/rss/news.xml',
      name: 'Manorama',
      category: 'kerala',
    },
  ],
  national: [
    {
      url: 'https://ddnews.gov.in/en/feed',
      name: 'DD News',
      category: 'national',
    },
    {
      url: 'https://pib.gov.in/RssMain.aspx',
      name: 'PIB',
      category: 'national',
    },
  ],
  bills: [
    {
      url: 'https://prsindia.org/feed',
      name: 'PRS India',
      category: 'bills',
    },
  ],
} as const;

export type FeedCategory = keyof typeof RSS_FEEDS;

// ── Main fetch function ────────────────────────────────────────────────────────

export async function fetchLiveNews(
  category: FeedCategory = 'kerala'
): Promise<LiveNewsItem[]> {
  const feeds = RSS_FEEDS[category];
  const allItems: LiveNewsItem[] = [];

  // Fetch all feeds for this category in parallel
  const results = await Promise.allSettled(
    feeds.map(async (feed) => {
      try {
        const response = await fetch(feed.url, {
          next: { revalidate: 1800 }, // Cache 30 minutes
          headers: {
            'User-Agent':
              'Mozilla/5.0 (compatible; NaduNammude/1.0; +https://nadunammude.in)',
            Accept: 'application/rss+xml, application/xml, text/xml, */*',
          },
          signal: AbortSignal.timeout(8000), // 8s timeout
        });

        if (!response.ok) {
          console.warn(`[RSS] ${feed.name} returned ${response.status}`);
          return [];
        }

        const xml = await response.text();
        const items = parseRSSXML(xml, feed.name);
        return items;
      } catch (err) {
        console.warn(`[RSS] Failed to fetch ${feed.name}:`, err);
        return [];
      }
    })
  );

  for (const result of results) {
    if (result.status === 'fulfilled') {
      allItems.push(...result.value);
    }
  }

  const unique = deduplicateNews(allItems);
  return unique
    .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
    .slice(0, 20);
}

// ── Fetch from both kerala + national in one call ─────────────────────────────

export async function fetchAllNews(): Promise<{
  kerala: LiveNewsItem[];
  national: LiveNewsItem[];
}> {
  const [kerala, national] = await Promise.all([
    fetchLiveNews('kerala').catch(() => []),
    fetchLiveNews('national').catch(() => []),
  ]);
  return { kerala, national };
}

// ── XML Parser ────────────────────────────────────────────────────────────────

function parseRSSXML(xml: string, sourceName: string): LiveNewsItem[] {
  const items: LiveNewsItem[] = [];

  // Handle both <item> (RSS) and <entry> (Atom)
  const tagName = xml.includes('<entry>') ? 'entry' : 'item';
  const itemRegex = new RegExp(`<${tagName}>[\\s\\S]*?<\\/${tagName}>`, 'g');
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[0];

    // Title
    const title =
      extractCDATA(itemXml, 'title') || extractTag(itemXml, 'title');

    // Link — RSS <link> or Atom <link href="...">
    let link = extractCDATA(itemXml, 'link') || extractTag(itemXml, 'link');
    
    if (!link) {
      const hrefMatch = itemXml.match(/<link[^>]+href=["']([^"']+)["']/i);
      link = hrefMatch ? hrefMatch[1] : '';
    }
    
    if (link) {
      link = link.replace(/^<!\[CDATA\[(.*?)\]\]>$/, '$1').trim();
    }

    // Date — try multiple fields
    const pubDate =
      extractTag(itemXml, 'pubDate') ||
      extractTag(itemXml, 'published') ||
      extractTag(itemXml, 'updated') ||
      new Date().toISOString();

    // Description / summary
    const description =
      extractCDATA(itemXml, 'description') ||
      extractTag(itemXml, 'description') ||
      extractCDATA(itemXml, 'summary') ||
      extractTag(itemXml, 'summary') ||
      '';

    if (title) {
      items.push({
        title: decodeHTMLEntities(cleanText(title)),
        link: link || '',
        pubDate: normalizeDate(pubDate),
        source: sourceName,
        snippet: description
          ? decodeHTMLEntities(stripHTML(description)).slice(0, 220)
          : undefined,
      });
    }
  }

  return items;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Extract plain tag content */
function extractTag(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? match[1].trim() : null;
}

/** Extract CDATA content */
function extractCDATA(xml: string, tag: string): string | null {
  const regex = new RegExp(
    `<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]><\\/${tag}>`,
    'i'
  );
  const match = xml.match(regex);
  return match ? match[1].trim() : null;
}

function stripHTML(html: string): string {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function cleanText(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}

function decodeHTMLEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&nbsp;/g, ' ')
    .replace(/&ndash;/g, '–')
    .replace(/&mdash;/g, '—')
    .replace(/&rsquo;/g, "'")
    .replace(/&lsquo;/g, "'")
    .replace(/&rdquo;/g, '"')
    .replace(/&ldquo;/g, '"');
}

/** Normalize various date formats to ISO string */
function normalizeDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) return d.toISOString();
  } catch {}
  return new Date().toISOString();
}

/** Deduplicate by normalised title prefix */
function deduplicateNews(items: LiveNewsItem[]): LiveNewsItem[] {
  const seen = new Set<string>();
  return items.filter((item) => {
    const key = item.title
      .toLowerCase()
      .replace(/[^a-z0-9\u0D00-\u0D7F]/g, '') // keep Malayalam chars too
      .slice(0, 60);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
