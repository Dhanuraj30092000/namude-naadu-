// ============================================
// Nadu Nammude — Bills Fetcher
// PRS India RSS + Kerala Legislature (free, no API key)
// ============================================

export interface LiveBillItem {
  title: string;
  link: string;
  pubDate: string;
  summary: string;
  category: string;
  source: string;
}

// ── Fetch bills from PRS India RSS ────────────────────────────────────────────

export async function fetchLiveBills(): Promise<LiveBillItem[]> {
  const feeds = [
    {
      url: 'https://prsindia.org/feed',
      name: 'PRS India',
    },
  ];

  const allItems: LiveBillItem[] = [];

  const results = await Promise.allSettled(
    feeds.map(async (feed) => {
      try {
        const response = await fetch(feed.url, {
          next: { revalidate: 3600 }, // Cache 1 hour
          headers: {
            'User-Agent':
              'Mozilla/5.0 (compatible; NaduNammude/1.0; +https://nadunammude.in)',
            Accept: 'application/rss+xml, application/xml, text/xml, */*',
          },
          signal: AbortSignal.timeout(10000),
        });

        if (!response.ok) {
          console.warn(`[Bills] ${feed.name} returned ${response.status}`);
          return [];
        }

        const xml = await response.text();
        return parseBillsRSS(xml, feed.name);
      } catch (err) {
        console.warn(`[Bills] Failed to fetch ${feed.name}:`, err);
        return [];
      }
    })
  );

  for (const result of results) {
    if (result.status === 'fulfilled') {
      allItems.push(...result.value);
    }
  }

  return allItems
    .sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime())
    .slice(0, 12);
}

// ── RSS Parser ────────────────────────────────────────────────────────────────

function parseBillsRSS(xml: string, sourceName: string): LiveBillItem[] {
  const items: LiveBillItem[] = [];

  const tagName = xml.includes('<entry>') ? 'entry' : 'item';
  const itemRegex = new RegExp(`<${tagName}>[\\s\\S]*?<\\/${tagName}>`, 'g');
  let match;

  while ((match = itemRegex.exec(xml)) !== null) {
    const itemXml = match[0];

    const title = extractCDATA(itemXml, 'title') || extractTag(itemXml, 'title');
    let link = extractCDATA(itemXml, 'link') || extractTag(itemXml, 'link');
    if (!link) {
      const hrefMatch = itemXml.match(/<link[^>]+href=["']([^"']+)["']/i);
      link = hrefMatch ? hrefMatch[1] : '';
    }
    
    if (link) {
      link = link.replace(/^<!\[CDATA\[(.*?)\]\]>$/, '$1').trim();
    }

    const pubDate =
      extractTag(itemXml, 'pubDate') ||
      extractTag(itemXml, 'published') ||
      extractTag(itemXml, 'updated') ||
      new Date().toISOString();

    const description =
      extractCDATA(itemXml, 'description') ||
      extractTag(itemXml, 'description') ||
      extractCDATA(itemXml, 'summary') ||
      extractTag(itemXml, 'summary') ||
      '';

    // Try to extract category
    const category = extractTag(itemXml, 'category') || 'Legislation';

    if (title) {
      items.push({
        title: decodeHTMLEntities(title.replace(/\s+/g, ' ').trim()),
        link: link || '',
        pubDate: normalizeDate(pubDate),
        summary: description
          ? decodeHTMLEntities(stripHTML(description)).slice(0, 300)
          : '',
        category: decodeHTMLEntities(category),
        source: sourceName,
      });
    }
  }

  return items;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function extractTag(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? match[1].trim() : null;
}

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

function decodeHTMLEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&rsquo;/g, '\u2019')
    .replace(/&lsquo;/g, '\u2018')
    .replace(/&rdquo;/g, '\u201D')
    .replace(/&ldquo;/g, '\u201C');
}

function normalizeDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) return d.toISOString();
  } catch {}
  return new Date().toISOString();
}
