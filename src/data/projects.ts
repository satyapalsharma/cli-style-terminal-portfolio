/**
 * Static project data for the portfolio.
 */

import type { Project } from '@/types/project';

export const projects: Project[] = [
  {
    id: '1',
    name: 'CLI Portfolio',
    slug: 'cli-portfolio',
    description: 'An interactive, keyboard-driven portfolio website that mimics a retro terminal interface.',
    longDescription:
      'Built with Next.js and TypeScript, this portfolio showcases modern web development techniques while paying homage to classic command-line interfaces. Features include command parsing, history navigation, and dynamic content rendering.',
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React Hooks'],
    githubUrl: 'https://github.com/example/cli-portfolio',
    liveUrl: 'https://example.com',
    featured: true,
    createdAt: '2024-01-15',
    updatedAt: '2024-03-10',
  },
  {
    id: '2',
    name: 'Task Master',
    slug: 'task-master',
    description: 'A productivity app with Kanban boards, time tracking, and team collaboration features.',
    longDescription:
      'Task Master helps teams organize work efficiently with drag-and-drop Kanban boards, integrated time tracking, and real-time collaboration. Built with a focus on performance and user experience.',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
    githubUrl: 'https://github.com/example/task-master',
    liveUrl: 'https://taskmaster.example.com',
    featured: true,
    createdAt: '2023-08-20',
    updatedAt: '2024-02-05',
  },
  {
    id: '3',
    name: 'Weather Now',
    slug: 'weather-now',
    description: 'Real-time weather dashboard with beautiful visualizations and location-based forecasts.',
    longDescription:
      'Weather Now provides hyper-local weather forecasts with stunning data visualizations. It aggregates data from multiple sources to deliver accurate, up-to-date weather information.',
    techStack: ['Vue.js', 'D3.js', 'OpenWeather API', 'Tailwind CSS'],
    githubUrl: 'https://github.com/example/weather-now',
    liveUrl: 'https://weather.example.com',
    featured: false,
    createdAt: '2023-05-10',
    updatedAt: '2023-11-30',
  },
  {
    id: '4',
    name: 'Code Snippet Manager',
    slug: 'snippet-manager',
    description: 'A developer tool for organizing, tagging, and sharing code snippets across projects.',
    longDescription:
      'Never lose a useful code snippet again. This tool lets developers save, tag, and quickly retrieve code snippets with full-text search and syntax highlighting for dozens of languages.',
    techStack: ['Svelte', 'Go', 'SQLite', 'Algolia'],
    githubUrl: 'https://github.com/example/snippet-manager',
    featured: false,
    createdAt: '2023-02-14',
    updatedAt: '2023-09-22',
  },
];

/**
 * Find a project by its URL slug.
 * @param slug - The project slug to search for.
 * @returns The matching Project, or undefined if not found.
 */
export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/**
 * Get all projects marked as featured.
 * @returns An array of featured Project objects.
 */
export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}
