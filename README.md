# claude-skills-cli

A lightweight CLI for accessing Claude Code skills on-demand, without consuming context window at startup.

Inspired by [mcp-cli](https://github.com/philschmid/mcp-cli).

---

## The Problem

Claude Code skills are powerful—they let you create reusable instructions, workflows, and templates. But there's a catch:

**Every skill you enable consumes context window at startup.**

With 10+ skills, you're burning thousands of tokens before you even start working. This forces you to:
- Manually enable/disable skills per session
- Keep useful skills archived "just in case"
- Choose between having skills available vs. having context space

## The Solution

`claude-skills` gives you **on-demand access** to all your skills via CLI:

```bash
# Need a skill? Just show it
claude-skills show aws-cdk-builder

# Search across all your skills
claude-skills search "error handling"

# List everything available
claude-skills list -v
```

**Zero context consumed until you actually need a skill.**

---

## How It Works

```
┌─────────────────────────────────────────────────────────────┐
│                      Your Skills                            │
│  ~/.claude/skills/    /work/project/.claude/skills/   ...   │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                    claude-skills CLI                        │
│         list  │  show  │  search  │  config  │  init        │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Claude Code                            │
│            (only loads skill content when needed)           │
└─────────────────────────────────────────────────────────────┘
```

The CLI reads skills from paths you configure. It doesn't include any skills itself—just like `mcp-cli` doesn't include any MCP servers.

---

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Install

```bash
# Clone the repository
git clone https://github.com/DavidAGRG/claude-skills-cli.git
cd claude-skills-cli

# Install dependencies
npm install

# Build
npm run build

# Link globally
npm link
```

### Verify installation

```bash
claude-skills --version
# 1.0.0
```

---

## Quick Start

### 1. Add your skills directory

```bash
claude-skills config add ~/.claude/skills
```

### 2. List available skills

```bash
claude-skills list
```

### 3. View a skill

```bash
claude-skills show my-skill-name
```

---

## Commands

### `list`

List all available skills from configured paths.

```bash
claude-skills list           # Names only
claude-skills list -v        # With descriptions and versions
```

### `show`

Display the full content of a skill.

```bash
claude-skills show <skill-name>      # Pretty output
claude-skills show <skill-name> -r   # Raw output (for piping)
```

### `search`

Search skills by keyword (matches name, description, and content).

```bash
claude-skills search aws
claude-skills search "error handling"
```

Output shows match location:
- `[name]` - matched in skill name
- `[desc]` - matched in description
- `[content]` - matched in skill content

### `config`

Manage configuration.

```bash
claude-skills config                  # Show current config
claude-skills config add <path>       # Add a skills directory
claude-skills config remove <path>    # Remove a skills directory
```

### `init`

Create a new skill from template.

```bash
claude-skills init --name my-new-skill
claude-skills init --name my-skill --path /custom/location
```

---

## Configuration

Config file location: `~/.config/claude-skills/config.json`

```json
{
  "paths": [
    "/Users/you/.claude/skills",
    "/Users/you/work/project/.claude/skills"
  ]
}
```

### Config resolution order

1. `$CLAUDE_SKILLS_CONFIG` environment variable
2. `./claude-skills.json` in current directory
3. `~/.config/claude-skills/config.json`

---

## Skill Format

Skills are Markdown files with YAML frontmatter. Place them in a directory structure like:

```
skills/
├── my-skill/
│   └── SKILL.md
├── another-skill/
│   └── SKILL.md
└── ...
```

### SKILL.md format

```markdown
---
name: My Skill Name
description: Brief description of what this skill does (used for search)
version: 1.0.0
---

# My Skill Name

## When to Use

- Situation 1
- Situation 2

## Instructions

Step-by-step instructions for Claude to follow...

## Examples

### Example 1

**Input:** example input
**Output:** expected output
```

See [docs/skill-format.md](docs/skill-format.md) for the complete specification.

---

## Integration with Claude Code

Add this to your `CLAUDE.md`:

```markdown
## Skills (on-demand)

Access skills without consuming context:

\`\`\`bash
# Show a specific skill
claude-skills show <skill-name>

# Search for skills
claude-skills search <keyword>

# List all available
claude-skills list
\`\`\`

When you need specialized instructions, use these commands to load them on-demand.
```

---

## Comparison with mcp-cli

| Aspect | mcp-cli | claude-skills |
|--------|---------|---------------|
| **Purpose** | Access MCP servers on-demand | Access skills on-demand |
| **Config location** | `~/.config/mcp/mcp_servers.json` | `~/.config/claude-skills/config.json` |
| **What it reads** | MCP server definitions | SKILL.md files |
| **Included content** | No servers included | No skills included |
| **Inspiration** | Original | Inspired by mcp-cli |

Both tools solve the same problem: **keeping powerful capabilities available without paying the context cost upfront.**

---

## Creating Skills

See the [Creating Skills Guide](docs/creating-skills.md) for:

- Best practices for skill design
- Frontmatter specification
- Examples of effective skills
- Tips for searchability

---

## License

MIT

---

## Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) first.

---

## Acknowledgments

- [mcp-cli](https://github.com/philschmid/mcp-cli) by Phil Schmid - the inspiration for this project
- [Claude Code](https://claude.ai/code) by Anthropic - the platform this tool enhances
