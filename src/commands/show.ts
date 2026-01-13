import chalk from 'chalk';
import { findSkillById } from '../lib/skill-finder.js';

export function showCommand(skillId: string, options: { raw?: boolean }): void {
  const skill = findSkillById(skillId);

  if (!skill) {
    console.log(chalk.red(`Skill not found: ${skillId}`));
    console.log(chalk.gray('Use "claude-skills list" to see available skills'));
    process.exit(1);
  }

  if (options.raw) {
    // Output raw content (for piping to other tools)
    console.log(skill.raw);
  } else {
    // Pretty output
    console.log(chalk.bold.green(`# ${skill.metadata.name}`));
    console.log(chalk.gray(`Path: ${skill.path}`));
    if (skill.metadata.version) {
      console.log(chalk.gray(`Version: ${skill.metadata.version}`));
    }
    console.log(chalk.gray(`Description: ${skill.metadata.description}\n`));
    console.log(chalk.dim('─'.repeat(60)));
    console.log();
    console.log(skill.content);
  }
}
