# Contributing documented meeting languages

## 1. Build a country evidence ledger

| Country and atlas ID | Exact meeting language label | Evidence of congregation, group or weekly meetings | Source date and URL | Publication title, release date and URL (optional) | Decision |
| --- | --- | --- | --- | --- | --- |
| one country | one language | explicit match to both the country and language in a qualifying source | report date or date observed | exact evidence in that language, without counting it as a meeting | add / hold / outside scope |

Use the official JW locator or equivalent official public evidence. Use only the normal site interface at human pace. Do not write an extractor or automate requests. A country search can return neighboring territories; match the returned country before counting the language. A meeting in one verified place is a country-level positive observation, not nationwide completeness. Use dated reports as dated evidence. An annual total, edition selector, census, event, release or one-off program cannot establish regular meetings by itself. Leave ambiguous groups, translations and regional variants unverified; never silently substitute a different publication or meeting filter.

Do not retain or copy personal records or publish meeting places, directions, exact congregation names, personal data or schedules. Keep only country, language, source date, and a public reference which supports verification without a signed-in account. If Hub evidence was checked in an account, the public atlas must not link to an authenticated session or publish any private record: locate equivalent public evidence or hold the row. Cite the archived atlas only when its aggregate evidence has a reproducible public source trail.

## 2. Add one row, one language, one country

Use the country ID from `assets/world.js`. Put meeting evidence in `source`; it is independent of `publication`. Use `dated-report`, `locator`, or `locator-archive` in `method`. Preserve the source's exact language variant. Choose a verified family, or `unclassified`; signed languages do not form one default family. Note any aggregate result and quote no meeting identifier. The map point is for the country only.

```js
{
  name: 'Exact meeting-language label',
  family: 'unclassified',
  note: 'What the source proves about the regular meeting or group.',
  method: 'dated-report',
  sourceDate: 'YYYY-MM-DD',
  sourceLabel: 'Official JW report',
  source: 'https://www.jw.org/<verified-meeting-evidence>/',
  publication: {title: 'Exact edition or title', date: 'YYYY-MM-DD', url: 'https://www.jw.org/<verified-release>/'},
}
```

Omit `publication` if the title, release date, language or source cannot be verified. Keep one list per country and add a dated `atlasUpdates` entry for substantive changes. A changelog records changes to this dataset, not to real-world meeting activity.

## 3. Validate, get independent review, and verify the live release

1. Run `node --test tests/atlas-data.test.cjs` offline; CI runs the same check on each pull request. It checks format, links, labels, duplicates and local wiring, not a source's factual claims or URL availability.
2. Open a PR with country and row counts, the exact head, source scope and open questions. Someone other than the author checks every new row against evidence, including exact language, regular meeting, country, source date and publication where specified. Review the exact tree that will merge. Require the green PR check before merging.
3. Exercise Map and Table at desktop and at 390 px or narrower. Confirm country selection, native/alternate country names, family color and text, phone layout, distinct meeting/publication labels and no-data behavior. With a clean page open, verify the app makes no external requests until the visitor follows a link.
4. After merge, check the Pages workflow for the deployed commit and compare the live signed-out site with the reviewed counts, sample corrected rows, family filter and changelog. A build in progress is not a release.
