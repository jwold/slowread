import type { Article, Category } from '../types';

interface RawImportItem {
  url?: string;
  link?: string;
  href?: string;
  title?: string;
  name?: string;
  description?: string;
  excerpt?: string;
  summary?: string;
  content?: string;
  date?: string;
  published?: string;
  created?: string;
  [key: string]: unknown;
}

const CATEGORY_MAP: Record<string, Category> = {
  bookmarks: 'tech',
  favorites: 'religion',
  later: 'politics',
};

export function parseImportFile(
  jsonString: string,
  source: 'bookmarks' | 'favorites' | 'later'
): Article[] {
  const raw = JSON.parse(jsonString);
  const items: RawImportItem[] = Array.isArray(raw) ? raw : [raw];
  const category = CATEGORY_MAP[source];

  return items
    .map((item) => mapToArticle(item, source, category))
    .filter((a): a is Article => a !== null);
}

function mapToArticle(
  item: RawImportItem,
  source: 'bookmarks' | 'favorites' | 'later',
  category: Category
): Article | null {
  const link = item.url || item.link || item.href;
  if (!link) return null;

  const title = item.title || item.name || link;
  const excerpt = item.description || item.excerpt || item.summary || '';
  const content = item.content || '';
  const dateStr = item.date || item.published || item.created;
  const publishedAt = dateStr ? new Date(dateStr).getTime() : Date.now();

  return {
    id: hashArticle(link, source),
    feedId: `import_${source}`,
    feedTitle: source.charAt(0).toUpperCase() + source.slice(1),
    title,
    link,
    excerpt: excerpt.slice(0, 300),
    content,
    publishedAt: isNaN(publishedAt) ? Date.now() : publishedAt,
    category,
    categorizedAt: Date.now(),
    importedFrom: source,
    isRead: false,
  };
}

function hashArticle(link: string, source: string): string {
  let hash = 0;
  const str = link + source;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return 'a_' + Math.abs(hash).toString(36);
}
