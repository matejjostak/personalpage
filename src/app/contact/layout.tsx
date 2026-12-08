import type { Metadata } from 'next';
import { getLocale, getMessages, getTranslations } from 'next-intl/server';
import type { Locale } from '@/i18n/settings';
import { breadcrumbGraph, faqGraph, jsonLd, languageAlternates, openGraph } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
    const locale = (await getLocale()) as Locale;
    const t = await getTranslations('metadata');
    const title = t('contactTitle');
    const description = t('contactDescription');

    return {
        title,
        description,
        alternates: languageAlternates('/contact', locale),
        openGraph: openGraph('/contact', locale, title, description),
        twitter: { card: 'summary_large_image', title, description },
    };
}

export default async function ContactLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const locale = (await getLocale()) as Locale;
    const messages = await getMessages();
    const nav = messages.navigation as Record<string, string>;

    return (
        <>
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(faqGraph(messages)) }} />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: jsonLd(breadcrumbGraph(locale, [
                        { name: nav.home, path: '/' },
                        { name: nav.contact, path: '/contact' },
                    ])),
                }}
            />
            {children}
        </>
    );
}
