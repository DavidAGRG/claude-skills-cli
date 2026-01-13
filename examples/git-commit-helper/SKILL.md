---
name: Git Commit Helper
description: Conventional commit message format with types, scopes, and examples for consistent git history
version: 1.0.0
---

# Git Commit Helper

## When to Use This Skill

- Writing commit messages
- Reviewing PR commit history
- Setting up commit conventions for a new project

## Commit Format

```
<type>(<scope>): <subject>

[optional body]

[optional footer]
```

## Types

| Type | When to use |
|------|-------------|
| `feat` | New feature for the user |
| `fix` | Bug fix for the user |
| `docs` | Documentation changes only |
| `style` | Formatting, missing semicolons, etc. |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf` | Performance improvement |
| `test` | Adding or fixing tests |
| `chore` | Maintenance tasks, dependency updates |

## Rules

1. **Subject line**: Max 50 characters, imperative mood ("Add" not "Added")
2. **Body**: Wrap at 72 characters, explain *what* and *why* (not *how*)
3. **Footer**: Reference issues, note breaking changes

## Examples

### Simple feature

```
feat(auth): add password reset functionality
```

### Bug fix with context

```
fix(api): handle null response from payment provider

The payment API occasionally returns null instead of an error
object when the service is degraded. This caused unhandled
exceptions in the checkout flow.

Fixes #234
```

### Breaking change

```
feat(api): change user endpoint response format

BREAKING CHANGE: The /api/users endpoint now returns an object
with a `data` wrapper instead of a raw array.

Before: [{ id: 1, name: "John" }]
After:  { data: [{ id: 1, name: "John" }], meta: { total: 1 } }
```

## Quick Reference

```bash
# Feature
git commit -m "feat(scope): add new feature"

# Fix
git commit -m "fix(scope): resolve specific issue"

# Docs
git commit -m "docs: update API documentation"

# Breaking change
git commit -m "feat!: change API response format"
```
