---
name: bdev-env-drift-auditor
description: Detect mismatches between environment variables in code and .env.example.
version: "0.0.3"
trigger: bdev:env-drift
---

# Env Drift Auditor

Check for configuration drift between code references and .env.example templates.

## Usage

```bash
$bdev:env-drift [--path=<source-directory>]
```

## Arguments

- `--path` — Source directory to scan (default: `./src`)

## Execution

1. Scan source code for environment helper calls (`env()`, `process.env`, `getenv()`).
2. Parse `.env.example`, `.env.template`, or similar files.
3. Compare declared keys vs. used keys.
4. Report missing keys and unused keys that can be pruned.

## Examples

```bash
# Scan current directory
$bdev:env-drift

# Scan specific path
$bdev:env-drift --path=./src
```