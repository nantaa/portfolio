import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '..');

const workGridPath = path.join(rootDir, 'frontend', 'src', 'components', 'WorkGrid.tsx');
const indexHtmlPath = path.join(rootDir, 'index.html');
const liveUrl = 'https://it-ticketing-delta.vercel.app/';

test('WorkGrid.tsx renders Delta Ticketing in #other-work as 3rd live deployment with 3-column grid', () => {
  const workGrid = fs.readFileSync(workGridPath, 'utf-8');
  const otherWorkStart = workGrid.indexOf('id="other-work"');
  assert.ok(otherWorkStart !== -1, 'WorkGrid.tsx must contain #other-work section');
  const otherWorkSection = workGrid.slice(otherWorkStart, workGrid.indexOf('</section>', otherWorkStart));

  assert.ok(otherWorkSection.includes('3 Live Deployments'), 'WorkGrid.tsx #other-work must state 3 Live Deployments');
  assert.ok(otherWorkSection.includes('md:grid-cols-3'), 'WorkGrid.tsx #other-work must use md:grid-cols-3 for 3 balanced cards');
  assert.ok(otherWorkSection.includes(`href="${liveUrl}"`), 'WorkGrid.tsx #other-work must link to https://it-ticketing-delta.vercel.app/');
  assert.ok(otherWorkSection.includes('it-ticketing-delta.vercel.app'), 'WorkGrid.tsx #other-work must display host label');
  assert.ok(otherWorkSection.includes('Neon PostgreSQL'), 'WorkGrid.tsx #other-work must reflect Neon PostgreSQL stack');
  assert.ok(otherWorkSection.includes('Login Required'), 'WorkGrid.tsx #other-work must indicate login-gated access');
  assert.ok(!otherWorkSection.includes('MariaDB') && !otherWorkSection.includes('Soketi'), 'WorkGrid.tsx #other-work must not use stale Laravel/MariaDB/Soketi copy');
  assert.ok(!workGrid.includes('id: 8,'), 'Main CORE_PROJECTS grid must remain unchanged (no id: 8)');
});

test('index.html mirrors Delta Ticketing card in #other-work and keeps 07 projects in main grid', () => {
  const indexHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
  const otherWorkStart = indexHtml.indexOf('id="other-work"');
  assert.ok(otherWorkStart !== -1, 'index.html must contain #other-work section');
  const otherWorkSection = indexHtml.slice(otherWorkStart, indexHtml.indexOf('</section>', otherWorkStart));

  assert.ok(indexHtml.includes('07 projects'), 'index.html main grid must remain 07 projects');
  assert.ok(otherWorkSection.includes('3 Live Deployments'), 'index.html #other-work must state 3 Live Deployments');
  assert.ok(otherWorkSection.includes(`href="${liveUrl}"`), 'index.html #other-work must link to https://it-ticketing-delta.vercel.app/');
  assert.ok(otherWorkSection.includes('it-ticketing-delta.vercel.app'), 'index.html #other-work must display host label');
  assert.ok(otherWorkSection.includes('Neon PostgreSQL'), 'index.html #other-work must reflect Neon PostgreSQL stack');
  assert.ok(otherWorkSection.includes('Login Required'), 'index.html #other-work must indicate login-gated access');
  assert.ok(!otherWorkSection.includes('MariaDB') && !otherWorkSection.includes('Soketi'), 'index.html #other-work must not use stale Laravel/MariaDB/Soketi copy');
});

