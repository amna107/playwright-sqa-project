/**
 * Reads reports/results.json (Playwright JSON reporter) and writes
 * Actual Result, Status and Remarks into test-cases/SQA_Test_Cases.xlsx.
 * Rows are matched on the Test Case ID (column A) == Playwright test title.
 *
 * Usage:  npm test && npm run update-excel
 */
import * as fs from 'fs';
import * as path from 'path';
import ExcelJS from 'exceljs';

const root = path.resolve(__dirname, '..');
const resultsPath = process.argv[2] ?? path.join(root, 'reports', 'results.json');
const excelPath = process.argv[3] ?? path.join(root, 'test-cases', 'SQA_Test_Cases.xlsx');

interface Outcome { status: 'Pass' | 'Fail'; error?: string; durationMs: number; retries: number; file: string }

const strip = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '');

function collect(suite: any, out: Map<string, Outcome>) {
  for (const spec of suite.specs ?? []) {
    const test = spec.tests?.[0];
    if (!test) continue;
    const results = test.results ?? [];
    const last = results[results.length - 1];
    const passed = last?.status === 'passed';
    out.set(spec.title, {
      status: passed ? 'Pass' : 'Fail',
      error: last?.error?.message ? strip(last.error.message).split('\n').filter(Boolean).slice(0, 2).join(' ') : undefined,
      durationMs: last?.duration ?? 0,
      retries: Math.max(0, results.length - 1),
      file: spec.file,
    });
  }
  for (const child of suite.suites ?? []) collect(child, out);
}

(async () => {
  const report = JSON.parse(fs.readFileSync(resultsPath, 'utf-8'));
  const outcomes = new Map<string, Outcome>();
  for (const s of report.suites ?? []) collect(s, outcomes);

  const wb = new ExcelJS.Workbook();
  await wb.xlsx.readFile(excelPath);
  const ws = wb.getWorksheet('Test Cases')!;
  const when = new Date().toISOString().slice(0, 16).replace('T', ' ');
  let updated = 0;

  ws.eachRow((row, n) => {
    if (n < 3) return;
    const id = String(row.getCell(1).value ?? '').trim();
    const o = outcomes.get(id);
    if (!o) return;
    const expected = String(row.getCell(7).value ?? '');
    row.getCell(8).value = o.status === 'Pass'
      ? `As expected: ${expected}`
      : `Not as expected. ${o.error ?? 'Assertion failed.'}`;
    const st = row.getCell(9);
    st.value = o.status;
    st.font = { name: 'Arial', size: 10, bold: true, color: { argb: o.status === 'Pass' ? 'FF006100' : 'FF9C0006' } };
    st.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: o.status === 'Pass' ? 'FFC6EFCE' : 'FFFFC7CE' } };
    const prev = String(row.getCell(10).value ?? '').trim();
    const auto = `Automated (${o.file}), ${(o.durationMs / 1000).toFixed(1)}s, retries: ${o.retries}, run ${when}`;
    row.getCell(10).value = prev ? `${prev} | ${auto}` : auto;
    row.getCell(8).alignment = { wrapText: true, vertical: 'top' };
    row.getCell(10).alignment = { wrapText: true, vertical: 'top' };
    updated++;
  });

  await wb.xlsx.writeFile(excelPath);
  console.log(`Updated ${updated} test cases in ${excelPath}`);
  if (updated !== 25) console.warn(`Warning: expected 25 matches, got ${updated}. Check test titles match Test Case IDs.`);
})();
