# Examples

Run these from the repository root:

```bash
# Validate this project's own package metadata
node src/cli.js validate package.json

# Summarize the current directory
node src/cli.js summarize .

# Machine-readable summary for scripts
node src/cli.js summarize . --json
```

Tip: pipe the JSON output into `jq` to extract fields, e.g. `node src/cli.js summarize . --json | jq .name`.
