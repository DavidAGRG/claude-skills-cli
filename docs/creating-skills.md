# Creating Skills Guide

A step-by-step guide to creating effective skills for Claude Code.

---

## Quick Start

```bash
# Create a new skill from template
claude-skills init --name my-awesome-skill

# This creates:
# ./my-awesome-skill/
# └── SKILL.md
```

Then edit `SKILL.md` with your content.

---

## The Skill Design Process

### 1. Identify the need

Ask yourself:
- What task do I repeat frequently?
- What instructions do I find myself typing over and over?
- What workflow could benefit from standardization?

Good skill candidates:
- Setting up new projects with specific structure
- Code review checklists for your team's standards
- API integration patterns you use often
- Testing strategies for specific frameworks

### 2. Define the scope

A skill should be **focused**. Instead of:

> "Full-stack development best practices"

Create specific skills like:
- "React component structure"
- "Express API error handling"
- "PostgreSQL query optimization"

**Rule of thumb**: If your skill has more than 5 major sections, consider splitting it.

### 3. Write the description

The description is used for searching. Make it count:

```yaml
# Bad - too vague
description: Helps with testing

# Good - specific and searchable
description: Jest unit test patterns for React hooks with mocking strategies for API calls and timers
```

Include:
- The technology/framework
- The specific problem it solves
- Key techniques or patterns involved

### 4. Structure the content

Recommended structure:

```markdown
# Skill Name

## When to Use This Skill

Clear list of situations where this skill applies.

## Prerequisites (if any)

What needs to be in place before using this skill.

## Instructions

### Step 1: First thing

Details...

### Step 2: Second thing

Details...

## Examples

Concrete input/output examples.

## Common Issues

Troubleshooting tips (optional).
```

---

## Writing Effective Instructions

### Be specific

```markdown
# Bad
Create a component.

# Good
Create a React functional component with:
- TypeScript interface for props
- Default export
- JSDoc comment describing purpose
```

### Use code examples

```markdown
### Step 2: Add error boundary

Wrap your component with an error boundary:

\`\`\`tsx
import { ErrorBoundary } from 'react-error-boundary';

function App() {
  return (
    <ErrorBoundary fallback={<ErrorFallback />}>
      <MyComponent />
    </ErrorBoundary>
  );
}
\`\`\`
```

### Include validation steps

```markdown
### Step 3: Verify the setup

Run the tests to confirm everything works:

\`\`\`bash
npm test -- --coverage
\`\`\`

You should see:
- All tests passing
- Coverage above 80%
```

---

## Examples of Good Skills

### Example 1: Focused technical skill

```markdown
---
name: Git Commit Standards
description: Conventional commit format with scope, type, and breaking change indicators for semantic versioning
version: 1.0.0
---

# Git Commit Standards

## When to Use

- Every commit in this project
- When reviewing PRs for commit message quality

## Format

\`\`\`
<type>(<scope>): <subject>

[optional body]

[optional footer]
\`\`\`

## Types

| Type | Description |
|------|-------------|
| feat | New feature |
| fix | Bug fix |
| docs | Documentation only |
| style | Formatting, no code change |
| refactor | Code change that neither fixes nor adds |
| test | Adding tests |
| chore | Maintenance |

## Examples

### Feature commit
\`\`\`
feat(auth): add OAuth2 login with Google

- Implements Google OAuth2 flow
- Adds session management
- Updates user model with provider field

BREAKING CHANGE: User model now requires provider field
\`\`\`
```

### Example 2: Workflow skill

```markdown
---
name: Code Review Checklist
description: Systematic code review process covering security, performance, readability, and test coverage
version: 1.0.0
---

# Code Review Checklist

## When to Use

- Reviewing pull requests
- Self-review before submitting PR

## Checklist

### Security
- [ ] No hardcoded secrets or credentials
- [ ] Input validation on all user data
- [ ] SQL queries use parameterized statements
- [ ] Authentication/authorization checked

### Performance
- [ ] No N+1 query patterns
- [ ] Large lists are paginated
- [ ] Expensive operations are cached or async

### Readability
- [ ] Functions are under 50 lines
- [ ] Variable names are descriptive
- [ ] Complex logic has comments
- [ ] No dead code

### Testing
- [ ] New code has tests
- [ ] Edge cases are covered
- [ ] Tests are deterministic (no flaky tests)
```

---

## Organizing Your Skills

### By technology

```
skills/
├── react/
│   ├── component-patterns/
│   ├── testing-strategies/
│   └── state-management/
├── aws/
│   ├── lambda-setup/
│   └── dynamodb-patterns/
└── ...
```

### By workflow

```
skills/
├── code-review/
├── deployment/
├── debugging/
└── documentation/
```

### By project

```
skills/
├── project-alpha/
│   ├── api-patterns/
│   └── testing/
└── project-beta/
    └── ...
```

---

## Tips for Searchability

1. **Use keywords in the name**: "React Component Testing" not "Component Tests"

2. **Front-load the description**: Put the most important terms first

3. **Include synonyms in content**: If you call it "mocking", also mention "stubbing" somewhere

4. **Use consistent naming**: If all your React skills start with "react-", they'll group together in listings

---

## Versioning Your Skills

When to bump the version:

| Change | Version bump |
|--------|--------------|
| Fix typo, clarify wording | Patch (1.0.0 → 1.0.1) |
| Add new section, expand examples | Minor (1.0.0 → 1.1.0) |
| Restructure, change approach | Major (1.0.0 → 2.0.0) |

---

## Sharing Skills

Skills are just Markdown files. Share them by:

1. **Git repository**: Create a repo of your skills
2. **Gist**: Share individual skills as GitHub Gists
3. **Team directory**: Put skills in a shared folder

To use shared skills:

```bash
# Add the shared directory to your config
claude-skills config add /path/to/shared/skills
```

---

## Common Mistakes

### Too broad

❌ "Full-stack Development Guide" - Too much, impossible to maintain

✅ Split into focused skills: "API Design", "Database Schema", "Frontend Architecture"

### Too specific

❌ "Fix Bug #1234" - Single-use, not reusable

✅ Abstract the pattern: "Debugging Memory Leaks in Node.js"

### Missing context

❌ Just code snippets with no explanation

✅ Include when to use, why it works, and how to verify

### Outdated information

❌ References to deprecated APIs or old versions

✅ Include version requirements, keep skills updated
