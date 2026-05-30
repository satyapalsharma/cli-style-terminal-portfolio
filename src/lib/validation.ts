/**
 * Validation utilities for the application.
 */

import type { SkillLevel, SkillCategory } from '@/types/skill';

/**
 * Validate that a string is a non-empty string.
 */
export function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Validate a skill level.
 */
export function isValidSkillLevel(level: unknown): level is SkillLevel {
  return ['beginner', 'intermediate', 'advanced', 'expert'].includes(level as string);
}

/**
 * Validate a skill category.
 */
export function isValidSkillCategory(category: unknown): category is SkillCategory {
  return ['languages', 'frameworks', 'tools', 'soft-skills', 'domains'].includes(category as string);
}

/**
 * Validate a project slug format.
 */
export function isValidSlug(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug) && slug.length > 0 && slug.length <= 50;
}
