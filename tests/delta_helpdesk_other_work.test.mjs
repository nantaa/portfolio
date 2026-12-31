import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const workGridPath = path.join(rootDir, 'frontend', 'src', 'components', 'WorkGrid.tsx');
const globalsCssPath = path.join(rootDir, 'frontend', 'src', 'app', 'globals.css');
const indexHtmlPath = path.join(rootDir, 'index.html');
const liveUrl = 'https://it-ticketing-delta.vercel.app/';

test('globals.css defines scoped .ow-* padding rules immune to unlayered reset', () => {
  const css = fs.readFileSync(globalsCssPath, 'utf-8');
  assert.ok(css.includes('.ow-panel'), 'globals.css must define .ow-panel');
  assert.ok(css.includes('.ow-card'), 'globals.css must define .ow-card');
  assert.ok(css.includes('.ow-card-foot'), 'globals.css must define .ow-card-foot');
  assert.ok(css.includes('.ow-btn'), 'globals.css must define .ow-btn');
  assert.ok(css.includes('.ow-visit'), 'globals.css must define .ow-visit');
});

test('WorkGrid.tsx renders #other-work with scoped .ow-* classes and 3 live deployments', () => {
  const workGrid = fs.readFileSync(workGridPath, 'utf-8');
  const otherWorkStart = workGrid.indexOf('id="other-work"');
  assert.ok(otherWorkStart !== -1, 'WorkGrid.tsx must contain #other-work section');
  const otherWorkSection = workGrid.slice(otherWorkStart, workGrid.indexOf('</section>', otherWorkStart));

  assert.ok(otherWorkSection.includes('3 Live Deployments'), 'Must state 3 Live Deployments');
  assert.ok(otherWorkSection.includes('ow-panel'), 'Must use .ow-panel');
  assert.ok(otherWorkSection.includes('ow-card'), 'Must use .ow-card');
  assert.ok(otherWorkSection.includes(`href="${liveUrl}"`), 'Must link to https://it-ticketing-delta.vercel.app/');
  assert.ok(otherWorkSection.includes('it-ticketing-delta.vercel.app'), 'Must display host label');
  assert.ok(otherWorkSection.includes('Neon PostgreSQL'), 'Must reflect Neon PostgreSQL stack');
  assert.ok(otherWorkSection.includes('Login Required'), 'Must indicate login-gated access');
  assert.ok(!otherWorkSection.includes('MariaDB') && !otherWorkSection.includes('Soketi'), 'Must not use stale Laravel/MariaDB/Soketi copy');
  assert.ok(!workGrid.includes('id: 8,'), 'Main CORE_PROJECTS grid must remain unchanged (no id: 8)');
});

test('index.html mirrors Delta Ticketing card in #other-work and keeps 07 projects in main grid', () => {
  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const otherWorkStart = indexHtml.indexOf('id="other-work"');
  assert.ok(otherWorkStart !== -1, 'index.html must contain #other-work section');
  const otherWorkSection = indexHtml.slice(otherWorkStart, indexHtml.indexOf('</section>', otherWorkStart));

  assert.ok(indexHtml.includes('07 projects'), 'index.html main grid must remain 07 projects');
  assert.ok(otherWorkSection.includes('3 Live Deployments'), 'Must state 3 Live Deployments');
  assert.ok(otherWorkSection.includes(`href="${liveUrl}"`), 'Must link to https://it-ticketing-delta.vercel.app/');
  assert.ok(otherWorkSection.includes('Neon PostgreSQL'), 'Must reflect Neon PostgreSQL stack');
  assert.ok(otherWorkSection.includes('Login Required'), 'Must indicate login-gated access');
});
