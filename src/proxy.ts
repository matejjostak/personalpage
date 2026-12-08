import { NextResponse, type NextRequest } from 'next/server';
import { isHiddenSubpage } from '@/lib/hidden-pages';
import {
    defaultLocale,
    isLocale,
    LOCALE_COOKIE,
    LOCALE_HEADER,
    PATH_HEADER,
    localeFromAcceptLanguage,
    localizePath,
    splitLocale,
} from '@/i18n/settings';

// Language routing. Czech is served from the root, Slovak and English from /sk and /en,
// so every language has a stable URL of its own (needed for hreflang and indexing).
export function proxy(request: NextRequest) {
    const { pathname, search } = request.nextUrl;
    const { locale: urlLocale, path } = splitLocale(pathname);
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;

    // "/cs/..." is a duplicate of the root version.
    if (urlLocale === defaultLocale) {
        return NextResponse.redirect(new URL(path + search, request.url), 308);
    }

    let locale = urlLocale;
    if (!locale) {
        // No prefix: honour an explicit choice, otherwise the browser language.
        const preferred = isLocale(cookieLocale)
            ? cookieLocale
            : localeFromAcceptLanguage(request.headers.get('accept-language'));
        if (preferred && preferred !== defaultLocale) {
            return NextResponse.redirect(new URL(localizePath(path, preferred) + search, request.url), 307);
        }
        locale = defaultLocale;
    }

    const headers = new Headers(request.headers);
    headers.set(LOCALE_HEADER, locale);
    headers.set(PATH_HEADER, path);

    const response = urlLocale
        ? NextResponse.rewrite(new URL(path + search, request.url), { request: { headers } })
        : NextResponse.next({ request: { headers } });

    // Remember the language of a prefixed URL, so that plain links ("/contact") keep it.
    if (urlLocale && cookieLocale !== urlLocale) {
        response.cookies.set(LOCALE_COOKIE, urlLocale, { path: '/', maxAge: 31536000, sameSite: 'lax' });
    }

    if (isHiddenSubpage(path)) {
        response.headers.set('X-Robots-Tag', 'noindex, nofollow');
    }

    return response;
}

export const config = {
    matcher: [
        '/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)',
    ],
};
