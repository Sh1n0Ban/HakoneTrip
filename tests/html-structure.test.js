import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const SITE_DIR = path.resolve('site');

test('index.html exists and contains required interactive sections without private terms', () => {
  const htmlPath = path.join(SITE_DIR, 'index.html');
  assert.ok(fs.existsSync(htmlPath), 'site/index.html must exist');
  const html = fs.readFileSync(htmlPath, 'utf8');

  assert.match(html, /天成園/);
  assert.match(html, /大涌谷/);
  assert.match(html, /新宿/);
  assert.match(html, /2027/);
  assert.equal(/中山|三鷹/i.test(html), false, 'Private stations must not be in HTML');

  assert.match(html, /id="day-tabs"/);
  assert.match(html, /id="timeline-list"/);
  assert.match(html, /id="romancecar-select"/);
  assert.match(html, /id="budget-form"/);
  assert.match(html, /id="checklist-list"/);
  assert.match(html, /id="official-links"/);
});

test('referenced CSS and JS assets exist in site/', () => {
  assert.ok(fs.existsSync(path.join(SITE_DIR, 'styles.css')));
  assert.ok(fs.existsSync(path.join(SITE_DIR, 'js', 'app.js')));
  assert.ok(fs.existsSync(path.join(SITE_DIR, 'js', 'trip-logic.js')));
  assert.ok(fs.existsSync(path.join(SITE_DIR, 'data', 'trip-data.js')));
});
