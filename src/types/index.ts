export type Category = 'home' | 'tech' | 'religion' | 'politics';

export interface Feed {
  id: string;
  title: string;
  url: string;
  siteUrl?: string;
  lastFetchedAt?: number;
  errorCount: number;
}

export interface Article {
  id: string;
  feedId: string;
  feedTitle: string;
  title: string;
  link: string;
  excerpt?: string;
  content?: string;
  publishedAt: number;
  category: Category;
  categorizedAt?: number;
  importedFrom?: 'bookmarks' | 'favorites' | 'later';
  isRead: boolean;
}
