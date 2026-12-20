// Central, hand-editable configuration for the portfolio.
// Texts live in messages/{cs,sk,en}.json — this file only holds values that are
// the same in every language (numbers, URLs, images, feature flags).

export interface SiteProject {
    id: string;
    title: string;
    /** null = projekt ešte nemá verejnú adresu */
    url: string | null;
    partner: { name: string; url: string | null } | null;
    year: string;
    image: string;
    /** Zobrazí pri projekte štítok „Už čoskoro“. */
    comingSoon?: boolean;
}

export const siteConfig = {
    name: 'Matej Jošťák',
    // Veľký nápis v pätičke (menu). Veľkosť písma sa prispôsobí dĺžke textu.
    shortName: "LET'S BUILD.",
    // Produkčná doména (bez lomky na konci). Dá sa prepísať premennou NEXT_PUBLIC_SITE_URL.
    // Používa ju canonical, sitemap, robots.txt, Open Graph aj JSON-LD.
    url: (process.env.NEXT_PUBLIC_SITE_URL || 'https://matejjostak.cz').replace(/\/+$/, ''),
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

    // Riadok „V spolupráci s …“ pod službami. Za zoznamom nasleduje text features.collabMore („a ďalší“).
    collaborators: [
        { name: 'ČVUT FEL', url: 'https://czm.fel.cvut.cz/' },
        { name: 'Flow Crew', url: 'https://www.flowcrew.cz/' },
        { name: 'Dont Care Create', url: 'https://wdcwc.com/' },
        { name: 'Sabir Aliev', url: 'https://sabiraliev.com/' },
        { name: 'Kuki Dream', url: 'https://kukidream.com/' },
        { name: 'PatchByte', url: null }, // bez odkazu, kým nie je projekt verejný
    ] as readonly { name: string; url: string | null }[],

    // Scrollovateľné projekty. Texty (kategória, popis) sú v prekladoch
    // pod projectsShowcase.items.<id>. `partner` je voliteľný.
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
            url: 'https://sabiraliev.com/',
            partner: null,
            year: '2025',
            image: '/project/sabiraliev.jpg',
        },
        {
            id: 'flowcrew',
            title: 'Flow Crew',
            url: 'https://www.flowcrew.cz/',
            partner: null,
            year: '2026',
            image: '/project/flowcrew.jpg',
        },
        {
            id: 'wdcwc',
            title: 'Dont Care Create',
            url: 'https://wdcwc.com/',
            partner: null,
            year: '2025',
            image: '/project/wdcwc.jpg',
        },
        {
            id: 'kukidream',
            title: 'Kuki Dream',
            url: 'https://kukidream.com/',
            partner: null,
            year: '2025',
            image: '/project/kukidream.jpg',
        },
        {
            // Pripravovaný projekt — doplň url a popis, keď bude verejný.
            id: 'reflo',
            title: 'REFLO',
            url: null,
            partner: null,
            comingSoon: true,
            year: '2026',
            image: '/project/reflo.jpg',
        },
        {
            // PatchByte — zatiaľ skrytý. Na zverejnenie vráť title 'PatchByte',
            // url 'https://patchbyte-pied.vercel.app/', image '/project/patchbyte.jpg' a texty v messages.
            id: 'patchbyte',
            title: 'Soon to be announced',
            url: null,
            partner: null,
            comingSoon: true,
            year: '2026',
            image: '/project/announced.jpg',
        },
    ] as readonly SiteProject[],

    // Professional Journey. Texty sú v prekladoch pod journey.items.<id>.
    journey: [
        { id: 'czm-backend', period: '2024', url: 'https://czm.fel.cvut.cz/' },
        { id: 'czm-techlead', period: '2026', url: 'https://czm.fel.cvut.cz/' },
        { id: 'freelance-fullstack', period: '2026', url: null },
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
        { name: 'Python', icon: 'https://cdn.simpleicons.org/python' },
        { name: 'PyTorch', icon: 'https://cdn.simpleicons.org/pytorch' },
        { name: 'Hugging Face', icon: 'https://cdn.simpleicons.org/huggingface' },
        { name: 'Unsloth', icon: '' },
        { name: 'vLLM', icon: 'https://cdn.simpleicons.org/vllm' },
        { name: 'Ollama', icon: 'https://cdn.simpleicons.org/ollama' },
        { name: 'LangChain', icon: 'https://cdn.simpleicons.org/langchain' },
        { name: 'Claude API', icon: 'https://cdn.simpleicons.org/anthropic' },
        { name: 'OpenAI API', icon: '' },
        { name: 'MCP', icon: '' },
        { name: 'Qdrant', icon: 'https://cdn.simpleicons.org/qdrant' },
        { name: 'FastAPI', icon: 'https://cdn.simpleicons.org/fastapi' },
        { name: 'Redis', icon: 'https://cdn.simpleicons.org/redis' },
        { name: 'Supabase', icon: 'https://cdn.simpleicons.org/supabase' },
        { name: 'n8n', icon: 'https://cdn.simpleicons.org/n8n' },
    ],
    tools: [
        { name: 'VS Code', icon: 'https://upload.wikimedia.org/wikipedia/commons/9/9a/Visual_Studio_Code_1.35_icon.svg' },
        { name: 'Figma', icon: 'https://cdn.simpleicons.org/figma' },
        { name: 'GitHub', icon: 'https://cdn.simpleicons.org/github' },
        { name: 'Git', icon: 'https://cdn.simpleicons.org/git' },
        { name: 'Docker', icon: 'https://cdn.simpleicons.org/docker' },
        { name: 'Kubernetes', icon: 'https://cdn.simpleicons.org/kubernetes' },
        { name: 'Terraform', icon: 'https://cdn.simpleicons.org/terraform' },
        { name: 'GitHub Actions', icon: 'https://cdn.simpleicons.org/githubactions' },
        { name: 'Google Cloud', icon: 'https://cdn.simpleicons.org/googlecloud' },
        { name: 'Cloudflare', icon: 'https://cdn.simpleicons.org/cloudflare' },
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
