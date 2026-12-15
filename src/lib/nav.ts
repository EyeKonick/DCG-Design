import services from '../data/services.json';
import projects from '../data/projects.json';
import articles from '../data/articles.json';

export type Service = (typeof services)[number];
export type Project = (typeof projects)[number] & { transformations?: boolean };
export type Article = (typeof articles)[number];
export interface SubGroup { title?: string; links: { href: string; label: string }[] }
export interface NavItem { href: string; label: string; groups?: SubGroup[]; all?: string; wide?: boolean }

/** The 5 service categories, in the client's order, each with its services. */
export const categories = [...new Set(services.map((s) => s.category))].map((name) => ({ name, services: services.filter((s) => s.category === name) }));

export const nav: NavItem[] = [
  { href: '/about', label: 'Studio', groups: [{ links: [
    { href: '/about#approach', label: 'Our Approach' },
    { href: '/about#values', label: 'Our Values' },
    { href: '/about#principal', label: 'Principal Designer' },
    { href: '/about#team', label: 'Design Team' },
  ] }] },
  { href: '/services', label: 'Services', all: 'All services', wide: true,
    groups: categories.map((c) => ({ title: c.name, links: c.services.map((s) => ({ href: `/services/${s.slug}`, label: s.name })) })) },
  { href: '/projects', label: 'Projects', all: 'All projects', groups: [{ links: projects.map((p) => ({ href: `/projects/${p.slug}`, label: p.name })) }] },
  { href: '/process', label: 'Process' },
  { href: '/insights', label: 'Insights' },
];

export const isRender = (p: { status: string }) => p.status !== 'Completed';
export { services, projects, articles };
