export type ProjectStatus = 'In Development' | 'Prototype' | 'Available' | 'Planned';

export interface ProjectRoleConcept {
  name: string;
}

export interface Project {
  id: string;
  index: string;
  name: string;
  category: string;
  description: string;
  status: ProjectStatus;
  image: string;
  gallery: string[];
  features: string[];
  highlights: string[];
  technologies: string[];
  credits: string;
  link?: string;
}

export interface Developer {
  id: string;
  name: string;
  position: string;
  description: string;
  image: string;
  selectedProjects: string[];
  socials: SocialLink[];
}

export interface SocialLink {
  label: string;
  url: string;
}

/* =========================================================
   NEXOR — SITE CONTENT
   Edit this file to change everything on the website:
   images, names, descriptions, statuses, links, projects.
   Image paths are relative to the /public folder, e.g.
   '/assets/projects/nexor-ui.jpg' -> public/assets/projects/nexor-ui.jpg
   ========================================================= */

export const site = {
  brand: 'NexoR',
  domain: 'Nexorhub.xyz',
  founder: 'Omartf14',
  year: 2026,
  discord: 'https://discord.gg/wEwvf45DXH',
  tagline: 'Beyond the ordinary.',
  description: 'A creative space where ideas become digital experiences.',
  copyright: '© 2026 NexoR. All rights reserved.',
};

export const heroStats = [
  { value: '02', label: 'Active projects' },
  { value: '01', label: 'Developer' },
  { value: '∞', label: 'Ideas' },
];

export const marqueeWords = [
  'Design',
  'Development',
  'Roblox Interfaces',
  'Scripts',
  'UI Systems',
  'Experimentation',
  'Creative Tools',
  'NexoR',
];

export const projects: Project[] = [
  {
    id: 'nexor-ui',
    index: '01',
    name: 'NexoR UI',
    category: 'Roblox Interface',
    description:
      'NexoR UI is a standalone Roblox interface project focused on a modern, customizable and visually polished experience.',
    status: 'In Development',
    image: '/assets/projects/nexor-ui/main.jpg',
    gallery: [
      '/assets/projects/nexor-ui/shot-01.jpg',
      '/assets/projects/nexor-ui/shot-02.jpg',
      '/assets/projects/nexor-ui/shot-03.jpg',
    ],
    features: [
      'Black & orange visual identity',
      'Modern, organized interface layout',
      'Customizable interface elements',
      'Role-based visual concepts',
    ],
    highlights: [
      'Every role concept — Owner, Admin, Tester, VIP, Premium, Member and No Member — is designed as its own visual variation inside the same system.',
      'The interface is built around clarity: organized panels, consistent spacing and a restrained orange accent over deep black.',
    ],
    technologies: ['Roblox', 'Luau'],
    credits: 'Designed & developed by Omartf14',
  },
  {
    id: 'nexor-ui-library',
    index: '02',
    name: 'NexoR UI Library',
    category: 'Roblox UI Development',
    description:
      'A UI library concept focused on reusable interface elements, consistent styling and the NexoR visual identity.',
    status: 'Prototype',
    image: '/assets/projects/nexor-ui-library/icon/icon.jpg',
    gallery: [
      '/assets/projects/nexor-ui-library/screenshots/shot-01.jpg',
      '/assets/projects/nexor-ui-library/screenshots/shot-02.jpg',
      '/assets/projects/nexor-ui-library/screenshots/shot-03.jpg',
      '/assets/projects/nexor-ui-library/screenshots/shot-04.jpg',
      '/assets/projects/nexor-ui-library/screenshots/shot-05.jpg',
      '/assets/projects/nexor-ui-library/screenshots/shot-06.jpg',
      '/assets/projects/nexor-ui-library/screenshots/shot-07.jpg',
    ],
    features: [
      'Reusable interface components',
      'Consistent styling across projects',
      'Built around the NexoR visual identity',
    ],
    highlights: [
      'The library is a separate concept from the standalone NexoR UI project — a foundation meant to keep every future interface visually consistent.',
    ],
    technologies: ['Roblox', 'Luau'],
    credits: 'Designed & developed by Omartf14',
  },
];

export const projectStatuses: ProjectStatus[] = [
  'In Development',
  'Prototype',
  'Available',
  'Planned',
];

export const roleConcepts: ProjectRoleConcept[] = [
  { name: 'Owner' },
  { name: 'Admin' },
  { name: 'Tester' },
  { name: 'VIP' },
  { name: 'Premium' },
  { name: 'Member' },
  { name: 'No Member' },
];

export const developers: Developer[] = [
  {
    id: 'omartf14',
    name: 'Omartf14',
    position: 'Founder & Developer',
    description:
      'The creator behind NexoR, focused on developing interfaces, experimenting with ideas and building original digital projects.',
    image: '/assets/profile/omartf14.jpg',
    selectedProjects: ['NexoR UI', 'NexoR UI Library'],
    socials: [{ label: 'Discord', url: 'https://discord.gg/wEwvf45DXH' }],
  },
];

export const galleryImages = [
  {
    src: '/assets/projects/nexor-ui-library/screenshots/shot-01.jpg',
    caption: 'NexoR UI Library — dashboard interface',
    span: 'wide',
  },
  {
    src: '/assets/projects/nexor-ui-library/icon/icon.jpg',
    caption: 'NexoR UI Library — official icon',
    span: 'tall',
  },
  {
    src: '/assets/projects/nexor-ui-library/screenshots/shot-02.jpg',
    caption: 'NexoR UI Library — navigation system',
    span: 'normal',
  },
  {
    src: '/assets/projects/nexor-ui-library/screenshots/shot-03.jpg',
    caption: 'NexoR UI Library — interface detail',
    span: 'normal',
  },
  {
    src: '/assets/projects/nexor-ui-library/screenshots/shot-04.jpg',
    caption: 'NexoR UI Library — player panel',
    span: 'wide',
  },
  {
    src: '/assets/projects/nexor-ui-library/screenshots/shot-05.jpg',
    caption: 'NexoR UI Library — system preview',
    span: 'normal',
  },
  {
    src: '/assets/projects/nexor-ui-library/screenshots/shot-06.jpg',
    caption: 'NexoR UI Library — visual study',
    span: 'normal',
  },
  {
    src: '/assets/projects/nexor-ui-library/screenshots/shot-07.jpg',
    caption: 'NexoR UI Library — final interface capture',
    span: 'wide',
  },
] as const;

export const faqs = [
  {
    question: 'What is NexoR?',
    answer:
      'NexoR is an independent creative brand focused on digital projects, Roblox interfaces, scripts, design and development. Nexorhub.xyz is its home on the web.',
  },
  {
    question: 'Who is behind NexoR?',
    answer:
      'NexoR was founded by Omartf14, who develops the brand’s interfaces and projects.',
  },
  {
    question: 'What projects are being developed?',
    answer:
      'Currently, NexoR UI (a standalone Roblox interface project) and the NexoR UI Library (a UI library concept). Both are shown in the Projects section with their development status.',
  },
  {
    question: 'Where can I follow updates?',
    answer:
      'Development updates are shared in the NexoR Discord community. Join through the Discord button on this website.',
  },
  {
    question: 'Can new projects be added?',
    answer:
      'Yes. The website is built to grow — new projects, developers and gallery images can be added to the site content as they become real.',
  },
];

export const socialLinks: SocialLink[] = [
  { label: 'Discord', url: 'https://discord.gg/wEwvf45DXH' },
];
