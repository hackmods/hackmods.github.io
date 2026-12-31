/*
 * Run this after editing site-data.js, site.js, desktop.js or style.css, before you commit:
 *
 *     node tools/publish.js
 *
 * It needs Node and nothing else. It does three things:
 *   1. Stamps the scripts and styles with ?v=<fingerprint>. The site sits behind a cache that holds
 *      them for four hours, so without a new address visitors get new pages with old scripts.
 *   2. Writes the clip list, the show log and the counts into the pages, so search engines that
 *      don't run scripts still see them.
 *   3. Rebuilds sitemap.xml. A page's date moves only when the page itself changed.
 *
 * Skipping it breaks nothing: site.js fills in the same content in the browser.
 * `node tools/publish.js --check` changes nothing and fails if something is out of date.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const SITE_URL = 'https://ryanmorris.ca/';
const ASSETS = ['style.css', 'site-data.js', 'site.js', 'desktop.js'];
const PAGES = ['index.html', 'book.html', 'producer.html', 'shows.html', 'clips.html', 'about.html'];
const checkOnly = process.argv.includes('--check');

global.window = {};
require(path.join(ROOT, 'site-data.js'));
const SITE = global.window.SITE;

const read = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8').replace(/\r\n/g, '\n');
const esc = (str) => String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const max = (list, key) => list.reduce((top, item) => (typeof item[key] === 'number' && item[key] > top ? item[key] : top), 0);

const stale = [];

function write(file, text) {
  const full = path.join(ROOT, file);
  const before = fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : '';
  if (before.replace(/\r\n/g, '\n') === text) return;
  stale.push(file);
  if (!checkOnly) fs.writeFileSync(full, before.includes('\r\n') ? text.replace(/\n/g, '\r\n') : text);
}

/* ---------- content ---------- */

const sets = max(SITE.clips, 'set');
const latest = SITE.clips.find((clip) => clip.set === sets);
const venueOf = (clip) => clip.venue || SITE.rooms[clip.room] || '';
const labelOf = (clip) => (typeof clip.set === 'number' ? '#' + clip.set : clip.set);

const DAYS = ['Sundays', 'Mondays', 'Tuesdays', 'Wednesdays', 'Thursdays', 'Fridays', 'Saturdays'];
const weekly = SITE.shows.find((show) => typeof show.weekday === 'number');

const counts = {
  // About as long as the dated line site.js puts here, so nothing moves when it does.
  'next-show': weekly
    ? esc(`Next show: ${DAYS[weekly.weekday]}, ${weekly.time} — ${weekly.title}, ${weekly.city.replace(/,.*$/, '')}`)
    : 'Next show: see the calendar',
  sets: sets,
  'sets-padded': String(sets).padStart(6, '0'),
  bios: (sets / 100).toFixed(2),
  produced: max(SITE.produced, 'number'),
  'most-comics': max(SITE.produced, 'comics'),
  clips: SITE.clips.length,
  'vr-sets': SITE.clips.filter((clip) => clip.room === 'vr').length,
  tagline: esc(SITE.tagline)
};

const lists = {
  clips: SITE.clips.map((clip) => {
    const facts = [labelOf(clip), venueOf(clip), clip.length].filter(Boolean).map(esc).join(', ');
    return `<li><a href="https://www.youtube.com/watch?v=${esc(clip.id)}">${esc(clip.title)}</a> (${facts})</li>`;
  }),
  produced: SITE.produced.map((show) => {
    const date = new Date(show.date + 'T00:00:00Z').toLocaleDateString('en-US', {
      timeZone: 'UTC', month: 'short', day: 'numeric', year: 'numeric'
    });
    const facts = [date, show.comics && show.comics + ' comics', show.host && 'hosted by ' + show.host].filter(Boolean).map(esc).join(', ');
    return `<li><strong>#${show.number} ${esc(show.title)}</strong> ${facts}.${show.blurb ? ' ' + esc(show.blurb) : ''}</li>`;
  }),
  latest: [
    `<h2 data-slot="title">Latest: ${esc(latest.title)} (#${sets})</h2>`,
    '<div class="video-frame" data-slot="frame">',
    `    <a href="https://www.youtube.com/watch?v=${esc(latest.id)}">Watch set #${sets} on YouTube</a>`,
    '</div>',
    '<div class="media-meta">',
    `    <span class="status-field" data-slot="meta">Set #${sets}${venueOf(latest) ? ' · ' + esc(venueOf(latest)) : ''}</span>`,
    `    <span class="status-field" data-slot="length"${latest.length ? '' : ' hidden'}>Length ${esc(latest.length || '')}</span>`,
    '</div>'
  ]
};

