import { getRequestConfig } from 'next-intl/server';
import { defaultLocale, isLocale, Locale, LOCALE_COOKIE } from './settings';
import { cookies, headers } from 'next/headers';
import { siteConfig } from '@/config/site';

export default getRequestConfig(async () => {
    const cookieStore = await cookies();
    const headerStore = await headers();

    let locale: Locale = defaultLocale;

    const cookieLocale = cookieStore.get(LOCALE_COOKIE)?.value;
    if (isLocale(cookieLocale)) {
        locale = cookieLocale;
    } else {
        // No explicit choice yet: honour the browser language if we support it, otherwise Czech.
        const acceptLanguage = headerStore.get('accept-language');
        const preferredLocale = acceptLanguage?.split(',')[0].split('-')[0].toLowerCase();
        if (isLocale(preferredLocale)) {
            locale = preferredLocale;
        }
    }

    return {
        locale,
        messages: (await import(`../../messages/${locale}.json`)).default,
        timeZone: siteConfig.timeZone
    };
});
