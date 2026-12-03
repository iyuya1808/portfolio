import { sign } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';
import { updatePvMarkup } from './pv-markup.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const snapshotPath = '.github/pv-current.json';
const previous = JSON.parse(read(snapshotPath));
const dryRun = process.argv.includes('--dry-run');
const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date());
const [year, month, day] = today.split('-').map(Number);
const endDate = new Date(Date.UTC(year, month - 1, 0)).toISOString().slice(0, 10);
if (!dryRun && day < 5) throw new Error('Run on or after the 5th, Tokyo time, to allow GA4 processing.');
if (endDate <= previous.endDate) {
  console.log(`Already up to date through ${previous.endDate}.`);
  process.exit(0);
}

async function post(url, body, headers) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const response = await fetch(url, { method: 'POST', body, headers, signal: AbortSignal.timeout(30000) });
    if (response.ok) return response.json();
    if (attempt === 2 || (response.status !== 429 && response.status < 500)) {
      throw new Error(`HTTP ${response.status} for ${url}`);
    }
    await new Promise((resolve) => setTimeout(resolve, (attempt + 1) * 2000));
  }
}

async function accessToken() {
  const keyPath = process.env.GOOGLE_APPLICATION_CREDENTIALS
    || join(homedir(), '.config/gcloud/service-accounts/technophere-analytics-ga4.json');
  const key = JSON.parse(readFileSync(keyPath, 'utf8'));
  const tokenUrl = 'https://oauth2.googleapis.com/token';
  const iat = Math.floor(Date.now() / 1000);
  const b64 = (data) => Buffer.from(JSON.stringify(data)).toString('base64url');
  const claims = { iss: key.client_email, scope: 'https://www.googleapis.com/auth/analytics.readonly', aud: tokenUrl, iat, exp: iat + 600 };
  const unsigned = `${b64({ alg: 'RS256', typ: 'JWT' })}.${b64(claims)}`;
  const assertion = `${unsigned}.${sign('RSA-SHA256', Buffer.from(unsigned), key.private_key).toString('base64url')}`;
  const body = new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion });
  const { access_token } = await post(tokenUrl, body);
  if (!access_token) throw new Error('Google did not return an access token.');
  return access_token;
}

function monthsBetween(start, end) {
  const [startYear, startMonth] = start.split('-').map(Number);
  const [endYear, endMonth] = end.split('-').map(Number);
  const keys = [];
  for (let i = startYear * 12 + startMonth - 1; i < endYear * 12 + endMonth; i++) {
    keys.push(`${Math.floor(i / 12)}${String(i % 12 + 1).padStart(2, '0')}`);
  }
  return keys;
}

const token = await accessToken();
const months = monthsBetween(previous.startDate, endDate);
const totals = Object.fromEntries(months.map((key) => [key, 0]));
const ids = Object.keys(previous.propertyTotals);
const reports = await Promise.all(ids.map(async (id) => {
  if (!/^\d+$/.test(id)) throw new Error('Invalid GA4 property ID.');
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${id}:runReport`;
  const report = await post(url, JSON.stringify({
    dateRanges: [{ startDate: previous.startDate, endDate }],
    dimensions: [{ name: 'yearMonth' }],
    metrics: [{ name: 'screenPageViews' }],
  }), { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' });
  if (report.dimensionHeaders?.[0]?.name !== 'yearMonth' || report.metricHeaders?.[0]?.name !== 'screenPageViews'
      || report.rowCount !== report.rows?.length || report.metadata?.subjectToThresholding) {
    throw new Error(`Incomplete GA4 report for ${id}.`);
  }
  const seen = new Set();
  return report.rows.map((row) => {
    const key = row.dimensionValues[0].value;
    const n = Number(row.metricValues[0].value);
    if (!Object.hasOwn(totals, key) || seen.has(key) || !Number.isSafeInteger(n) || n < 0) {
      throw new Error(`Invalid GA4 month for ${id}.`);
    }
    seen.add(key);
    return [key, n];
  });
}));
const propertyTotals = Object.fromEntries(reports.map((rows, index) => {
  for (const [key, n] of rows) totals[key] += n;
  return [ids[index], rows.reduce((sum, [, n]) => sum + n, 0)];
}));
const total = Object.values(totals).reduce((sum, n) => sum + n, 0);
if (total < previous.total || !totals[months.at(-1)]) throw new Error('GA4 data fell below the published total or the final month is empty.');

const next = { ...previous, retrievedOn: today, endDate, propertyTotals, total, monthly: totals };
const html = updatePvMarkup(read('index.html'), next);

if (!dryRun) {
  writeFileSync(new URL('index.html', root), html);
  writeFileSync(new URL(snapshotPath, root), JSON.stringify(next, null, 2) + '\n');
}
console.log(`${dryRun ? 'Dry run. ' : ''}${total.toLocaleString('en-US')} PV through ${endDate}, across ${ids.length} GA4 properties.`);
