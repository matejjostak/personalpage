export const locales = ['cs', 'sk', 'en'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'cs';
export const LOCALE_COOKIE = 'locale';

// Request headers set by src/proxy.ts for the page being rendered.
export const LOCALE_HEADER = 'x-site-locale';
export const PATH_HEADER = 'x-site-path';

export function isLocale(value: string | undefined | null): value is Locale {
    return !!value && (locales as readonly string[]).includes(value);
}

// URL scheme: Czech lives at the root ("/", "/contact"), the other languages under a
// prefix ("/sk", "/en/contact"). Every language therefore has its own crawlable URL.

/** "/en/contact" → { locale: 'en', path: '/contact' }; "/contact" → { locale: null, path: '/contact' } */
export function splitLocale(pathname: string): { locale: Locale | null; path: string } {
    const segment = pathname.split('/')[1];
    if (isLocale(segment)) {
        return { locale: segment, path: pathname.slice(segment.length + 1) || '/' };
    }
    return { locale: null, path: pathname || '/' };
}

/** ("/contact", "en") → "/en/contact"; ("/", "cs") → "/" */
export function localizePath(path: string, locale: Locale): string {
    if (locale === defaultLocale) return path || '/';
    return path === '/' || path === '' ? `/${locale}` : `/${locale}${path}`;
}

/** First supported language of an Accept-Language header, in the visitor's order of preference. */
export function localeFromAcceptLanguage(header: string | null | undefined): Locale | null {
    if (!header) return null;
    for (const part of header.split(',')) {
        const code = part.split(';')[0].trim().split('-')[0].toLowerCase();
        if (isLocale(code)) return code;
    }
    return null;
}
