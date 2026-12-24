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
  const keys = new Set(['name','family','note','source','sourceLabel','sourceDate','method','publication','meetingSample','officialFigure']);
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

test('Spain locator samples and official reports remain separate and aggregate only', () => {
  const spain=atlas.find(c=>c.id==='ESP');
  const locations=['Spain','Canary Islands','Madrid','Balearic Islands','Catalonia'];
  for(const row of spain.languages){
    if(row.name==='Portuguese (Portugal)') { assert.equal(row.meetingSample,null); continue; }
    const s=row.meetingSample;
    assert.deepEqual(Object.keys(s).sort(),['cards','groups','untyped','views']);
    assert.ok([s.cards,s.groups,s.untyped].every(x=>Number.isSafeInteger(x)&&x>=0));
    assert.equal(s.cards,s.groups+s.untyped);
    unique(s.views.map(v=>v.location),row.name+' sample locations');
    assert.ok(s.views.length && s.cards>=Math.max(...s.views.map(v=>v.observedCards)));
    assert.ok(s.cards<=s.views.reduce((a,v)=>a+v.observedCards,0));
    const languageGuids=new Set();
    for(const v of s.views){
      assert.deepEqual(Object.keys(v).sort(),['location','observedAt','observedCards','url']);
      assert.ok(locations.includes(v.location));
      assert.match(v.observedAt,/^2026-12-24T\d\d:\d\d:\d\dZ$/);
      assert.ok(Number.isSafeInteger(v.observedCards)&&v.observedCards>=0);
      site(v.url,'locator view',true);
      const u=new URL(v.url);
      assert.equal(u.origin,'https://hub.jw.org');
      assert.equal(u.pathname,'/meetings/en');
      assert.deepEqual([...u.searchParams.keys()],['q']);
      const q=JSON.parse(u.searchParams.get('q'));
      assert.deepEqual(Object.keys(q).sort(),['languageGuids','location','meetingType']);
      assert.equal(q.location,v.location);
      assert.equal(q.meetingType,'meetings');
      assert.equal(q.languageGuids.length,1);
      assert.match(q.languageGuids[0],/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/);
      languageGuids.add(q.languageGuids[0]);
    }
    assert.equal(languageGuids.size,1);
  }
  const official=spain.languages.filter(x=>x.officialFigure).map(x=>[x.name,x.officialFigure]);
  assert.equal(official.length,4);
  const verified={Basque:[5,null,'2025-08-13'],Galician:[17,null,'2025-08-13'],Valencian:[15,null,'2025-08-13'],'Spanish Sign Language':[38,4,'2026-07-31']};
  for(const [name,x] of official){
    assert.deepEqual(Object.keys(x).sort(),['congregations','date','groups','url']);
    assert.deepEqual([x.congregations,x.groups,x.date],verified[name]);
    date(x.date,name+' official report date');site(x.url,name+' official source',true);
  }
  for(const other of atlas.filter(x=>x.id!=='ESP')) for(const row of other.languages){
    assert.equal(row.meetingSample,undefined);
    assert.equal(row.officialFigure,undefined);
  }
});
