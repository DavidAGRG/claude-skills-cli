import chalk from 'chalk';
import { writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';

const SKILL_TEMPLATE = `---
name: {{NAME}}
description: {{DESCRIPTION}}
version: 1.0.0
---

# {{NAME}}

## Descripcion General

[Explica el proposito y contexto del Skill]

## Cuando Usar Este Skill

- [Situacion 1]
- [Situacion 2]
- [Situacion 3]

## Instrucciones

### Paso 1

[Detalles del primer paso]

### Paso 2

[Detalles del segundo paso]

## Ejemplos

### Ejemplo 1

**Input:** [ejemplo de entrada]
**Output:** [ejemplo de salida esperada]

## Recursos

[Referencias a archivos adicionales si aplica]
`;

export function initCommand(options: { name?: string; path?: string }): void {
  const skillName = options.name || 'new-skill';
  const basePath = options.path || process.cwd();
  const skillDir = join(basePath, skillName);
  const skillFile = join(skillDir, 'SKILL.md');

  if (existsSync(skillDir)) {
    console.log(chalk.red(`Directory already exists: ${skillDir}`));
    process.exit(1);
  }

  // Create directory
  mkdirSync(skillDir, { recursive: true });

  // Create SKILL.md from template
  const content = SKILL_TEMPLATE
    .replace(/{{NAME}}/g, skillName)
    .replace(/{{DESCRIPTION}}/g, `Description for ${skillName}`);

  writeFileSync(skillFile, content);

  console.log(chalk.green(`Created skill: ${skillName}`));
  console.log();
  console.log(chalk.gray('Files created:'));
  console.log(`  ${skillDir}/`);
  console.log(`  ${skillFile}`);
  console.log();
  console.log(chalk.gray('Next steps:'));
  console.log(`  1. Edit ${skillFile}`);
  console.log(`  2. Add the parent directory to claude-skills config`);
}
