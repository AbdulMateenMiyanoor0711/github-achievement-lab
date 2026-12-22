# FAQ

## What Node version do I need?
Node.js 18 or newer; the toolkit uses only built-in modules.

## Do I need to install dependencies?
No. There are no runtime dependencies, so `npm install` is unnecessary.

## What does `validate` check?
Common package metadata fields in a `package.json`-style file, with actionable error messages.

## Can I use the output in scripts?
Yes — `summarize --json` prints machine-readable output for automation.
