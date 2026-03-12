import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 1,
    title: 'ASAP! — AI Website Generator',
    description: 'AI-powered generator producing complete, production-ready websites with just a prompt.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'Clerk', 'Drizzle ORM'],
    badge: 'SINCE FEB \'26',
    badgeColor: 'cyan',
    link: 'https://github.com/SohamGhoshCode',
    featured: true,
  },
  {
    id: 2,
    title: 'Portfolio Website',
    description: 'Modern, responsive portfolio with animations and interactive components.',
    tech: ['React', 'TypeScript', 'Framer Motion', 'Vite', 'Tailwind CSS'],
    badge: 'FEATURED',
    badgeColor: 'green',
    link: 'https://github.com/SohamGhoshCode',
    featured: true,
  },
  {
    id: 3,
    title: 'MERN Stack App',
    description: 'Full-stack application with MongoDB, Express, React, and Node.js.',
    tech: ['MongoDB', 'Express', 'React', 'Node.js', 'JWT'],
    badge: 'COMPLETE',
    badgeColor: 'purple',
    link: 'https://github.com/SohamGhoshCode',
    featured: false,
  },
];
