import { absolute, indexingEnabled } from './seo';
export default function robots() {
  if (!indexingEnabled) return { rules: { userAgent: '*', disallow: '/' } };
  return {
    rules: [
      { userAgent: ['GPTBot', 'Google-Extended', 'ClaudeBot'], disallow: '/' },
      { userAgent: ['OAI-SearchBot', 'Googlebot', 'bingbot', 'Claude-SearchBot', 'PerplexityBot'], allow: '/' },
      { userAgent: '*', allow: '/' }
    ],
    sitemap: absolute('/sitemap.xml')
  };
}
