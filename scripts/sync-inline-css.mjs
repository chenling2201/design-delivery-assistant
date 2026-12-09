#!/usr/bin/env node
/**
 * 将 delivery-kit.css 同步内联回 delivery-kit.js，确保 file:// 协议（含 Safari）下样式 100% 生效。
 * 用法：node scripts/sync-inline-css.mjs <delivery-kit目录>
 */
import fs from 'node:fs';
import path from 'node:path';

const kitDir = process.argv[2] ? path.resolve(process.argv[2]) : path.resolve('./resources/delivery-kit');
const cssPath = path.join(kitDir, 'delivery-kit.css');
const jsPath = path.join(kitDir, 'delivery-kit.js');

const css = fs.readFileSync(cssPath, 'utf8');
const original = fs.readFileSync(jsPath, 'utf8');

const INLINE_RE = /var INLINE_CSS = .*;\n/;
if (!INLINE_RE.test(original)) {
  throw new Error('INLINE_CSS declaration not found in ' + jsPath);
}

/* 必须用函数式替换：字符串替换会把 CSS 中的 $& / $' / $` 当作替换模式，导致文件被损坏 */
const replacement = 'var INLINE_CSS = ' + JSON.stringify(css) + ';\n';
const updated = original.replace(INLINE_RE, () => replacement);

/* 先写临时文件再回读校验，确认内联内容与源 CSS 完全一致后才覆盖正式文件 */
const tmpPath = jsPath + '.tmp';
fs.writeFileSync(tmpPath, updated, 'utf8');
try {
  const written = fs.readFileSync(tmpPath, 'utf8');
  const m = written.match(INLINE_RE);
  if (!m) throw new Error('INLINE_CSS declaration lost after sync');
  let parsed;
  try {
    parsed = JSON.parse(m[0].replace(/^var INLINE_CSS = /, '').replace(/;\n$/, ''));
  } catch (e) {
    throw new Error('INLINE_CSS is not valid JSON after sync: ' + e.message);
  }
  if (parsed !== css) throw new Error('INLINE_CSS mismatch after sync');
  fs.writeFileSync(jsPath, updated, 'utf8');
} finally {
  try { fs.unlinkSync(tmpPath); } catch (e) {}
}

console.log('Synced CSS into', jsPath, '(' + css.length + ' chars, verified)');
