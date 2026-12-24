'use strict';

const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {test} = require('node:test');
const {runInNewContext} = require('node:vm');
const read = path => readFileSync(join(__dirname, '..', path), 'utf8');
const sandbox = {window: {}};
for (const asset of ['world.js', 'evidence.js']) {
  runInNewContext(read(`assets/${asset}`), sandbox, {filename: asset, timeout: 1500});
}
const {atlas, world, families, atlasUpdates} = sandbox.window;
const names = s => s.normalize('NFKD').replace(/\p{Diacritic}/gu, '').trim().toLowerCase();
const text = (s, label) => assert.ok(typeof s === 'string' && s.trim() === s && s.length > 0, `${label}: expected non-empty text`);
const site = (s, label, requireJW = false) => {
  text(s, label);
  let u;
  assert.doesNotThrow(() => { u = new URL(s); }, `${label}: expected a valid URL`);
  assert.equal(u.protocol, 'https:', `${label}: require HTTPS`);
  assert.ok(!u.username && !u.password, `${label}: credentials do not belong in links`);
  if (requireJW) assert.match(u.hostname, /(?:^|\.)jw\.org$/i, `${label}: publication source must be on jw.org`);
};
const unique = (xs, label) => assert.equal(new Set(xs).size, xs.length, `${label}: duplicate value`);

test('map and local assets are wired to the atlas', () => {
  const html = read('index.html');
  for (const f of ['assets/site.css', 'assets/world.js', 'assets/evidence.js', 'assets/site.js']) {
    assert.ok(html.includes(`"${f}"`), `${f}: not loaded by the page`);
    assert.ok(read(f).length);
  }
  assert.match(html, />Map<\/button>/);
  assert.match(html, />Table<\/button>/);
  assert.ok(Array.isArray(world) && world.length > 100);
  unique(atlas.map(c => c.id), 'atlas country IDs');
  unique(atlas.map(c => names(c.name)), 'atlas country names');
  assert.ok(atlas.length > 0);
  const available = new Set(world.map(geo => geo[0]));
  for (const c of atlas) {
    assert.ok(available.has(c.id), `${c.name}: needs a map feature`);
    text(c.name, c.id);
    text(c.region, `${c.id} region`);
    for (const field of ['at', 'label']) {
      assert.ok(Array.isArray(c[field]) && c[field].length === 2 && c[field].every(Number.isFinite), `${c.id}: invalid ${field}`);
    }
  }
});

const date = (s, label) => {
  assert.match(s, /^\d{4}-\d{2}-\d{2}$/, `${label}: expected ISO date`);
  const value = new Date(s);
  assert.ok(Number.isFinite(+value) && value.toISOString().startsWith(s), `${label}: invalid date`);
};

test('every country has one list of non-duplicate meeting-language rows', () => {
  const keys = new Set(['name','family','note','source','sourceLabel','sourceDate','method','publication']);
  assert.ok(families.unclassified);
  for (const f of Object.values(families)) {
    text(f.name,'family name');
    assert.match(f.color,/^#[0-9a-f]{6}$/i);
  }
  for (const c of atlas) {
    assert.ok(Array.isArray(c.languages) && c.languages.length > 0, `${c.id}: no documented rows`);
    unique(c.languages.map(l => names(l.name)), `${c.id} language labels`);
    for (const row of c.languages) {
      const label = `${c.id}/${row.name}`;
      text(row.name, label);
      text(row.note, `${label} note`);
      text(row.sourceLabel, `${label} source label`);
      assert.ok(Object.hasOwn(families,row.family),`${label}: family missing or unknown`);
      assert.doesNotMatch(row.name, /^(all languages|other .+|sign language \(not specified\))$/i, `${label}: aggregate is not a language`);
      assert.match(row.method, /^(dated-report|locator|locator-archive)$/, `${label}: unrecognised meeting evidence`);
      site(row.source, `${label} meeting source`, row.method !== 'locator-archive');
      if (row.method === 'locator-archive') assert.match(row.source,/^https:\/\/github\.com\/HALCONDEORO\/jw-sign-language-map\/blob\/[0-9a-f]{40}\/evidence\.json$/,`${label}: use the stable archived aggregate evidence`);
      date(row.sourceDate,`${label} source date`);
      for (const key of Object.keys(row)) assert.ok(keys.has(key), `${label}: unsupported field ${key}`);
      if (row.publication !== undefined) {
        assert.deepEqual(Object.keys(row.publication).sort(), ['date','title','url']);
        text(row.publication.title,`${label} publication title`);
        date(row.publication.date,`${label} publication release date`);
        site(row.publication.url,`${label} publication`,true);
      }
    }
  }
});

test('public changelog entries are dated and not empty', () => {
  assert.ok(atlasUpdates.length > 0);
  for (const u of atlasUpdates) { date(u.date,'change'); text(u.label,'change label'); text(u.note,'change note'); }
});
