import type { PersonalInfo } from '@/types';

// Personal details used on every page. Kept apart from portfolio.ts so the home page
// does not have to download the whole (large) portfolio data set.
export const personal: PersonalInfo = {
    name: 'Matej Jošťák',
    title: 'Forward Deployed Engineer',
    subtitle: 'Forward Deployed Engineer • AI Agents in Production • Full Stack Development',
    bio: 'Forward deployed engineer and full stack developer. Deploys AI agents into applications and business workflows and builds the software around them: web and mobile apps, booking systems and custom software. Tech Lead at CZM ČVUT FEL and the builder behind Flow Crew.',
    // Fotka je dočasne skrytá (nízka kvalita). Vráť '/about/matej.jpg' alebo novú fotku, keď bude.
    avatar: '',
    location: 'Praha, Česká republika',
    // Kontaktný e-mail (zobrazuje sa na webe a chodia naň správy z formulára). Telefón: prázdne = nezobrazí sa.
    email: 'info@matejjostak.cz',
    phone: '',
    resumeUrl: '/resume',
    website: '',
    languages: [
        { name: 'Slovak', level: 'Native' },
        { name: 'Czech', level: 'Fluent' },
        { name: 'English', level: 'Professional' },
    ],
    // TODO: doplniť vlastné profily, napr.
    // { platform: 'GitHub', url: 'https://github.com/...', icon: 'github', username: '...' },
    // { platform: 'LinkedIn', url: 'https://linkedin.com/in/...', icon: 'linkedin', username: '...' },
    // { platform: 'Instagram', url: 'https://instagram.com/...', icon: 'instagram', username: '...' },
    socialLinks: [
        { platform: 'GitHub', url: 'https://github.com/matejjostak', icon: 'github', username: 'matejjostak' },
    ],
};
