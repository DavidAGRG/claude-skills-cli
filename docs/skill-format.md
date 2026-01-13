# Skill Format Specification

This document describes the format for Claude Code skills that work with `claude-skills`.

---

## Directory Structure

Each skill lives in its own directory with a `SKILL.md` file:

```
skills/
├── my-skill/
│   ├── SKILL.md           # Required: Main skill file
│   ├── REFERENCE.md       # Optional: Additional reference material
│   └── resources/         # Optional: Supporting files
│       ├── template.txt
│       └── example.json
├── another-skill/
│   └── SKILL.md
└── ...
```

### Key points

- The directory name becomes the skill ID (used in `claude-skills show <id>`)
- `SKILL.md` is required and must be in the root of the skill directory
- Additional files are optional and can be referenced from SKILL.md

---

## SKILL.md Format

Skills use Markdown with YAML frontmatter.

### Minimal example

```markdown
---
name: My Skill
description: What this skill does
---

# My Skill

Instructions for Claude...
```

### Complete example

```markdown
---
name: API Error Handler
description: Patterns for consistent error handling in REST APIs with proper status codes and logging
version: 1.0.0
---

# API Error Handler

## When to Use This Skill

- Creating new API endpoints
- Refactoring error handling in existing endpoints
- Standardizing error responses across a project

## Instructions

### Step 1: Identify error types

Categorize errors into:
- Validation errors (400)
- Authentication errors (401)
- Authorization errors (403)
- Not found errors (404)
- Server errors (500)

### Step 2: Create error classes

\`\`\`typescript
class APIError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string
  ) {
    super(message);
  }
}
\`\`\`

## Examples

### Example: Validation error

**Input:** Invalid email format in request body
**Output:**
\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "field": "email"
  }
}
\`\`\`

## Resources

- See `resources/error-codes.json` for standard error codes
```

---

## Frontmatter Fields

### Required fields

| Field | Type | Description |
|-------|------|-------------|
| `name` | string | Human-readable name (max 64 chars) |
| `description` | string | Brief description for search/listing (max 200 chars) |

### Optional fields

| Field | Type | Description |
|-------|------|-------------|
| `version` | string | Semantic version (e.g., "1.0.0") |
| `dependencies` | string | Required software/packages |
| `tags` | string[] | Keywords for categorization |
| `author` | string | Skill creator |

### Example with all fields

```yaml
---
name: React Component Patterns
description: Best practices for React components with hooks, TypeScript, and testing patterns
version: 2.1.0
dependencies: react>=18.0.0, typescript>=5.0.0
tags: [react, typescript, frontend, testing]
author: Your Name
---
```

---

## Content Guidelines

### Recommended sections

1. **When to Use** - Clear triggers for when this skill applies
2. **Instructions** - Step-by-step guidance
3. **Examples** - Concrete input/output examples
4. **Resources** - Links to additional files or documentation

### Writing effective descriptions

The `description` field is crucial for search. Make it:

- **Specific**: "Error handling patterns for REST APIs" > "Error handling"
- **Keyword-rich**: Include terms users might search for
- **Action-oriented**: Describe what the skill helps accomplish

### Writing effective instructions

- Use imperative mood ("Create...", "Add...", "Check...")
- Include code examples where helpful
- Break complex tasks into numbered steps
- Provide validation criteria ("You should see...", "Verify that...")

---

## File References

Reference additional files in your skill directory:

```markdown
## Resources

- See `resources/template.ts` for the base template
- Error codes defined in `resources/error-codes.json`
```

Claude Code can read these files when needed using standard file operations.

---

## Best Practices

### Do

- Keep skills focused on one specific task or workflow
- Use clear, searchable descriptions
- Include concrete examples
- Version your skills when making breaking changes

### Don't

- Create overly broad "do everything" skills
- Include sensitive information (API keys, passwords)
- Assume specific project structure without checking
- Make skills dependent on external URLs that might change

---

## Migration from Other Formats

### From plain Markdown

Add frontmatter to the top:

```markdown
---
name: Your Skill Name
description: What it does
version: 1.0.0
---

# Your existing content...
```

### From JSON/YAML configs

Convert to SKILL.md format, moving configuration into frontmatter and instructions into Markdown body.
