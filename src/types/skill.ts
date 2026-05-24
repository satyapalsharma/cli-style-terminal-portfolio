/**
 * Skill domain types.
 */

export type SkillCategory = 'languages' | 'frameworks' | 'tools' | 'soft-skills' | 'domains';

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced' | 'expert';

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  yearsOfExperience: number;
  description: string;
  relatedSkills: string[];
}

export interface SkillTreeNode {
  skill: Skill;
  children: SkillTreeNode[];
  depth: number;
}
