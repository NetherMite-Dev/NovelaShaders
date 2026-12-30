#!/usr/bin/env node
/**
 * NovelaShaders Validator — Zero-dependency check for gallery JS syntax,
 * offline zero-CDN compliance, relative asset links, and GLSL directive lines.
 *
 * Usage:
 *   node scripts/validate.mjs            # audit all files
 *   node scripts/validate.mjs --fix-glsl # auto-fix inline GLSL #ifdef/#endif lines
 */

import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync } from 'node:child_process';

const args = new Set(process.argv.slice(2));
if (args.has('--help') || args.has('-h')) {
  process.stdout.write('Usage: node scripts/validate.mjs [--fix-glsl]\n');
  process.exit(0);
}

const fixGlsl = args.has('--fix-glsl');
const root = process.cwd();
const sceneDir = path.join(root, 'scenes');
const sceneFiles = fs.existsSync(sceneDir)
  ? fs.readdirSync(sceneDir).filter(f => f.endsWith('.html')).sort().map(f => path.join('scenes', f))
  : [];

const htmlFiles = ['index.html', ...sceneFiles];
const errors = [];
const warnings = [];
let glslFixed = 0;

function checkScriptSyntax(file, code, idx) {
  const isModule = /\b(?:import|export)\s/.test(code);
  const tmp = path.join(os.tmpdir(), `novela-check-${process.pid}-${idx}${isModule ? '.mjs' : '.js'}`);
  try {
    fs.writeFileSync(tmp, code, 'utf8');
    execFileSync(process.execPath, ['--check', tmp], { stdio: 'pipe' });
  } catch (err) {
    const msg = (err.stderr ? err.stderr.toString('utf8') : err.message).trim().split('\n')[0];
    errors.push(`${file} <script #${idx + 1}>: ${msg}`);
  } finally {
    try { fs.unlinkSync(tmp); } catch {}
  }
}

for (const rel of htmlFiles) {
  const full = path.join(root, rel);
  let txt = fs.readFileSync(full, 'utf8');

  if (fixGlsl && rel.startsWith('scenes/')) {
    const patched = txt.replace(
      /(\S)[ \t]+(#(?:ifdef|ifndef|endif|else|elif)\b)/g,
      '$1\n$2'
    );
    if (patched !== txt) {
      fs.writeFileSync(full, patched, 'utf8');
      txt = patched;
      glslFixed++;
    }
  }

  // 1. Validate inline <script> syntax
  const scriptRe = /<script(?:\s+[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m;
  let idx = 0;
  while ((m = scriptRe.exec(txt)) !== null) {
    if (m[1].trim()) checkScriptSyntax(rel, m[1], idx);
    idx++;
  }

  // 2. Check index.html zero-CDN compliance
  if (rel === 'index.html') {
    if (/<(?:script[^>]+src|link[^>]+href)=["']https?:\/\//i.test(txt)) {
      errors.push('index.html: external CDN script or stylesheet detected');
    }
  }

  // 3. Check GLSL preprocessor directives sit on dedicated lines
  const lines = txt.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/\S\s+#(?:ifdef|ifndef|endif|else|elif)\b/.test(line)) {
      warnings.push(`${rel}:${i + 1} inline GLSL preprocessor directive (run --fix-glsl)`);
    }
  });
}

// 4. Verify relative links in README.md exist
const readme = fs.readFileSync(path.join(root, 'README.md'), 'utf8');
const mdLinkRe = /\]\(([^)#\s]+)\)|src=["']([^"']+)["']/g;
let lm;
while ((lm = mdLinkRe.exec(readme)) !== null) {
  const target = lm[1] || lm[2];
  if (!target || /^(?:https?:|mailto:|data:)/i.test(target)) continue;
  const resolved = path.resolve(root, target);
  if (!fs.existsSync(resolved)) {
    errors.push(`README.md: missing relative target "${target}"`);
  }
}

process.stdout.write(`NovelaShaders validator: checked ${htmlFiles.length} HTML files + README.md\n`);
if (glslFixed) process.stdout.write(`  Fixed inline GLSL directives in ${glslFixed} scene file(s).\n`);
if (warnings.length) {
  process.stdout.write(`  Warnings (${warnings.length}):\n`);
  for (const w of warnings) process.stdout.write(`    - ${w}\n`);
}
if (errors.length) {
  process.stderr.write(`  Errors (${errors.length}):\n`);
  for (const e of errors) process.stderr.write(`    - ${e}\n`);
  process.exit(1);
}
process.stdout.write('  Status: PASS (0 errors)\n');
