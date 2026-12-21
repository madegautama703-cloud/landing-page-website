import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

test('every local navigation link has a page', () => {
  const navbar = readFileSync('components/Navbar.tsx', 'utf8');
  const links = [...navbar.matchAll(/href:\s*["'](\/[^"']*)["']/g)];
  assert.ok(links.length > 0);
  for (const [, path] of links) assert.ok(existsSync('app' + path + '/page.tsx'), path);
});

test('local homepage images are present', () => {
  const home = readFileSync('app/page.tsx', 'utf8');
  const images = [...home.matchAll(/src=["']\/([^"'?]+)/g)];
  assert.ok(images.length > 0);
  for (const [, file] of images) assert.ok(existsSync('public/' + file), file);
});
