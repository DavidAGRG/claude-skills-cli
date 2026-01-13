import { globSync } from 'glob';
import { existsSync } from 'fs';
import { loadConfig } from './config-manager.js';
import { parseSkillFile } from './skill-parser.js';
import type { Skill, SkillSearchResult } from './types.js';

export function findAllSkills(): Skill[] {
  const config = loadConfig();
  const skills: Skill[] = [];

  for (const basePath of config.paths) {
    if (!existsSync(basePath)) {
      continue;
    }

    // Find all SKILL.md files in subdirectories
    const pattern = `${basePath}/*/SKILL.md`;
    const files = globSync(pattern);

    for (const file of files) {
      try {
        const skill = parseSkillFile(file);
        skills.push(skill);
      } catch {
        // Skip invalid skill files
      }
    }
  }

  // Sort by name
  return skills.sort((a, b) => a.id.localeCompare(b.id));
}

export function findSkillById(id: string): Skill | undefined {
  const skills = findAllSkills();
  return skills.find(s => s.id === id || s.metadata.name.toLowerCase() === id.toLowerCase());
}

export function searchSkills(query: string): SkillSearchResult[] {
  const skills = findAllSkills();
  const results: SkillSearchResult[] = [];
  const lowerQuery = query.toLowerCase();

  for (const skill of skills) {
    let matchType: 'name' | 'description' | 'content' | undefined;
    let matchScore = 0;

    // Check name match (highest priority)
    if (skill.id.toLowerCase().includes(lowerQuery) ||
        skill.metadata.name.toLowerCase().includes(lowerQuery)) {
      matchType = 'name';
      matchScore = 100;
    }
    // Check description match
    else if (skill.metadata.description.toLowerCase().includes(lowerQuery)) {
      matchType = 'description';
      matchScore = 50;
    }
    // Check content match
    else if (skill.content.toLowerCase().includes(lowerQuery)) {
      matchType = 'content';
      matchScore = 25;
    }

    if (matchType) {
      results.push({ skill, matchType, matchScore });
    }
  }

  // Sort by score (highest first)
  return results.sort((a, b) => b.matchScore - a.matchScore);
}
