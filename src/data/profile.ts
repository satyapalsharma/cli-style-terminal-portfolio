/**
 * Profile data for the about section.
 */

export interface Profile {
  name: string;
  bio: string;
  technicalSummary: string[];
}

export const profile: Profile = {
  name: 'Alex Chen',
  bio: 'Full-Stack Engineer passionate about building elegant, performant web applications. I specialize in TypeScript, React, and Node.js, with a keen eye for user experience and clean architecture.',
  technicalSummary: [
    'TypeScript & JavaScript',
    'React & Next.js',
    'Node.js & Express',
    'PostgreSQL & Prisma',
    'Docker & CI/CD',
    'Open Source Contributor',
  ],
};
