import chalk from 'chalk';
import { findAllSkills } from '../lib/skill-finder.js';

export function listCommand(options: { verbose?: boolean }): void {
  const skills = findAllSkills();

  if (skills.length === 0) {
    console.log(chalk.yellow('No skills found. Add a path with: claude-skills config add <path>'));
    return;
  }

  console.log(chalk.bold(`Found ${skills.length} skills:\n`));

  for (const skill of skills) {
    if (options.verbose) {
      console.log(chalk.green(`  ${skill.id}`));
      console.log(chalk.gray(`    ${skill.metadata.description || 'No description'}`));
      if (skill.metadata.version) {
        console.log(chalk.gray(`    v${skill.metadata.version}`));
      }
      console.log();
    } else {
      console.log(`  ${skill.id}`);
    }
  }
}
