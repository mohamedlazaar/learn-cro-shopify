import { Phase } from '../types/curriculum';

export const CRO_PHASES: Phase[] = [
  {
    id: 'phase-1',
    order: 1,
    title: 'Foundations',
    weeks: 'Weeks 1–4',
    description: 'Master ecommerce funnel dynamics, Shopify architecture surface areas, pixel tracking, and rigorous heuristic friction mapping.',
    moduleIds: ['module-1', 'module-2', 'module-3', 'module-4'],
    trackId: 'cro',
  },
  {
    id: 'phase-2',
    order: 2,
    title: 'Experimentation',
    weeks: 'Weeks 5–8',
    description: 'Formulate hypotheses, master sample size statistics, build flicker-free A/B testing frameworks, and optimize Core Web Vitals.',
    moduleIds: ['module-5', 'module-6', 'module-7', 'module-8'],
    trackId: 'cro',
  },
  {
    id: 'phase-3',
    order: 3,
    title: 'Optimization',
    weeks: 'Weeks 9–12',
    description: 'Engineer high-converting PDPs, friction-free cart drawers, Checkout UI extensions, post-purchase funnels, and ethical personalization.',
    moduleIds: ['module-9', 'module-10', 'module-11', 'module-12'],
    trackId: 'cro',
  },
  {
    id: 'phase-4',
    order: 4,
    title: 'Scale & Capstone',
    weeks: 'Weeks 13–16',
    description: 'Run 90-day program roadmaps, deploy Shopify Functions & Edge A/B routing, ship the 10-deliverable capstone theme, and craft a portfolio case study.',
    moduleIds: ['module-13', 'module-14', 'module-15', 'module-16'],
    trackId: 'cro',
  },
  {
    id: 'phase-5',
    order: 5,
    title: 'Advanced Specialties',
    weeks: 'Weeks 17–20',
    description: 'Master mobile thumb-zone ergonomics, conversion copywriting & risk reversal, high-ticket B2B volume pricing funnels, and global Shopify Markets multi-currency localization.',
    moduleIds: ['module-17', 'module-18', 'module-19', 'module-20'],
    trackId: 'cro',
  },
  {
    id: 'phase-6',
    order: 6,
    title: 'Mastery & Enterprise QA',
    weeks: 'Weeks 21–25',
    description: 'Harness behavioral economics & choice architecture, engineer predictive search and faceted filtering, automate A/B testing with Playwright CI/CD, pass the Master CRO Certification Exam, and master end-to-end real-world client execution from Day 1 to project handoff.',
    moduleIds: ['module-21', 'module-22', 'module-23', 'module-24', 'module-25'],
    trackId: 'cro',
  },
];

export const DEV_PHASES: Phase[] = [
  {
    id: 'dev-phase-1',
    order: 1,
    title: 'Shopify Core, Liquid & Theme Architecture',
    weeks: 'Weeks 1–4',
    description: 'Master the modern Shopify ecosystem: Shopify CLI, Horizon-era Theme Blocks (/blocks), deep Liquid templating, JSON templates, section groups, Web Components, and Ajax Cart API.',
    moduleIds: ['dev-module-1', 'dev-module-2', 'dev-module-3', 'dev-module-4'],
    trackId: 'dev',
  },
  {
    id: 'dev-phase-2',
    order: 2,
    title: 'Data Modeling, Customer Accounts & Checkout Extensibility',
    weeks: 'Weeks 5–8',
    description: 'Architect custom data models with Metafields & Metaobjects, implement passwordless Customer Accounts & Privacy APIs, build Preact Checkout UI Extensions, and compile high-speed WebAssembly Shopify Functions.',
    moduleIds: ['dev-module-5', 'dev-module-6', 'dev-module-7', 'dev-module-8'],
    trackId: 'dev',
  },
  {
    id: 'dev-phase-3',
    order: 3,
    title: 'Full-Stack Shopify App Development & APIs',
    weeks: 'Weeks 9–12',
    description: 'Build enterprise Shopify Apps with React Router, Node.js & Prisma, master GraphQL Admin API queries and leaky bucket rate limits, orchestrate event-driven Webhooks with HMAC verification, and integrate Managed Pricing / Billing API with Polaris web components.',
    moduleIds: ['dev-module-9', 'dev-module-10', 'dev-module-11', 'dev-module-12'],
    trackId: 'dev',
  },
  {
    id: 'dev-phase-4',
    order: 4,
    title: 'Headless Hydrogen, B2B, Flow & Enterprise CI/CD',
    weeks: 'Weeks 13–16',
    description: 'Deploy headless storefronts with the framework-agnostic Hydrogen toolkit (React Router & Next.js) on Oxygen, implement Shopify Plus B2B wholesale architecture, build custom Shopify Flow triggers, automate GitHub theme CI/CD, and conduct Playwright E2E testing.',
    moduleIds: ['dev-module-13', 'dev-module-14', 'dev-module-15', 'dev-module-16'],
    trackId: 'dev',
  },
];

export const COPYWRITING_PHASES: Phase[] = [
  {
    id: 'copy-phase-1',
    order: 1,
    title: 'Foundations, Buyer Psychology & VoC Research',
    weeks: 'Weeks 1–3',
    description: 'Master conversion copywriting fundamentals, Eugene Schwartz’s Awareness & Sophistication stages, Momoko Price’s Voice-of-Customer message mining, and timeless persuasion frameworks (PAS, AIDA, BAB, Cialdini, and Sugarman’s Slippery Slide).',
    moduleIds: ['copy-module-1', 'copy-module-2', 'copy-module-3'],
    trackId: 'copywriting',
  },
  {
    id: 'copy-phase-2',
    order: 2,
    title: 'Hooks, Headlines & High-Converting Web Pages',
    weeks: 'Weeks 4–6',
    description: 'Write scroll-stopping headlines with Ogilvy’s 80-cent rule and the 4 U’s, craft crystal-clear Unique Value Propositions, architect full landing pages, write sensory ecommerce PDP copy, and build long-form sales pages with irresistible risk reversal.',
    moduleIds: ['copy-module-4', 'copy-module-5', 'copy-module-6'],
    trackId: 'copywriting',
  },
  {
    id: 'copy-phase-3',
    order: 3,
    title: 'Email Sequences, Paid Ads & UX Microcopy',
    weeks: 'Weeks 7–9',
    description: 'Engineer high-converting lifecycle email flows (Welcome, Abandoned Cart, Launch), write direct-response Meta/TikTok/Google ads with airtight message match, and optimize CTA buttons, forms, and checkout microcopy.',
    moduleIds: ['copy-module-7', 'copy-module-8', 'copy-module-9'],
    trackId: 'copywriting',
  },
  {
    id: 'copy-phase-4',
    order: 4,
    title: 'Editing, A/B Testing, Ethics & Portfolio Capstone',
    weeks: 'Weeks 10–12',
    description: 'Apply Joanna Wiebe’s 7-Sweep editing system, upgrade weak claims with concrete proof, validate copy with 5-second tests and A/B experiments, uphold ethical persuasion standards, and build a client-winning copywriting portfolio.',
    moduleIds: ['copy-module-10', 'copy-module-11', 'copy-module-12'],
    trackId: 'copywriting',
  },
];

export const PHASES: Phase[] = [...CRO_PHASES, ...DEV_PHASES, ...COPYWRITING_PHASES];

export function getPhasesByTrack(track: 'cro' | 'dev' | 'copywriting'): Phase[] {
  return PHASES.filter((p) => p.trackId === track);
}
