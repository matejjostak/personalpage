import type { MetadataRoute } from 'next';
import { locales } from '@/i18n/settings';
import { absoluteUrl } from '@/lib/seo';

// Only pages with Matej's own content. Add new public pages here.
const PAGES = [
    { path: '/', priority: 1, changeFrequency: 'monthly' },
    { path: '/contact', priority: 0.8, changeFrequency: 'yearly' },
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
    const lastModified = new Date();
    return PAGES.flatMap((page) =>
        locales.map((locale) => ({
            url: absoluteUrl(page.path, locale),
            lastModified,
            changeFrequency: page.changeFrequency,
            priority: page.priority,
            alternates: {
                languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(page.path, l)])),
            },
        }))
    );
}
