# claude-skills

CLI for managing Claude Code skills on-demand without consuming initial context.

Inspired by [mcp-cli](https://github.com/philschmid/mcp-cli).

## Problem

Claude Code skills (SKILL.md files) consume context window when loaded at startup. With many skills, you have to choose which ones to activate, limiting availability.

## Solution

`claude-skills` lets you access any skill on-demand via CLI, keeping them out of context until needed.

## Installation

```bash
# Clone the repo
git clone https://github.com/tu-usuario/claude-skills.git
cd claude-skills

# Install dependencies
npm install

# Build
npm run build

# Link globally (or copy to ~/.local/bin/)
npm link
# or
cp dist/index.js ~/.local/bin/claude-skills && chmod +x ~/.local/bin/claude-skills
```

## Usage

```bash
# List all available skills
claude-skills list
claude-skills list -v              # With descriptions

# Show skill content
claude-skills show <skill>         # By name
claude-skills show aws-cdk-builder # Example

# Search skills
claude-skills search <keyword>     # Search in name and description
claude-skills search aws           # Example

# Manage configuration
claude-skills config               # Show current config
claude-skills config add <path>    # Add skill path
claude-skills config remove <path> # Remove skill path

# Create new skill
claude-skills init --name "my-skill"
```

## Configuration

Config file: `~/.config/claude-skills/config.json`

```json
{
  "paths": [
    "/path/to/skills-common",
    "/path/to/skills-archived"
  ],
  "default_editor": "code"
}
```

## Skill Format

Skills are Markdown files with YAML frontmatter:

```markdown
---
name: My Skill
description: What this skill does
version: 1.0.0
---

# My Skill

## When to Use

- Situation 1
- Situation 2

## Instructions

...
```

## Integration with Claude Code

In your CLAUDE.md, add instructions like:

```markdown
## Skills bajo demanda

Usa `claude-skills` para acceder a skills sin consumir contexto inicial:

\`\`\`bash
# Ver skill disponible
claude-skills show <skill-name>

# Buscar por keyword
claude-skills search aws
\`\`\`
```

## License

MIT
