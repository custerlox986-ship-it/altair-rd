#!/usr/bin/env node
/* Merge expansion packs into data/*.js
 * Usage: node tools/merge_expand.mjs [--check]
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const tools = path.join(root, 'tools');
const dataDir = path.join(root, 'data');
const CHECK = process.argv.includes('--check');

// 1. Collect all packs via python (uniform handling of py/json)
const py = `
import importlib.util, json, glob, os
out = {}
for f in sorted(glob.glob('expand_part*.py')):
    spec = importlib.util.spec_from_file_location('m', f)
    m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
    for k, v in m.EXP.items():
        if isinstance(k, str):
            kk, ii = k.split('|'); k = (kk, int(ii))
        key = k[0] + '|' + str(k[1])
        if key in out: raise SystemExit('duplicate ' + key)
        out[key] = v
print(json.dumps(out, ensure_ascii=False))
`;
const raw = execFileSync('python3', ['-c', py], { cwd: tools, maxBuffer: 64 * 1024 * 1024 });
const PACKS = JSON.parse(raw.toString('utf8'));
const packKeys = Object.keys(PACKS);
console.log('packs:', packKeys.length, 'chapters');

// 2. Load all data files
const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js'));
const keys = files.map(f => f.replace(/\.js$/, ''));
const DATA = {};
const fileOf = {};   // topic key -> filename
for (const f of files) {
  const src = fs.readFileSync(path.join(dataDir, f), 'utf8');
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(src, ctx);
  for (const k of Object.keys(ctx.window.DATA || {})) {
    DATA[k] = ctx.window.DATA[k];
    fileOf[k] = f;
  }
}

// 3. Apply packs
let applied = 0, skipped = 0, problems = [];
const touched = new Set();
for (const pk of packKeys) {
  const [k, iStr] = pk.split('|');
  const i = +iStr;
  const t = DATA[k];
  if (!t) { problems.push(`no topic ${k}`); continue; }
  const b = t.blocks[i - 1];
  if (!b) { problems.push(`no block ${pk}`); continue; }
  if (b.d) { skipped++; continue; }
  const pack = PACKS[pk];
  if (pack.d && pack.d.length) b.d = pack.d.slice();
  if (pack.f && pack.f.length) b.f = (b.f || []).concat(pack.f);
  applied++;
  touched.add(k);
}
let withD = 0;
for (const k of Object.keys(DATA)) for (const b of DATA[k].blocks) if (b.d) withD++;

console.log('applied now:', applied, 'skipped(dup):', skipped, 'total with d:', withD);
if (problems.length) { console.log('PROBLEMS:', problems); process.exit(1); }

if (CHECK) process.exit(0);

// 4. Strip _expanded marker if desired? keep it so rerun is idempotent; but keep data clean -> store nothing else.
// Write data back
// Group topics back per file
const perFile = {};
for (const k of Object.keys(DATA)) {
  const f = fileOf[k];
  (perFile[f] = perFile[f] || []).push(k);
}
let nfiles = 0;
for (const f of Object.keys(perFile)) {
  let out = 'window.DATA = window.DATA || {};\n';
  for (const k of perFile[f]) {
    out += 'window.DATA[' + JSON.stringify(k) + '] = ' + JSON.stringify(DATA[k], null, 1) + ';\n';
  }
  fs.writeFileSync(path.join(dataDir, f), out, 'utf8');
  nfiles++;
}
console.log('wrote', nfiles, 'data files,', Object.keys(DATA).length, 'topics');
