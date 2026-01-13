# Contributing to claude-skills

Thank you for your interest in contributing to claude-skills!

## Ways to Contribute

### Report bugs

Open an issue describing:
- What you expected to happen
- What actually happened
- Steps to reproduce
- Your environment (OS, Node.js version)

### Suggest features

Open an issue with:
- The problem you're trying to solve
- Your proposed solution
- Alternative approaches you considered

### Submit code

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/my-feature`)
3. Make your changes
4. Run tests (`npm test`)
5. Commit with a descriptive message
6. Push to your fork
7. Open a Pull Request

## Development Setup

```bash
# Clone your fork
git clone https://github.com/YOUR-USERNAME/claude-skills.git
cd claude-skills

# Install dependencies
npm install

# Build
npm run build

# Run in development
npm run dev -- list
```

## Code Style

- TypeScript strict mode
- ES modules
- Descriptive variable names
- Comments for non-obvious logic

## Commit Messages

Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add new search filter
fix: handle empty skill directories
docs: improve installation instructions
```

## Questions?

Open an issue or start a discussion. We're happy to help!
