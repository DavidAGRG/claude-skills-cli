#!/usr/bin/env node

import { Command } from 'commander';
import { listCommand } from './commands/list.js';
import { showCommand } from './commands/show.js';
import { searchCommand } from './commands/search.js';
import { configCommand, configAddCommand, configRemoveCommand } from './commands/config.js';
import { initCommand } from './commands/init.js';

const program = new Command();

program
  .name('claude-skills')
  .description('CLI for managing Claude Code skills on-demand')
  .version('1.0.0');

// List command
program
  .command('list')
  .description('List all available skills')
  .option('-v, --verbose', 'Show descriptions and versions')
  .action((options) => {
    listCommand(options);
  });

// Show command
program
  .command('show <skill>')
  .description('Show the content of a skill')
  .option('-r, --raw', 'Output raw content (for piping)')
  .action((skill, options) => {
    showCommand(skill, options);
  });

// Search command
program
  .command('search <query>')
  .description('Search skills by keyword')
  .action((query) => {
    searchCommand(query);
  });

// Config command
const configCmd = program
  .command('config')
  .description('Manage configuration');

configCmd
  .action(() => {
    configCommand();
  });

configCmd
  .command('add <path>')
  .description('Add a skill path')
  .action((path) => {
    configAddCommand(path);
  });

configCmd
  .command('remove <path>')
  .description('Remove a skill path')
  .action((path) => {
    configRemoveCommand(path);
  });

// Init command
program
  .command('init')
  .description('Create a new skill from template')
  .option('-n, --name <name>', 'Skill name')
  .option('-p, --path <path>', 'Base path for the new skill')
  .action((options) => {
    initCommand(options);
  });

program.parse();
