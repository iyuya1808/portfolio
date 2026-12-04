// Generate the standalone English page from the Japanese HTML and translation dictionary.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import translations from '../js/i18n.js';
import { buildJsonLd, jsonLdText } from './jsonld.mjs';

const root = new URL('..', import.meta.url);
const base = 'https://technophere.com/portfolio/';
const dom = new JSDOM(readFileSync(new URL('index.html', root), 'utf8'));
const doc = dom.window.document;

// The cover counts must match the index (#products), where every service has one row.
{
  const n = (kind) => doc.querySelectorAll(`#products .index [data-kind="${kind}"]`).length;
  const expected = { apps: n('app'), sites: n('site'), tools: n('tool') };
  expected.total = expected.apps + expected.sites + expected.tools;
  if (doc.querySelectorAll('#products .index > li').length !== expected.total) throw new Error('Every index row needs data-kind="app|site|tool"');
  for (const [key, value] of Object.entries(expected)) {
    const shown = [...doc.querySelectorAll(`[data-count="${key}"]`)].map((node) => node.textContent.trim());
    if (shown.length !== 1 || shown[0] !== String(value)) throw new Error(`Cover count "${key}" shows ${shown.join(', ')} but the index lists ${value}`);
  }
}

// index.html's JSON-LD is generated from the page; a stale block (e.g. after adding a work) stops the deploy.
{
  const current = JSON.parse(doc.querySelector('script[type="application/ld+json"]').textContent);
  if (JSON.stringify(current) !== JSON.stringify(buildJsonLd(doc, 'ja'))) throw new Error('index.html の JSON-LD が古いです。node scripts/jsonld.mjs を実行してください');
}

const variants = [
  ['data-i18n', (node, value) => { node.textContent = value; }],
  ['data-i18n-html', (node, value) => { node.innerHTML = value; }],
  ['data-i18n-aria', (node, value) => node.setAttribute('aria-label', value)],
  ['data-i18n-alt', (node, value) => node.setAttribute('alt', value)],
];

for (const [attribute, apply] of variants) {
  for (const node of doc.querySelectorAll(`[${attribute}]`)) {
    const key = node.getAttribute(attribute);
    const value = key.split('.').reduce((entry, part) => entry?.[part], translations);
    if (typeof value !== 'string') throw new Error(`Missing English translation for ${key}`);
    apply(node, value);
  }
}

// The PV total is written in man (万) for Japanese readers: 2,000万 → 20M+.
{
  const total = doc.querySelector('[data-pv="total"]');
  const man = total.textContent.match(/^([\d,]+)万$/);
  if (man) total.textContent = `${Number(man[1].replace(/,/g, '')) / 100}M+`;
  const span = doc.querySelector('[data-pv="span"]');
  const ym = span.textContent.match(/^(\d+)年(?:(\d+)か月)?$/);
  if (ym) {
    const unit = (n, word) => `${n} ${word}${n === '1' ? '' : 's'}`;
    span.textContent = [unit(ym[1], 'year'), ym[2] && unit(ym[2], 'month')].filter(Boolean).join(' ');
  }
}

doc.documentElement.lang = 'en';
doc.title = 'Yuya Itonaga | Founder of Technophere Inc. and developer of KPass';
for (const [selector, attribute, value] of [
  ['meta[name="description"]', 'content', translations.meta.description],
  ['meta[property="og:title"]', 'content', doc.title],
  ['meta[property="og:description"]', 'content', translations.meta.description],
  ['link[rel="canonical"]', 'href', `${base}en/`],
  ['meta[property="og:url"]', 'content', `${base}en/`],
  ['meta[property="og:locale"]', 'content', 'en_US'],
  ['meta[property="og:locale:alternate"]', 'content', 'ja_JP'],
  ['meta[name="author"]', 'content', 'Yuya Itonaga'],
]) {
  doc.querySelector(selector).setAttribute(attribute, value);
}

doc.querySelector('script[type="application/ld+json"]').textContent = jsonLdText(buildJsonLd(doc, 'en'));

const toggle = doc.querySelector('.top__lang');
toggle.setAttribute('href', '../');
toggle.setAttribute('hreflang', 'ja');
toggle.setAttribute('lang', 'ja');
toggle.setAttribute('aria-label', '日本語版');
toggle.querySelector('span').textContent = 'JA';

const relativeToEnglish = (v) => (/^(css|assets|js)\//.test(v) ? `../${v}` : v);
for (const [selector, attribute] of [['[src]', 'src'], ['link[href]', 'href']]) {
  for (const element of doc.querySelectorAll(selector)) {
    element.setAttribute(attribute, relativeToEnglish(element.getAttribute(attribute)));
  }
}
for (const attribute of ['srcset', 'imagesrcset']) {
  for (const element of doc.querySelectorAll(`[${attribute}]`)) {
    const candidates = element.getAttribute(attribute).split(',').map((src) => relativeToEnglish(src.trim()));
    element.setAttribute(attribute, candidates.join(', '));
  }
}

const html = dom.serialize();
const left = html
  .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/, '')
  .replace('aria-label="日本語版"', '')
  .replace(/<h1 id="cover-title"[^>]*>糸長優矢<\/h1>/, '')
  .match(/[ぁ-んァ-ヶ一-龯]+/g);
if (left) throw new Error(`Untranslated Japanese in the English page: ${[...new Set(left)].join(' / ')}`);

mkdirSync(new URL('en/', root), { recursive: true });
writeFileSync(new URL('en/index.html', root), html);
console.log('en/index.html を書き出しました');
