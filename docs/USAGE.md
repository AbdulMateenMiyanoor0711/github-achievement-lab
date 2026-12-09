# CLI usage guide

This guide walks through the two commands provided by GitHub Achievement Lab.

## 1. Validate a package manifest

Run the validator against a Node.js package manifest:

```bash
node src/cli.js validate package.json
```

A successful check prints the package name and version:

```text
Valid package: github-achievement-lab@1.0.0
```

The validator checks that `name`, `version`, and `description` are present and non-empty. It also checks that the package name uses a conservative lowercase character set.

If the file is not valid JSON, the command prints a parsing error. If required metadata is missing, it lists the fields that need attention. The process exits with a non-zero status when validation fails, so it can be used in scripts and CI workflows.

## 2. Summarize a directory

Run:

```bash
node src/cli.js summarize .
```

For automation, append `--json` to print the summary as structured JSON:

```bash
node src/cli.js summarize . --json
```

The JSON includes the resolved directory, top-level file and directory counts, and sorted file and directory name arrays.

The summary prints the resolved directory path, the number of files and subdirectories at the top level, and a sorted list of files. It is intentionally a shallow overview rather than a recursive inventory.

## 3. Run the test suite

Use Node.js 18 or newer, then run:

```bash
npm test
```

The tests use Node.js's built-in test runner. No third-party packages are required.

## 4. Exit codes

| Exit code | Meaning |
| --- | --- |
| `0` | Command completed successfully. |
| `1` | Validation failed or a filesystem operation could not be completed. |
| `2` | Command usage is invalid or the command is unknown. |

## 5. Report a problem

If you find an incorrect result or unclear behavior, open an issue with:
- the command you ran;
- your Node.js version;
- a minimal example input (remove secrets and personal data);
- the output you expected and the output you received.
