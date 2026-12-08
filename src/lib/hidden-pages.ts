import { siteConfig } from '@/config/site';

// Subpages that still hold the template's original content. While
// siteConfig.sections.subpages is off they must stay out of search engines.
const HIDDEN_SUBPAGES = ['/skills', '/experience', '/projects', '/achievements', '/blog', '/gallery', '/resume'];

export function isHiddenSubpage(path: string) {
    return !siteConfig.sections.subpages && HIDDEN_SUBPAGES.some((p) => path === p || path.startsWith(`${p}/`));
}
