/**
 * Project domain types.
 */

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  longDescription?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  imageUrl?: string;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectDetail extends Project {
  readme?: string;
  screenshots: string[];
  metrics?: ProjectMetrics;
}

export interface ProjectMetrics {
  stars: number;
  forks: number;
  contributors: number;
  linesOfCode: number;
}
