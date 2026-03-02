import { db } from './database';
import type { Feed, Article, Category } from '../types';

export async function upsertFeed(feed: Feed): Promise<void> {
  await db.feeds.put(feed);
}

export async function upsertFeeds(feeds: Feed[]): Promise<void> {
  await db.feeds.bulkPut(feeds);
}

export async function upsertArticles(articles: Article[]): Promise<void> {
  await db.articles.bulkPut(articles);
}

export async function categorizeArticle(
  articleId: string,
  category: Category
): Promise<void> {
  await db.articles.update(articleId, {
    category,
    categorizedAt: Date.now(),
  });
}

export async function markArticleRead(articleId: string): Promise<void> {
  await db.articles.update(articleId, { isRead: true });
}

export async function getAllFeeds(): Promise<Feed[]> {
  return db.feeds.toArray();
}

export async function clearAllData(): Promise<void> {
  await db.transaction('rw', db.feeds, db.articles, async () => {
    await db.feeds.clear();
    await db.articles.clear();
  });
}

export async function getImportComplete(): Promise<boolean> {
  return localStorage.getItem('slowread-import-complete') === 'true';
}

export function setImportComplete(): void {
  localStorage.setItem('slowread-import-complete', 'true');
}
