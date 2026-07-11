/**
 * Project domain types.
 */

/** A portfolio project entry. */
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

/** Extended project details with additional media and metrics. */
export interface ProjectDetail extends Project {
  readme?: string;
  screenshots: string[];
  metrics?: ProjectMetrics;
}

/** Quantitative metrics for a project. */
export interface ProjectMetrics {
  stars: number;
  forks: number;
  contributors: number;
  linesOfCode: number;
}
