![splash](splash.webp)

<p align="center">

🌐 **English** | [Español](README.es.md)

![Version](https://img.shields.io/badge/Version-0.0.3-informational)
![Rules](https://img.shields.io/badge/OpenCode-Rules-green)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-06B6D4.svg)](./LICENSE)

</p>

Coding rule that ensures environment variables used in code are declared in `.env.example` templates.

## Features

- Detects mismatches between code references and `.env.example`.
- Identifies missing keys and unused keys that can be pruned.
- Handles dynamic keys, conditional defaults, and multiple env file formats.
- Never reads live `.env` files (only example/template files).

## Repository Structure

- `RULE.md`: Core rule instructions.
- `evals/evals.json`: Evaluation benchmarks.
- `COMMAND.md`: Command definition.
- `README.md`: English documentation.
- `README.es.md`: Spanish documentation.
- `CONTRIBUTING.md`: Contribution guidelines.
- `LICENSE`: Apache License 2.0.
- `NOTICE`: Copyright and attribution notice.
- `splash.webp`: Project banner.

## Installation

```bash
mkdir -p .opencode/rules/bdev-env-drift-auditor
cp RULE.md .opencode/rules/bdev-env-drift-auditor/RULE.md
```

## Usage

Run before deployments or pull requests to ensure `.env.example` stays synchronized.

```bash
$bdev:env-drift --path=./src
```

## Evaluation

Run eval scenarios to verify rule behavior:

```bash
# Verify each scenario in evals/evals.json passes
```

## Guardrails & Verification

- **Never read `.env` files**: Only read `.env.example`, `.env.template`
- **No auto-modification**: Only report drift, never add keys
- **Verification**: Run before any commit, fail build if drift detected

## Edge Cases

- Dynamic keys (template literals in env lookups)
- Conditional defaults that mask missing keys
- Multiple env file formats (`.env.example`, `env.example`, `.env.schema.json`)
- Nested access patterns (`process.env.DB.HOST`)

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

## License

Licensed under the [Apache License 2.0](./LICENSE). See [NOTICE](./NOTICE) for attribution details.

## Author

**Brayan Rincón** (`bracodev` / `BDEV`) — [braco.dev](https://braco.dev) · `dev@braco.dev`