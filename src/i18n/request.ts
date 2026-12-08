import { getRequestConfig } from 'next-intl/server';
import { defaultLocale, isLocale, Locale, LOCALE_COOKIE, LOCALE_HEADER, localeFromAcceptLanguage } from './settings';
import { cookies, headers } from 'next/headers';
import { siteConfig } from '@/config/site';

export default getRequestConfig(async () => {
    const headerStore = await headers();

    let locale: Locale = defaultLocale;

    // Pages: the language comes from the URL (resolved in src/proxy.ts).
    const urlLocale = headerStore.get(LOCALE_HEADER);
    if (isLocale(urlLocale)) {
        locale = urlLocale;
    } else {
        // Requests that do not pass through the proxy (API routes): cookie, then browser language.
        const cookieLocale = (await cookies()).get(LOCALE_COOKIE)?.value;
        locale = isLocale(cookieLocale)
            ? cookieLocale
            : localeFromAcceptLanguage(headerStore.get('accept-language')) ?? defaultLocale;
    }

    return {
        locale,
        messages: (await import(`../../messages/${locale}.json`)).default,
        timeZone: siteConfig.timeZone
    };
});
