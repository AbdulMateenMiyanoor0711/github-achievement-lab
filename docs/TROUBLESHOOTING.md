# Troubleshooting

- **`node: command not found`** — install Node.js 18+ from nodejs.org and reopen your terminal.
- **`validate` reports missing fields** — add the named fields (for example `name`, `version`, `license`) to your package file and re-run.
- **Tests fail on old Node** — the built-in test runner needs Node 18+; check with `node --version`.
- **Empty summary** — make sure the directory path exists and contains files; try `node src/cli.js summarize .` from the repo root.
