import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/database';
import type { Article, Category } from '../types';
import { getYesterdayTimestamp } from '../utils/date';

export function useUncategorizedArticles(): Article[] | undefined {
  return useLiveQuery(() => {
    const yesterday = getYesterdayTimestamp();
    return db.articles
      .where('[category+publishedAt]')
      .between(['home', yesterday], ['home', Infinity])
      .reverse()
      .toArray();
  });
}

export function useCategoryArticles(
  category: Category
): Article[] | undefined {
  return useLiveQuery(
    () =>
      db.articles
        .where('[category+publishedAt]')
        .between([category, -Infinity], [category, Infinity])
        .reverse()
        .toArray(),
    [category]
  );
}

export function useArticle(id: string | null): Article | undefined {
  return useLiveQuery(
    () => (id ? db.articles.get(id) : undefined),
    [id]
  );
}
