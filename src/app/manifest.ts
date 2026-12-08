import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { personal } from '@/data/personal';

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: `${siteConfig.name}, ${personal.title}`,
        short_name: siteConfig.name,
        description: personal.bio,
        start_url: '/',
        display: 'standalone',
        background_color: '#0a0a0f',
        theme_color: '#0a0a0f',
        icons: [{ src: '/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
    };
}
