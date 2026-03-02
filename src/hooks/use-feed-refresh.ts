import { useCallback, useEffect, useRef } from 'react';
import { useFeedStore } from '../store/feed-store';
import { getAllFeeds, upsertArticles, upsertFeeds } from '../db/operations';
import { fetchAllFeeds } from '../services/rss-fetcher';
import { parseRSSToArticles } from '../services/rss-parser';
import { db } from '../db/database';

const REFRESH_INTERVAL = 30 * 60 * 1000; // 30 minutes

export function useFeedRefresh() {
  const isRefreshing = useFeedStore((s) => s.isRefreshing);
  const setRefreshing = useFeedStore((s) => s.setRefreshing);
  const setLastRefresh = useFeedStore((s) => s.setLastRefresh);
  const intervalRef = useRef<number | undefined>(undefined);

  const refresh = useCallback(async () => {
    if (useFeedStore.getState().isRefreshing) return;
    setRefreshing(true);

    try {
      const feeds = await getAllFeeds();
      if (feeds.length === 0) {
        setRefreshing(false);
        return;
      }

      const results = await fetchAllFeeds(feeds);

      // Update feed lastFetchedAt and error counts
      const updatedFeeds = feeds.map((feed) => {
        const result = results.find((r) => r.feed.id === feed.id);
        return result
          ? { ...feed, lastFetchedAt: Date.now(), errorCount: 0 }
          : { ...feed, errorCount: feed.errorCount + 1 };
      });
      await upsertFeeds(updatedFeeds);

      // Parse and store articles
      for (const { feed, xml } of results) {
        const articles = await parseRSSToArticles(xml, feed);
        if (articles.length > 0) {
          // Only insert new articles (don't overwrite categorized ones)
          const existingIds = new Set(
            (
              await db.articles
                .where('id')
                .anyOf(articles.map((a) => a.id))
                .toArray()
            ).map((a) => a.id)
          );
          const newArticles = articles.filter((a) => !existingIds.has(a.id));
          if (newArticles.length > 0) {
            await upsertArticles(newArticles);
          }
        }
      }

      setLastRefresh(Date.now());
    } catch {
      // Silent failure
    } finally {
      setRefreshing(false);
    }
  }, [setRefreshing, setLastRefresh]);

  // Refresh on mount and every 30 minutes
  useEffect(() => {
    refresh();
    intervalRef.current = window.setInterval(refresh, REFRESH_INTERVAL);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [refresh]);

  return { refresh, isRefreshing };
}
