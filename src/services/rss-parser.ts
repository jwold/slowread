import type { Article, Feed } from '../types';

let parserInstance: import('rss-parser').default | null = null;

async function getParser() {
  if (!parserInstance) {
    const Parser = (await import('rss-parser')).default;
    parserInstance = new Parser({
      customFields: {
        item: [['content:encoded', 'contentEncoded']],
      },
    });
  }
  return parserInstance;
}

export async function parseRSSToArticles(
  xml: string,
  feed: Feed
): Promise<Article[]> {
  try {
    const parser = await getParser();
    const parsed = await parser.parseString(xml);
    return (parsed.items || []).map((item) => {
      const guid = item.guid || item.link || item.title || '';
      return {
        id: hashArticle(feed.url, guid),
        feedId: feed.id,
        feedTitle: feed.title,
        title: item.title || 'Untitled',
        link: item.link || '',
        excerpt: stripHTML(
          item.contentSnippet || item.content || ''
        ).slice(0, 300),
        content:
          (item as unknown as Record<string, string>).contentEncoded ||
          item.content ||
          '',
        publishedAt: item.isoDate
          ? new Date(item.isoDate).getTime()
          : Date.now(),
        category: 'home',
        isRead: false,
      };
    });
  } catch {
    return [];
  }
}

function stripHTML(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return doc.body.textContent || '';
}

function hashArticle(feedUrl: string, guid: string): string {
  let hash = 0;
  const str = feedUrl + '|' + guid;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return 'a_' + Math.abs(hash).toString(36);
}