function fill(html) {
  return html
    .replace(/(data-bind="([a-z-]+)"[^>]*>)[^<]*(?=<)/g, (all, open, key) => (key in counts ? open + counts[key] : all))
    .replace(/SET COUNT: \d+/g, 'SET COUNT: ' + sets)
    .replace(/^( *)<!-- publish:(\w+) -->\n[\s\S]*?<!-- \/publish -->/gm, (all, pad, name) =>
      [`<!-- publish:${name} -->`, ...lists[name], '<!-- /publish -->'].map((line) => pad + line).join('\n'));
}

/* ---------- fingerprints ---------- */

const stamps = {};
ASSETS.forEach((file) => {
  stamps[file] = crypto.createHash('sha1').update(read(file)).digest('hex').slice(0, 8);
});

const unstamp = (html) => html.replace(/\?v=[0-9a-f]{8}"/g, '"');
const stamp = (html) => ASSETS.reduce(
  (out, file) => out.replace(new RegExp(`((?:href|src)="${file.replace('.', '\\.')})(?:\\?v=[0-9a-f]+)?"`, 'g'), `$1?v=${stamps[file]}"`),
  html
);

const pages = {};
PAGES.forEach((file) => {
  pages[file] = stamp(fill(read(file)));
  write(file, pages[file]);
});

/* ---------- sitemap ---------- */

function committed(file) {
  try {
    return execFileSync('git', ['show', 'HEAD:' + file], { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).replace(/\r\n/g, '\n');
  } catch (e) {
    return '';
  }
}

const oldMap = fs.existsSync(path.join(ROOT, 'sitemap.xml')) ? read('sitemap.xml') : '';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: SITE.timezone }).format(new Date());
const images = {
  'about.html': ['RyanMorrisSquare.jpg', 'RyanMorrisHorizontal.jpg', 'RyanMorrisCropped.jpg', 'RyanMorrisGroupPhoto.jpg'],
  'producer.html': SITE.produced.map((show) => show.poster).filter(Boolean)
};

const entries = PAGES.map((file) => {
  const loc = SITE_URL + (file === 'index.html' ? '' : file);
  const known = new RegExp(`<loc>${loc.replace(/[.]/g, '\\.')}</loc>\\s*<lastmod>([\\d-]+)</lastmod>`).exec(oldMap);
  const same = unstamp(committed(file)) === unstamp(pages[file]);
  const lastmod = known && (same || checkOnly) ? known[1] : today;
  return [
    '  <url>',
    `    <loc>${loc}</loc>`,
    `    <lastmod>${lastmod}</lastmod>`,
    ...(images[file] || []).map((src) => `    <image:image><image:loc>${SITE_URL}${src}</image:loc></image:image>`),
    '  </url>'
  ].join('\n');
});

write('sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">',
  ...entries,
  '</urlset>',
  ''
].join('\n'));

if (!stale.length) console.log('Everything is up to date.');
else if (checkOnly) {
  console.error('Out of date: ' + stale.join(', ') + '. Run: node tools/publish.js');
  process.exit(1);
} else console.log('Updated ' + stale.join(', ') + '.');
