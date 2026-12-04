# bdev-env-drift-auditor

An AI agent skill that detects mismatches between environment variables referenced in code and `.env.example` templates.

## Features
- Strictly avoids reading live `.env` files.
- Extracts all environment lookups in source code.
- Highlights undocumented or obsolete variables.

## Repository Structure
- `SKILL.md`: Core skill instructions.
- `README.md`: English documentation.
- `README.es.md`: Bilingual documentation.

## Installation
```bash
mkdir -p .opencode/skills/bdev-env-drift-auditor
cp SKILL.md .opencode/skills/bdev-env-drift-auditor/SKILL.md
```

## Usage

Run before deployments or pull requests to ensure `.env.example` stays synchronized with the codebase.

## License

MIT License