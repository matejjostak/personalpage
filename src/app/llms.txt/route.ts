import en from '../../../messages/en.json';
import { siteConfig } from '@/config/site';
import { personal } from '@/data/personal';
import { absoluteUrl } from '@/lib/seo';

// /llms.txt — a plain-Markdown summary of the site for AI assistants and answer engines
// (https://llmstxt.org). Generated from the same data as the pages, so it cannot go stale.
export const dynamic = 'force-static';

export function GET() {
    const services = en.features.items;
    const projects = siteConfig.projects.map((p) => {
        const text = (en.projectsShowcase.items as Record<string, { category: string; description: string }>)[p.id];
        const partner = p.partner ? ` Built with ${p.partner.name}.` : '';
        return `- ${p.url ? `[${p.title}](${p.url})` : p.title} (${p.year}${p.comingSoon ? ', coming soon' : ''}, ${text.category.replace(' • ', ', ')}): ${text.description}${partner}`;
    });
    const journey = siteConfig.journey.map((j) => {
        const text = (en.journey.items as Record<string, { role: string; company: string; description: string }>)[j.id];
        return `- ${j.period}: ${text.role}, ${text.company}: ${text.description}`;
    });
    const faq = en.contact.faqData.map((f) => `### ${f.q}\n${f.a}`);

    const body = `# ${personal.name}, ${personal.title}

> ${en.metadata.description} Based in Prague, Czech Republic; works with clients in Czech, Slovak and English.

${personal.bio}

## Services
${services.map((s) => `- **${s.heading}**: ${s.description} (${s.skills.join(', ')})`).join('\n')}

## Selected projects
${projects.join('\n')}

## Experience
${journey.join('\n')}

## Technology
- Stack: ${siteConfig.techStack.map((t) => t.name).join(', ')}
- Tools: ${siteConfig.tools.map((t) => t.name).join(', ')}

## FAQ
${faq.join('\n\n')}

## Contact and business details
- Contact form: ${absoluteUrl('/contact', 'en')}
- Location: Prague, Czech Republic (remote collaboration worldwide)
- Languages: Slovak (native), Czech (fluent), English (professional)
- Business ID (IČO): ${siteConfig.billing.ico}; VAT ID (DIČ): ${siteConfig.billing.dic}
${personal.email ? `- E-mail: ${personal.email}\n` : ''}
## Pages
- [Home, Czech](${absoluteUrl('/', 'cs')})
- [Home, Slovak](${absoluteUrl('/', 'sk')})
- [Home, English](${absoluteUrl('/', 'en')})
- [Contact, English](${absoluteUrl('/contact', 'en')})
`;

    return new Response(body, {
        headers: {
            'Content-Type': 'text/markdown; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
        },
    });
}
