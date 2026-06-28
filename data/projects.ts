/**
 * Project data for the ls command.
 */

export interface Project {
  name: string;
  description: string;
  url: string;
  tech: string[];
}

export const projects: Project[] = [
  {
    name: 'CLI Portfolio',
    description: 'An interactive, keyboard-driven portfolio website that mimics a retro terminal interface.',
    url: 'https://github.com/example/cli-portfolio',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React Hooks'],
  },
  {
    name: 'Task Master',
    description: 'A productivity app with Kanban boards, time tracking, and team collaboration features.',
    url: 'https://github.com/example/task-master',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Socket.io'],
  },
  {
    name: 'Weather Now',
    description: 'Real-time weather dashboard with beautiful visualizations and location-based forecasts.',
    url: 'https://github.com/example/weather-now',
    tech: ['Vue.js', 'D3.js', 'OpenWeather API', 'Tailwind CSS'],
  },
];
