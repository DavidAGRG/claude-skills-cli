export interface SkillMetadata {
  name: string;
  description: string;
  version?: string;
  dependencies?: string;
  context?: string;
}

export interface Skill {
  id: string;           // Folder name (e.g., "aws-cdk-builder")
  path: string;         // Full path to SKILL.md
  metadata: SkillMetadata;
  content: string;      // Markdown content without frontmatter
  raw: string;          // Full file content
}

export interface Config {
  paths: string[];
  default_editor?: string;
}

export interface SkillSearchResult {
  skill: Skill;
  matchType: 'name' | 'description' | 'content';
  matchScore: number;
}
