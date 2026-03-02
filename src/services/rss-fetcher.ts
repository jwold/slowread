import { fetchWithProxy } from '../utils/proxy';
import type { Feed } from '../types';

export interface FetchResult {
  feed: Feed;
  xml: string;
}

export async function fetchFeed(feed: Feed): Promise<FetchResult> {
  const xml = await fetchWithProxy(feed.url);
  return { feed, xml };
}

export async function fetchAllFeeds(
  feeds: Feed[],
  onProgress?: (completed: number, total: number) => void
): Promise<FetchResult[]> {
  const results: FetchResult[] = [];
  let completed = 0;

  // Fetch in batches of 3 to avoid overwhelming proxies
  const batchSize = 3;
  for (let i = 0; i < feeds.length; i += batchSize) {
    const batch = feeds.slice(i, i + batchSize);
    const settled = await Promise.allSettled(
      batch.map((feed) => fetchFeed(feed))
    );

    for (const result of settled) {
      if (result.status === 'fulfilled') {
        results.push(result.value);
      }
    }

    completed += batch.length;
    onProgress?.(completed, feeds.length);
  }

  return results;
}
