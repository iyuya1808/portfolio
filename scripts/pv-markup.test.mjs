import { strict as assert } from 'node:assert';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { JSDOM } from 'jsdom';
import { updatePvMarkup } from './pv-markup.mjs';

const markup = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const snapshot = JSON.parse(readFileSync(new URL('../.github/pv-current.json', import.meta.url)));

test('published HTML matches its GA4 snapshot', () => {
  assert.equal(updatePvMarkup(markup, snapshot), markup);
});

test('a later month replaces the date, totals, peak and chart without duplicating fields', () => {
  const next = {
    ...snapshot,
    endDate: '2026-12-31',
    total: snapshot.total + 1_500_001,
    monthly: { ...snapshot.monthly, 202612: 1_500_001 },
  };
  const updated = updatePvMarkup(markup, next);
  const dom = new JSDOM(updated);
  const value = (field) => dom.window.document.querySelector(`[data-pv="${field}"]`).textContent;
  assert.equal(value('total'), '2,100万');
  assert.equal(value('start'), '2023-08-01');
  assert.equal(value('span'), '3年5か月');
  assert.equal(value('end'), '2026-12-31');
  assert.equal(value('peak'), '1,500,001');
  assert.equal(value('peak-month'), '2026-12');
  assert.notEqual(updated.match(/<path data-pv="chart"[^>]*>/)[0], markup.match(/<path data-pv="chart"[^>]*>/)[0]);
  assert.equal(updatePvMarkup(updated, next), updated);
  assert.throws(() => updatePvMarkup(markup.replace('data-pv="total"', ''), next), /Expected one PV field: total/);
});
