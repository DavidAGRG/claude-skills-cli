import chalk from 'chalk';
import { existsSync } from 'fs';
import { resolve } from 'path';
import {
  loadConfig,
  addPath,
  removePath,
  getConfigFilePath
} from '../lib/config-manager.js';

export function configCommand(): void {
  const config = loadConfig();
  const configPath = getConfigFilePath();

  console.log(chalk.bold('claude-skills configuration\n'));
  console.log(chalk.gray(`Config file: ${configPath}`));
  console.log();

  if (config.paths.length === 0) {
    console.log(chalk.yellow('No skill paths configured.'));
    console.log(chalk.gray('Add a path with: claude-skills config add <path>'));
  } else {
    console.log(chalk.bold('Skill paths:'));
    for (const path of config.paths) {
      const exists = existsSync(path);
      const status = exists ? chalk.green('✓') : chalk.red('✗');
      console.log(`  ${status} ${path}`);
    }
  }
}

export function configAddCommand(path: string): void {
  const absolutePath = resolve(path);

  if (!existsSync(absolutePath)) {
    console.log(chalk.yellow(`Warning: Path does not exist: ${absolutePath}`));
    console.log(chalk.gray('Adding anyway. Make sure the path is correct.'));
  }

  const config = addPath(absolutePath);
  console.log(chalk.green(`Added: ${absolutePath}`));
  console.log(chalk.gray(`Total paths: ${config.paths.length}`));
}

export function configRemoveCommand(path: string): void {
  const absolutePath = resolve(path);
  const config = removePath(absolutePath);
  console.log(chalk.green(`Removed: ${absolutePath}`));
  console.log(chalk.gray(`Total paths: ${config.paths.length}`));
}
