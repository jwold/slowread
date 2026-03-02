import type { Feed } from '../types';

export function parseOPML(xmlString: string): Feed[] {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlString, 'text/xml');
  const outlines = doc.querySelectorAll('outline[xmlUrl], outline[xmlurl]');
  const feeds: Feed[] = [];

  outlines.forEach((outline) => {
    const url =
      outline.getAttribute('xmlUrl') || outline.getAttribute('xmlurl');
    if (!url) return;

    const title =
      outline.getAttribute('title') ||
      outline.getAttribute('text') ||
      url;

    const siteUrl =
      outline.getAttribute('htmlUrl') || outline.getAttribute('htmlurl');

    feeds.push({
      id: hashString(url),
      title,
      url,
      siteUrl: siteUrl || undefined,
      errorCount: 0,
    });
  });

  return feeds;
}

function hashString(str: string): string {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash + char) | 0;
  }
  return 'f_' + Math.abs(hash).toString(36);
}
