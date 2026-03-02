const PROXIES = [
  (url: string) =>
    `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`,
  (url: string) =>
    `https://corsproxy.io/?${encodeURIComponent(url)}`,
];

export async function fetchWithProxy(
  url: string,
  maxBytes = 150 * 1024
): Promise<string> {
  // Try each proxy, then direct
  const attempts = [...PROXIES.map((p) => p(url)), url];

  for (const proxyUrl of attempts) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 10000);

      const response = await fetch(proxyUrl, {
        signal: controller.signal,
      });
      clearTimeout(timeout);

      if (!response.ok) continue;

      // Stream with size limit
      const reader = response.body?.getReader();
      if (!reader) continue;

      const chunks: Uint8Array[] = [];
      let totalBytes = 0;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          reader.cancel();
          break;
        }
        chunks.push(value);
      }

      const decoder = new TextDecoder();
      return chunks.map((c) => decoder.decode(c, { stream: true })).join('');
    } catch {
      continue;
    }
  }

  throw new Error(`Failed to fetch ${url} through all proxies`);
}
