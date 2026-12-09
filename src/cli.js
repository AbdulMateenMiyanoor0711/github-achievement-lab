#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');

function validatePackage(filePath) {
  let pkg;
  try {
    pkg = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    return { valid: false, errors: [`Could not read valid JSON: ${error.message}`] };
  }

  const errors = [];
  for (const field of ['name', 'version', 'description']) {
    if (typeof pkg[field] !== 'string' || pkg[field].trim() === '') {
      errors.push(`Missing or empty required field: ${field}`);
    }
  }
  if (pkg.name && !/^[a-z0-9][a-z0-9._-]*$/.test(pkg.name)) {
    errors.push('Package name should use lowercase letters, numbers, dots, underscores, or hyphens.');
  }
  return { valid: errors.length === 0, errors, name: pkg.name, version: pkg.version };
}

function summarizeDirectory(directory) {
  const absolute = path.resolve(directory);
  const entries = fs.readdirSync(absolute, { withFileTypes: true });
  const files = entries.filter((entry) => entry.isFile()).map((entry) => entry.name).sort();
  const directories = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name).sort();
  return { directory: absolute, fileCount: files.length, directoryCount: directories.length, files, directories };
}

function printHelp() {
  process.stdout.write([
    'GitHub Achievement Lab CLI',
    '',
    'Usage:',
    '  node src/cli.js validate <package-json>',
    '  node src/cli.js summarize <directory> [--json]',
    '  node src/cli.js --help',
    ''
  ].join('\n'));
}

function main(args) {
  const [command, target, outputFormat] = args;
  if (!command || command === '--help' || command === '-h') {
    printHelp();
    return 0;
  }
  if (command === 'validate') {
    if (!target) {
      process.stderr.write('Error: provide a path to package.json.\n');
      return 2;
    }
    const result = validatePackage(target);
    if (!result.valid) {
      process.stderr.write(result.errors.map((error) => `- ${error}`).join('\n') + '\n');
      return 1;
    }
    process.stdout.write(`Valid package: ${result.name}@${result.version}\n`);
    return 0;
  }
  if (command === 'summarize') {
    if (!target) {
      process.stderr.write('Error: provide a directory.\n');
      return 2;
    }
    try {
      const result = summarizeDirectory(target);
      if (outputFormat === '--json') {
        process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
        return 0;
      }
      if (outputFormat) {
        process.stderr.write(`Unknown output option: ${outputFormat}\n`);
        return 2;
      }
      process.stdout.write(`${result.directory}\n`);
      process.stdout.write(`Files: ${result.fileCount} | Directories: ${result.directoryCount}\n`);
      result.files.forEach((file) => process.stdout.write(`  - ${file}\n`));
      return 0;
    } catch (error) {
      process.stderr.write(`Error: ${error.message}\n`);
      return 1;
    }
  }
  process.stderr.write(`Unknown command: ${command}\n`);
  printHelp();
  return 2;
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { main, summarizeDirectory, validatePackage };
