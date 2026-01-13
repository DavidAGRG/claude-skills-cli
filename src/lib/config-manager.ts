import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { homedir } from 'os';
import { join, dirname } from 'path';
import type { Config } from './types.js';

const DEFAULT_CONFIG_DIR = join(homedir(), '.config', 'claude-skills');
const DEFAULT_CONFIG_PATH = join(DEFAULT_CONFIG_DIR, 'config.json');

function getConfigPath(): string {
  // Priority order:
  // 1. CLAUDE_SKILLS_CONFIG env var
  // 2. ./claude-skills.json (current directory)
  // 3. ~/.config/claude-skills/config.json

  if (process.env.CLAUDE_SKILLS_CONFIG) {
    return process.env.CLAUDE_SKILLS_CONFIG;
  }

  const localConfig = join(process.cwd(), 'claude-skills.json');
  if (existsSync(localConfig)) {
    return localConfig;
  }

  return DEFAULT_CONFIG_PATH;
}

function getDefaultConfig(): Config {
  return {
    paths: [],
    default_editor: 'code'
  };
}

export function loadConfig(): Config {
  const configPath = getConfigPath();

  if (!existsSync(configPath)) {
    return getDefaultConfig();
  }

  try {
    const content = readFileSync(configPath, 'utf-8');
    return JSON.parse(content) as Config;
  } catch {
    return getDefaultConfig();
  }
}

export function saveConfig(config: Config): void {
  const configPath = getConfigPath();
  const configDir = dirname(configPath);

  if (!existsSync(configDir)) {
    mkdirSync(configDir, { recursive: true });
  }

  writeFileSync(configPath, JSON.stringify(config, null, 2));
}

export function addPath(path: string): Config {
  const config = loadConfig();

  if (!config.paths.includes(path)) {
    config.paths.push(path);
    saveConfig(config);
  }

  return config;
}

export function removePath(path: string): Config {
  const config = loadConfig();

  config.paths = config.paths.filter(p => p !== path);
  saveConfig(config);

  return config;
}

export function getConfigFilePath(): string {
  return getConfigPath();
}
