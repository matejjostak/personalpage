import { siteConfig } from '@/config/site';
import { personal } from '@/data/personal';
import { defaultLocale, locales, localizePath, type Locale } from '@/i18n/settings';

export const OG_IMAGE = { url: '/og.jpg', width: 1200, height: 630 } as const;

const OG_LOCALES: Record<Locale, string> = { cs: 'cs_CZ', sk: 'sk_SK', en: 'en_US' };

/** Absolute URL of a page in the given language. */
export function absoluteUrl(path: string, locale: Locale = defaultLocale): string {
    const localized = localizePath(path, locale);
    return `${siteConfig.url}${localized === '/' ? '' : localized}` || siteConfig.url;
}

/** canonical + hreflang alternates for a page. */
export function languageAlternates(path: string, locale: Locale) {
    return {
        canonical: absoluteUrl(path, locale),
        languages: {
            ...Object.fromEntries(locales.map((l) => [l, absoluteUrl(path, l)])),
            'x-default': absoluteUrl(path, defaultLocale),
        },
    };
}

export function openGraph(path: string, locale: Locale, title: string, description: string) {
    return {
        type: 'website' as const,
        url: absoluteUrl(path, locale),
        title,
        description,
        siteName: siteConfig.name,
        locale: OG_LOCALES[locale],
        alternateLocale: locales.filter((l) => l !== locale).map((l) => OG_LOCALES[l]),
        images: [{ ...OG_IMAGE, alt: `${siteConfig.name}, ${personal.title}` }],
    };
}

/** Safe serialisation for an inline <script type="application/ld+json">. */
export function jsonLd(data: unknown): string {
    return JSON.stringify(data).replace(/</g, '\\u003c');
}

type Messages = Record<string, any>;

const PERSON_ID = `${siteConfig.url}/#person`;
const BUSINESS_ID = `${siteConfig.url}/#business`;
const WEBSITE_ID = `${siteConfig.url}/#website`;

/** Site-wide structured data: who Matej is, what he offers and where. */
export function siteGraph(locale: Locale, messages: Messages) {
    const description = messages.metadata.description as string;
    const services = messages.features.items as { heading: string; description: string }[];
    const sameAs = personal.socialLinks.map((s) => s.url).filter(Boolean);
    const image = `${siteConfig.url}${personal.avatar || OG_IMAGE.url}`;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebSite',
                '@id': WEBSITE_ID,
                url: siteConfig.url,
                name: siteConfig.name,
                description,
                inLanguage: locale,
                publisher: { '@id': PERSON_ID },
            },
            {
                '@type': 'Person',
                '@id': PERSON_ID,
                name: personal.name,
                url: siteConfig.url,
                image,
                jobTitle: personal.title,
                ...(personal.email ? { email: personal.email } : {}),
                description,
                address: { '@type': 'PostalAddress', addressLocality: 'Praha', addressCountry: 'CZ' },
                knowsLanguage: ['sk', 'cs', 'en'],
                knowsAbout: [
                    ...services.map((s) => s.heading),
                    ...siteConfig.techStack.map((t) => t.name),
                ],
                affiliation: {
                    '@type': 'CollegeOrUniversity',
                    name: 'ČVUT FEL, Centrum znalostního managementu (CZM)',
                    url: 'https://czm.fel.cvut.cz/',
                },
                ...(sameAs.length ? { sameAs } : {}),
            },
            {
                '@type': 'ProfessionalService',
                '@id': BUSINESS_ID,
                name: `${personal.name}, ${personal.title}`,
                url: siteConfig.url,
                image,
                description,
                founder: { '@id': PERSON_ID },
                ...(personal.email ? { email: personal.email } : {}),
                address: { '@type': 'PostalAddress', addressLocality: 'Praha', addressCountry: 'CZ' },
                areaServed: [
                    { '@type': 'Country', name: 'Czechia' },
                    { '@type': 'Country', name: 'Slovakia' },
                    { '@type': 'Place', name: 'Worldwide (remote)' },
                ],
                availableLanguage: ['cs', 'sk', 'en'],
                taxID: siteConfig.billing.ico,
                vatID: siteConfig.billing.dic,
                hasOfferCatalog: {
                    '@type': 'OfferCatalog',
                    name: messages.features.label,
                    itemListElement: services.map((s) => ({
                        '@type': 'Offer',
                        itemOffered: { '@type': 'Service', name: s.heading, description: s.description, provider: { '@id': PERSON_ID } },
                    })),
                },
            },
        ],
    };
}

/** Projects shown on the home page. */
export function projectsGraph(locale: Locale, messages: Messages) {
    const items = messages.projectsShowcase.items as Record<string, { category: string; description: string }>;
    return {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        '@id': `${absoluteUrl('/', locale)}#projects`,
        name: messages.navigation.projects,
        itemListElement: siteConfig.projects.map((project, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
                '@type': 'CreativeWork',
                name: project.title,
                ...(project.url ? { url: project.url } : {}),
                description: items[project.id]?.description,
                genre: items[project.id]?.category,
                dateCreated: project.year,
                ...(project.comingSoon ? { creativeWorkStatus: 'Coming soon' } : {}),
                image: `${siteConfig.url}${project.image}`,
                creator: { '@id': PERSON_ID },
                inLanguage: locale,
            },
        })),
    };
}

export function faqGraph(messages: Messages) {
    const faq = messages.contact.faqData as { q: string; a: string }[];
    return {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    };
}

export function breadcrumbGraph(locale: Locale, trail: { name: string; path: string }[]) {
    return {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: trail.map((t, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: t.name,
            item: absoluteUrl(t.path, locale),
        })),
    };
}
