import Dexie, { type Table } from 'dexie';
import type { Feed, Article } from '../types';

export class SlowReadDB extends Dexie {
  feeds!: Table<Feed, string>;
  articles!: Table<Article, string>;

  constructor() {
    super('slowread');
    this.version(1).stores({
      feeds: 'id, url',
      articles: 'id, feedId, [category+publishedAt], publishedAt, link',
    });

    // v2: migrate null categories to 'home'
    this.version(2).stores({
      feeds: 'id, url',
      articles: 'id, feedId, [category+publishedAt], publishedAt, link',
    }).upgrade((tx) => {
      return tx.table('articles').toCollection().modify((article) => {
        if (!article.category) {
          article.category = 'home';
        }
      });
    });
  }
}

export const db = new SlowReadDB();
