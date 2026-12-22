# Architecture

```
src/cli.js        entry point: argument parsing + command dispatch
test/             node --test suite
docs/             usage, FAQ, troubleshooting, architecture
.github/          CI workflow and templates
```

Design choices:

- **Zero dependencies** — only Node.js built-ins, so installs are instant and audits are trivial.
- **Small commands** — `validate` and `summarize` each do one thing and exit with clear codes.
- **Machine-readable output** — `--json` mode for scripts and CI.
