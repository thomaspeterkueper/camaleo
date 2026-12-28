import { absolute, contentPaths, indexingEnabled } from './seo';
export default function sitemap() {
  return indexingEnabled ? contentPaths.map(path => ({ url: absolute(path) })) : [];
}
