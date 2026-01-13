import { readFileSync } from 'fs';
import matter from 'gray-matter';
import type { Skill, SkillMetadata } from './types.js';
import { basename, dirname } from 'path';

export function parseSkillFile(filePath: string): Skill {
  const raw = readFileSync(filePath, 'utf-8');
  const { data, content } = matter(raw);

  const metadata: SkillMetadata = {
    name: data.name || basename(dirname(filePath)),
    description: data.description || '',
    version: data.version,
    dependencies: data.dependencies,
    context: data.context
  };

  // Use folder name as ID
  const id = basename(dirname(filePath));

  return {
    id,
    path: filePath,
    metadata,
    content: content.trim(),
    raw
  };
}

export function getSkillSummary(skill: Skill): string {
  return `${skill.id}: ${skill.metadata.description}`;
}
