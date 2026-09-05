export const SITE = {
  name: 'Zylino',
  domain: 'zylino.dev',
  url: 'https://zylino.dev',
  email: 'hello@zylino.dev',
  adminEmail: 'officialzylino@gmail.com',
  tagline: 'Digital products. Built differently.',
  description:
    'An independent digital development studio focused on creating modern websites, software, automation, and intelligent digital systems.',
} as const;

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
] as const;

export const TRUST_ITEMS = [
  'Custom-built',
  'Responsive by default',
  'Fast execution',
  'Modern technology',
  'End-to-end development',
  'International-ready',
] as const;

export const SERVICES = [
  {
    id: 'web-design',
    title: 'Web Design & Development',
    description:
      'Modern business websites designed around the company goals, brand, customers, and content.',
  },
  {
    id: 'landing-pages',
    title: 'Landing Pages',
    description:
      'High-quality, conversion-focused landing pages for businesses, products, campaigns, and startups.',
  },
  {
    id: 'web-apps',
    title: 'Web Applications',
    description:
      'Custom dashboards, client portals, internal tools, SaaS interfaces, and business platforms.',
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    description:
      'AI features, intelligent workflows, automation systems, AI APIs, data processing, and business automation.',
  },
  {
    id: 'integrations',
    title: 'Integrations',
    description:
      'Payments, APIs, analytics, CRM, forms, email systems, databases, and third-party services.',
  },
  {
    id: 'custom-products',
    title: 'Custom Digital Products',
    description:
      'Technology built around a specific business problem rather than forcing the business into a template.',
  },
] as const;

export const CONCEPT_PROJECTS = [
  {
    id: 'restaurant',
    title: 'Restaurant Website',
    category: 'Hospitality',
    description: 'A modern restaurant website with online reservations, menu showcase, and brand storytelling.',
    tags: ['React', 'CMS', 'Responsive'],
  },
  {
    id: 'real-estate',
    title: 'Real Estate Platform',
    category: 'Property',
    description: 'Property listings platform with search, filters, and interactive maps for real estate businesses.',
    tags: ['Next.js', 'Maps', 'Database'],
  },
  {
    id: 'saas-dashboard',
    title: 'SaaS Dashboard',
    category: 'Software',
    description: 'A clean, data-rich dashboard interface for a subscription-based software product.',
    tags: ['React', 'Charts', 'Auth'],
  },
  {
    id: 'ai-assistant',
    title: 'AI Business Assistant',
    category: 'AI',
    description: 'An intelligent assistant interface powered by AI APIs for business automation and support.',
    tags: ['AI API', 'React', 'NLP'],
  },
  {
    id: 'ecommerce',
    title: 'E-commerce Experience',
    category: 'Retail',
    description: 'A premium online shopping experience with product presentation and streamlined checkout.',
    tags: ['React', 'Payments', 'CMS'],
  },
] as const;

export const WHY_ZYLINO = [
  {
    number: '01',
    title: 'Speed without cutting corners',
    description:
      'Move from idea to working product quickly without sacrificing quality or technical integrity.',
  },
  {
    number: '02',
    title: 'Built around the business',
    description:
      'Every solution is designed around actual requirements rather than forcing a generic template.',
  },
  {
    number: '03',
    title: 'End-to-end development',
    description:
      'Design, development, integrations, testing, and deployment handled as one complete process.',
  },
  {
    number: '04',
    title: 'Direct communication',
    description:
      'Technical communication kept clear and understandable. No unnecessary complexity.',
  },
  {
    number: '05',
    title: 'Modern technology',
    description:
      'Current tools and approaches used where they genuinely improve the result.',
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'Understand the business, audience, goals, and technical requirements.',
  },
  {
    number: '02',
    title: 'Design',
    description:
      'Create the structure, UX, visual direction, and interface.',
  },
  {
    number: '03',
    title: 'Build',
    description:
      'Develop the website, application, integrations, automation, or digital product.',
  },
  {
    number: '04',
    title: 'Launch',
    description:
      'Test, optimize, deploy, and deliver the final product.',
  },
] as const;

export const TECHNOLOGIES = [
  'React',
  'TypeScript',
  'JavaScript',
  'Vite',
  'Node.js',
  'Python',
  'FastAPI',
  'Flutter',
  'Supabase',
  'PostgreSQL',
  'REST APIs',
  'AI APIs',
  'Vercel',
] as const;

export const PROJECT_TYPES = [
  'Website',
  'Landing Page',
  'Web Application',
  'AI / Automation',
  'Integration',
  'Custom Product',
  'Other',
] as const;

export const BUDGET_RANGES = [
  'Select budget range',
  'Under $2,000',
  '$2,000 - $5,000',
  '$5,000 - $10,000',
  '$10,000 - $25,000',
  '$25,000+',
  'Not sure yet',
] as const;
