/**
 * Static skills data for the portfolio.
 */

import type { Skill } from '@/types/skill';

export const skills: Skill[] = [
  {
    id: '1',
    name: 'TypeScript',
    category: 'languages',
    level: 'expert',
    yearsOfExperience: 6,
    description: 'Expert-level TypeScript development with advanced type system patterns.',
    relatedSkills: ['JavaScript', 'React', 'Node.js'],
  },
  {
    id: '2',
    name: 'React',
    category: 'frameworks',
    level: 'expert',
    yearsOfExperience: 7,
    description: 'Deep expertise in React ecosystem including hooks, server components, and performance optimization.',
    relatedSkills: ['TypeScript', 'Next.js', 'Redux'],
  },
  {
    id: '3',
    name: 'Next.js',
    category: 'frameworks',
    level: 'advanced',
    yearsOfExperience: 4,
    description: 'Proficient with App Router, Server Actions, and full-stack Next.js patterns.',
    relatedSkills: ['React', 'TypeScript', 'Vercel'],
  },
  {
    id: '4',
    name: 'Node.js',
    category: 'languages',
    level: 'advanced',
    yearsOfExperience: 6,
    description: 'Building scalable backend services, APIs, and CLI tools with Node.js.',
    relatedSkills: ['TypeScript', 'Express', 'PostgreSQL'],
  },
  {
    id: '5',
    name: 'PostgreSQL',
    category: 'tools',
    level: 'advanced',
    yearsOfExperience: 5,
    description: 'Database design, query optimization, and ORM usage with Prisma.',
    relatedSkills: ['Node.js', 'Prisma', 'SQL'],
  },
  {
    id: '6',
    name: 'Docker',
    category: 'tools',
    level: 'intermediate',
    yearsOfExperience: 3,
    description: 'Containerization, multi-stage builds, and deployment workflows.',
    relatedSkills: ['Kubernetes', 'CI/CD', 'Linux'],
  },
  {
    id: '7',
    name: 'System Design',
    category: 'domains',
    level: 'advanced',
    yearsOfExperience: 5,
    description: 'Architecting scalable, resilient distributed systems.',
    relatedSkills: ['Microservices', 'AWS', 'Kubernetes'],
  },
  {
    id: '8',
    name: 'Technical Leadership',
    category: 'soft-skills',
    level: 'advanced',
    yearsOfExperience: 4,
    description: 'Leading engineering teams, mentoring, and driving technical strategy.',
    relatedSkills: ['Agile', 'Code Review', 'Architecture'],
  },
];

/**
 * Filter skills by their category.
 * @param category - The skill category to filter by.
 * @returns An array of skills matching the category.
 */
export function getSkillsByCategory(category: Skill['category']): Skill[] {
  return skills.filter((s) => s.category === category);
}

/**
 * Find a skill by its unique identifier.
 * @param id - The skill ID to search for.
 * @returns The matching Skill, or undefined if not found.
 */
export function getSkillById(id: string): Skill | undefined {
  return skills.find((s) => s.id === id);
}

/**
 * Hierarchical skill tree for visualization.
 *
 * Each top-level key is a category, each nested key is a subcategory,
 * and each leaf is an array of skill names.
 */
export interface SkillTree {
  [category: string]: {
    [subcategory: string]: string[];
  };
}

export const skillTree: SkillTree = {
  Frontend: {
    Frameworks: ['React', 'Next.js'],
    Styling: ['CSS', 'Tailwind'],
  },
  Backend: {
    Languages: ['Node.js', 'TypeScript'],
    Databases: ['PostgreSQL', 'Prisma'],
  },
  Tools: {
    Containers: ['Docker'],
    Cloud: ['AWS', 'Vercel'],
  },
  'Soft Skills': {
    Leadership: ['Technical Leadership', 'Mentoring'],
    Process: ['Agile', 'Code Review'],
  },
};
