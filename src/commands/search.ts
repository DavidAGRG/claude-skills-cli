import chalk from 'chalk';
import { searchSkills } from '../lib/skill-finder.js';

export function searchCommand(query: string): void {
  const results = searchSkills(query);

  if (results.length === 0) {
    console.log(chalk.yellow(`No skills found matching: ${query}`));
    return;
  }

  console.log(chalk.bold(`Found ${results.length} skill(s) matching "${query}":\n`));

  for (const result of results) {
    const matchLabel = result.matchType === 'name'
      ? chalk.green('[name]')
      : result.matchType === 'description'
        ? chalk.blue('[desc]')
        : chalk.gray('[content]');

    console.log(`  ${matchLabel} ${chalk.bold(result.skill.id)}`);
    console.log(chalk.gray(`         ${result.skill.metadata.description || 'No description'}`));
    console.log();
  }
}
