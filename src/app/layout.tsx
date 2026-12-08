import type { Metadata, Viewport } from 'next';
import dynamic from 'next/dynamic';
import { headers } from 'next/headers';
import { Inter, JetBrains_Mono, Playfair_Display, Alex_Brush } from 'next/font/google';
import { getMessages, getLocale, getTranslations } from 'next-intl/server';
import { siteConfig } from '@/config/site';
import { PATH_HEADER, type Locale } from '@/i18n/settings';
import { isHiddenSubpage } from '@/lib/hidden-pages';
import { jsonLd, languageAlternates, openGraph, projectsGraph, siteGraph, OG_IMAGE } from '@/lib/seo';
import { ThemeProvider, I18nProvider, SmoothScrollProvider } from '@/providers';
import { ThemeAwareClickSpark } from '@/components/ui/ThemeAwareClickSpark';
import { ConditionalNavigation } from '@/components/layout/ConditionalNavigation';
import { ArcPreloaderWrapper } from '@/components/layout/ArcPreloaderWrapper';

import '@/styles/globals.css';

// The site is Czech/Slovak first: `latin-ext` carries č, š, ž, ť, ľ… and is preloaded
// together with `latin`, so accented letters do not pop in late in a fallback font.
const inter = Inter({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-inter',
    display: 'swap',
});

// Used for small labels and far below the fold — loaded on demand, not preloaded.
const jetbrainsMono = JetBrains_Mono({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-jetbrains',
    display: 'swap',
    preload: false,
});

const playfair = Playfair_Display({
    subsets: ['latin', 'latin-ext'],
    variable: '--font-playfair',
    display: 'swap',
    preload: false,
});

const signature = Alex_Brush({
    weight: '400',
    subsets: ['latin', 'latin-ext'],
    variable: '--font-signature',
    display: 'swap',
    preload: false,
});

// The AI assistant is switched off in siteConfig — keep its code out of the main bundle.
const ChatBot = dynamic(() => import('@/components/layout/ChatBot').then((m) => m.ChatBot));

async function currentPath() {
    return (await headers()).get(PATH_HEADER) || '/';
}

export async function generateMetadata(): Promise<Metadata> {
    const t = await getTranslations('metadata');
    const locale = (await getLocale()) as Locale;
    const path = await currentPath();
    const title = t('title');
    const description = t('description');
    const hidden = isHiddenSubpage(path);

    return {
        title: {
            default: title,
            template: `%s | ${siteConfig.name}`,
        },
        description,
        applicationName: siteConfig.name,
        keywords: t.raw('keywords') as string[],
        authors: [{ name: siteConfig.name, url: siteConfig.url }],
        creator: siteConfig.name,
        publisher: siteConfig.name,
        category: 'technology',
        metadataBase: new URL(siteConfig.url),
        alternates: languageAlternates(path, locale),
        openGraph: openGraph(path, locale, title, description),
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [OG_IMAGE.url],
        },
        robots: hidden
            ? { index: false, follow: false }
            : {
                index: true,
                follow: true,
                googleBot: {
                    index: true,
                    follow: true,
                    'max-video-preview': -1,
                    'max-image-preview': 'large',
                    'max-snippet': -1,
                },
            },
        icons: {
            icon: '/favicon.svg',
        },
        formatDetection: { telephone: false },
    };
}

export const viewport: Viewport = {
    themeColor: [
        { media: '(prefers-color-scheme: light)', color: '#ffffff' },
        { media: '(prefers-color-scheme: dark)', color: '#0a0a0f' },
    ],
    width: 'device-width',
    initialScale: 1,
    minimumScale: 1,
};

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const locale = (await getLocale()) as Locale;
    const messages = await getMessages();
    const path = await currentPath();

    return (
        <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
            <body className={`${inter.variable} ${jetbrainsMono.variable} ${playfair.variable} ${signature.variable} font-sans relative`}>
                {/* Structured data for search engines and AI answer engines */}
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(siteGraph(locale, messages)) }} />
                {path === '/' && (
                    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(projectsGraph(locale, messages)) }} />
                )}
                <ThemeProvider>
                    <I18nProvider locale={locale} messages={messages}>
                        <SmoothScrollProvider>
                            <ThemeAwareClickSpark>
                                <ArcPreloaderWrapper>
                                    <ConditionalNavigation>
                                        {children}
                                    </ConditionalNavigation>
                                </ArcPreloaderWrapper>
                                {siteConfig.sections.chatbot && <ChatBot headless />}
                            </ThemeAwareClickSpark>
                        </SmoothScrollProvider>
                    </I18nProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
