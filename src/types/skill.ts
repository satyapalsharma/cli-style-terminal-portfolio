/**
 * Skill domain types.
 */

/** Categories for grouping skills. */
export type SkillCategory = 'languages' | 'frameworks' | 'tools' | 'soft-skills' | 'domains';

/** Proficiency levels for skills. */
export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

/** A single skill entry. */
export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience: number;
  description: string;
  relatedSkills: string[];
}

/** A node in the skill tree hierarchy. */
export interface SkillTreeNode {
  skill: Skill;
  children: SkillTreeNode[];
  depth: number;
}
