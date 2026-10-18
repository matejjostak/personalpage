// Central, hand-editable configuration for the portfolio.
// Texts live in messages/{cs,sk,en}.json — this file only holds values that are
// the same in every language (numbers, URLs, images, feature flags).

export const siteConfig = {
    name: 'Matej Jošťák',
    shortName: 'JOŠŤÁK',
    url: 'https://your-domain.com', // TODO: doplniť produkčnú doménu
    timeZone: 'Europe/Prague',

    // Fakturačné údaje zobrazené vo footeri
    billing: {
        ico: '29753872',
        dic: 'CZ688546376',
    },

    // Štatistiky v sekcii „Professional Statistics“.
    // Texty sú v prekladoch pod profileStats.items.<key>.
    stats: [
        { key: 'projects', value: 10, suffix: '+', href: '/#projects' },
        { key: 'experience', value: 3, suffix: '', href: '/#journey' },
    ],

    collaborators: [
        { name: 'PNH Media', url: null },
        { name: 'PNH LIMITLESS', url: null },
        { name: 'ČVUT FEL', url: 'https://czm.fel.cvut.cz/' },
    ],

    // Scrollovateľné projekty. Texty (kategória, popis) sú v prekladoch
    // pod projectsShowcase.items.<id>.
    projects: [
        {
            id: 'moodle',
            title: 'Moodle ČVUT FEL',
            url: 'https://moodle.fel.cvut.cz',
            partner: { name: 'CZM ČVUT FEL', url: 'https://czm.fel.cvut.cz/' },
            year: '2025',
            image: '/project/moodle-fel.jpg',
        },
        {
            id: 'sabiraliev',
            title: 'Sabir Aliev',
            url: 'https://www.sabiraliev.com/',
            partner: { name: 'PNH Media', url: null },
            year: '2025',
            image: '/project/sabiraliev.jpg',
        },
        {
            id: 'doktorzub',
            title: 'Doktor Zub',
            url: 'https://doktorzub.com/',
            partner: { name: 'PNH Media', url: null },
            year: '2025',
            image: '/project/doktorzub.jpg',
        },
        {
            id: 'kukidream',
            title: 'Kuki Dream',
            url: 'https://kukidream.com/',
            partner: { name: 'PNH Media', url: null },
            year: '2025',
            image: '/project/kukidream.jpg',
        },
    ],

    // Professional Journey. Texty sú v prekladoch pod journey.items.<id>.
    journey: [
        { id: 'czm-backend', period: '2025', url: 'https://czm.fel.cvut.cz/' },
        { id: 'czm-techlead', period: '2026', url: 'https://czm.fel.cvut.cz/' },
        { id: 'pnh-fullstack', period: '2026', url: null },
    ],

    // Tech stack v sekcii „My Short Story“
    techStack: [
        { name: 'TypeScript', icon: 'https://cdn.simpleicons.org/typescript' },
        { name: 'JavaScript', icon: 'https://cdn.simpleicons.org/javascript' },
        { name: 'React', icon: 'https://cdn.simpleicons.org/react' },
        { name: 'Next.js', icon: 'https://cdn.simpleicons.org/nextdotjs' },
        { name: 'React Native', icon: 'https://cdn.simpleicons.org/expo' },
        { name: 'Node.js', icon: 'https://cdn.simpleicons.org/nodedotjs' },
        { name: 'Tailwind CSS', icon: 'https://cdn.simpleicons.org/tailwindcss' },
        { name: 'PostgreSQL', icon: 'https://cdn.simpleicons.org/postgresql' },
        { name: 'Prisma', icon: 'https://cdn.simpleicons.org/prisma' },
        { name: 'PHP', icon: 'https://cdn.simpleicons.org/php' },
    ],
    tools: [
        { name: 'VS Code', icon: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg' },
        { name: 'Figma', icon: 'https://cdn.simpleicons.org/figma' },
        { name: 'GitHub', icon: 'https://cdn.simpleicons.org/github' },
        { name: 'Git', icon: 'https://cdn.simpleicons.org/git' },
        { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' },
        { name: 'Vercel', icon: 'https://cdn.simpleicons.org/vercel' },
        { name: 'Firebase', icon: 'https://cdn.simpleicons.org/firebase' },
        { name: 'Linux', icon: 'https://cdn.simpleicons.org/linux' },
        { name: 'Postman', icon: 'https://cdn.simpleicons.org/postman' },
        { name: 'Moodle', icon: 'https://cdn.simpleicons.org/moodle' },
    ],

    // Prepínače sekcií. `false` = sekcia sa nezobrazí, ale kód aj dáta ostávajú.
    // Pre opätovné zapnutie stačí nastaviť `true`.
    sections: {
        certifications: false, // Certifications & Achievements
        devStats: false, // GitHub Ecosystem + Kaggle Intelligence + WakaTime Metrics
        journal: false, // Journal & Insights
        latestStories: false, // Latest Stories / Articles
        chatbot: false, // AI asistent (odpovedá z dát pôvodného autora v src/data/portfolio.ts)
        // Podstránky /skills, /experience, /projects, /achievements, /blog, /gallery, /resume
        // stále obsahujú obsah pôvodného autora — odkazy na ne sú skryté.
        subpages: false,
    },
} as const;

export type SiteConfig = typeof siteConfig;
