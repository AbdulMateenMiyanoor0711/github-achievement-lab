'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { summarizeDirectory, validatePackage } = require('../src/cli');

test('validates a package manifest with required metadata', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'achievement-lab-'));
  const manifest = path.join(directory, 'package.json');
  fs.writeFileSync(manifest, JSON.stringify({ name: 'sample-tool', version: '1.2.3', description: 'A sample.' }));
  assert.equal(validatePackage(manifest).valid, true);
  fs.rmSync(directory, { recursive: true, force: true });
});

test('reports missing package metadata', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'achievement-lab-'));
  const manifest = path.join(directory, 'package.json');
  fs.writeFileSync(manifest, JSON.stringify({ name: 'sample-tool' }));
  const result = validatePackage(manifest);
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes('version')));
  fs.rmSync(directory, { recursive: true, force: true });
});

test('summarizes files and subdirectories', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'achievement-lab-'));
  fs.writeFileSync(path.join(directory, 'README.md'), 'hello');
  fs.mkdirSync(path.join(directory, 'src'));
  const result = summarizeDirectory(directory);
  assert.equal(result.fileCount, 1);
  assert.equal(result.directoryCount, 1);
  assert.deepEqual(result.files, ['README.md']);
  fs.rmSync(directory, { recursive: true, force: true });
});
