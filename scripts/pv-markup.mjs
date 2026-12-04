// Only these fields are owned by the PV updater. The English build inherits them.
function replaceField(html, field, value) {
  const pattern = new RegExp(`(<(span|strong|small|div)\\b[^>]* data-pv="${field}"[^>]*>)[^\\n]*?(</\\2>)`, 'g');
  if (Array.from(html.matchAll(pattern)).length !== 1) {
    throw new Error(`Expected one PV field: ${field}`);
  }
  return html.replace(pattern, (_, open, tag, close) => open + value + close);
}

export function updatePvMarkup(html, { startDate, endDate, total, monthly }) {
  const number = (n) => n.toLocaleString('en-US');
  const million = 1_000_000;
  // Shown as a round figure in man (10,000): 20,345,678 → 2,000万. The English build turns it into 20M+.
  const displayTotal = total < million ? number(total) : `${number(Math.floor(total / million) * 100)}万`;
  const months = Object.entries(monthly).sort(([a], [b]) => a.localeCompare(b));
  const [peakMonth, peak] = months.reduce((best, row) => row[1] > best[1] ? row : best);
  const yearMonth = (key) => `${key.slice(0, 4)}-${key.slice(4)}`;

  let cumulative = 0;
  const denominator = Math.max(1, months.length - 1);
  const points = months.map(([, value], index) => {
    cumulative += value;
    const x = Math.round(index / denominator * 1000);
    const y = Math.round(320 - cumulative / Math.max(1, total) * 312);
    return `L${x} ${y}`;
  });
  const years = months.map(([month], index) => month.endsWith('01')
    ? `<span style="--x:${(index / denominator * 100).toFixed(1)}%">${month.slice(0, 4)}</span>`
    : '').join('');

  // Months from the first to the last month counted, both included: 2023-08 to 2026-11 → 3年4か月.
  const [sy, sm] = startDate.split('-').map(Number);
  const [ey, em] = endDate.split('-').map(Number);
  const spanMonths = (ey - sy) * 12 + (em - sm) + 1;
  const span = `${Math.floor(spanMonths / 12)}年${spanMonths % 12 ? `${spanMonths % 12}か月` : ''}`;

  for (const [field, value] of Object.entries({
    span,
    total: displayTotal, start: startDate, end: endDate,
    peak: number(peak), 'peak-month': yearMonth(peakMonth), years,
  })) {
    html = replaceField(html, field, value);
  }
  const chart = /(<path data-pv="chart" d=")[^"]*(")/g;
  if (Array.from(html.matchAll(chart)).length !== 1) throw new Error('Expected one PV chart');
  return html.replace(chart, (_, open, close) => `${open}M0 320 ${points.join(' ')} L1000 320 L0 320 Z${close}`);
}
