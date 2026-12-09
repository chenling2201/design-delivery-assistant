#!/usr/bin/env node
/**
 * 零依赖 Chrome CDP 缩略图截取与全量锚点审计脚本（支持任意静态 HTML 项目）
 *
 * 用法示例：
 *   node scripts/capture-thumbs.mjs \
 *     --project /path/to/html-project \
 *     --data /path/to/delivery-data.js \
 *     --pages-prefix templates/ \
 *     --thumbs-dir /path/to/delivery-data/thumbs \
 *     --width 1440 --height 900 --scale 1 --wait 2500 --query ""
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { spawn } from 'node:child_process';

function parseArgs(argv) {
  const out = { width: 1440, height: 900, scale: 1, wait: 2600, pagesPrefix: '', query: '' };
  for (let i = 2; i < argv.length; i++) {
    const k = argv[i];
    const v = argv[i + 1];
    if (k === '--project') { out.project = path.resolve(v); i++; }
    else if (k === '--data') { out.data = path.resolve(v); i++; }
    else if (k === '--thumbs-dir') { out.thumbsDir = path.resolve(v); i++; }
    else if (k === '--pages-prefix') { out.pagesPrefix = v || ''; i++; }
    else if (k === '--width') { out.width = Number(v); i++; }
    else if (k === '--height') { out.height = Number(v); i++; }
    else if (k === '--scale') { out.scale = Number(v); i++; }
    else if (k === '--wait') { out.wait = Number(v); i++; }
    else if (k === '--query') { out.query = v || ''; i++; }
    else if (k === '--chrome') { out.chrome = v; i++; }
  }
  if (!out.project || !out.data) {
    console.error('Usage: node capture-thumbs.mjs --project <dir> --data <data.js|json> [--thumbs-dir <dir>] [--pages-prefix templates/] [--width 1440] [--height 900]');
    process.exit(1);
  }
  if (!out.thumbsDir) out.thumbsDir = null; /* null = 按引擎实际读取路径写出，保证读写一致 */
  return out;
}

/**
 * 计算缩略图的落盘路径。
 * 引擎用 resolveUrl() 解析 page.thumb：
 *   - 以 '/' 开头 → 站点根相对
 *   - 以 http(s)/data/file 开头 → 原样使用（外部或绝对地址）
 *   - 其余 → 相对当前页面 URL
 * 这里用同一套规则反推磁盘路径，保证「写到哪 = 引擎从哪读」，页面在子目录时也不会错位。
 * 返回 null 表示该地址不是项目内相对资源（外部链接等），无需落盘。
 */
function resolveThumbOutPath(args, pageRelPath, thumb) {
  if (args.thumbsDir) return path.join(args.thumbsDir, path.basename(thumb));
  if (!thumb) return null;

  /* 外部绝对地址：引擎会直接访问网络，落盘无意义 */
  if (/^(https?:|data:|file:)/i.test(thumb)) return null;

  let relPath;
  if (thumb.startsWith('/')) {
    relPath = thumb; /* 站点根相对 */
  } else {
    const baseDir = path.posix.dirname('/' + String(pageRelPath).replace(/^\/+/, ''));
    relPath = path.posix.normalize(path.posix.join(baseDir, thumb));
  }

  let decoded;
  try { decoded = decodeURIComponent(relPath); } catch (e) { decoded = relPath; }
  return path.join(args.project, decoded.replace(/^\/+/, ''));
}

/**
 * 读取交付数据文件。
 * 兼容多种写法：window./globalThis./var 声明的 DELIVERY_PROJECT_DATA。
 * 注意：vm 不是安全沙箱，这里只会执行项目自有的数据文件。
 */
function loadDeliveryData(dataFile) {
  const raw = fs.readFileSync(dataFile, 'utf8');
  if (dataFile.endsWith('.json')) return JSON.parse(raw);
  const sandbox = { window: {}, globalThis: undefined, console };
  sandbox.globalThis = sandbox;
  vm.runInNewContext(raw, sandbox);
  const found =
    sandbox.window.DELIVERY_PROJECT_DATA ||
    sandbox.DELIVERY_PROJECT_DATA ||
    (sandbox.window.window && sandbox.window.window.DELIVERY_PROJECT_DATA);
  if (!found) {
    throw new Error(
      '未能从 ' + dataFile + ' 读取到 DELIVERY_PROJECT_DATA；' +
      '请确认数据文件将数据挂载到 window.DELIVERY_PROJECT_DATA'
    );
  }
  return found;
}

function findChrome(explicit) {
  const candidates = [
    explicit,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium'
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  throw new Error('Google Chrome not found; pass --chrome <path>');
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2', '.mp4': 'video/mp4'
};

function startServer(rootDir) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
      const safePath = path.normalize(urlPath).replace(/^(\.\.[/\\])+/, '');
      let filePath = path.join(rootDir, safePath);
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath, 'index.html');
      if (!fs.existsSync(filePath)) { res.writeHead(404); res.end('Not found'); return; }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve({ server, port: server.address().port }));
  });
}

async function waitForChrome(debugPort, timeoutMs = 15000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(`http://127.0.0.1:${debugPort}/json/list`);
      if (r.ok) {
        const list = await r.json();
        const page = list.find((t) => t.type === 'page' && t.webSocketDebuggerUrl);
        if (page) return page.webSocketDebuggerUrl;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error('Chrome DevTools failed to start');
}

class CDP {
  constructor(wsUrl) {
    this.ws = new WebSocket(wsUrl);
    this.id = 0;
    this.pending = new Map();
    this.ready = new Promise((res, rej) => {
      this.ws.addEventListener('open', res);
      this.ws.addEventListener('error', rej);
    });
    this.ws.addEventListener('message', (ev) => {
      const m = JSON.parse(ev.data);
      if (m.id && this.pending.has(m.id)) {
        const { res, rej } = this.pending.get(m.id);
        this.pending.delete(m.id);
        if (m.error) rej(new Error(m.error.message));
        else res(m.result);
      }
    });
  }
  async send(method, params = {}) {
    await this.ready;
    const id = ++this.id;
    return new Promise((res, rej) => {
      this.pending.set(id, { res, rej });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }
  async eval(expression) {
    const r = await this.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text || JSON.stringify(r.exceptionDetails));
    return r.result ? r.result.value : undefined;
  }
  close() { try { this.ws.close(); } catch {} }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const args = parseArgs(process.argv);
  const data = loadDeliveryData(args.data);
  const chromeBin = findChrome(args.chrome);
  if (args.thumbsDir) fs.mkdirSync(args.thumbsDir, { recursive: true });

  const { server, port } = await startServer(args.project);
  const debugPort = 19800 + Math.floor(Math.random() * 150);
  const userDataDir = `/tmp/ddk-cap-${Date.now()}`;
  const chrome = spawn(chromeBin, [
    '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
    '--hide-scrollbars', `--remote-debugging-port=${debugPort}`, `--user-data-dir=${userDataDir}`, 'about:blank'
  ], { stdio: 'ignore' });

  let cdp;
  const missingAnchors = [];
  const invalidTargets = [];

  /**
   * 调用目标页面的状态切换函数。
   * 必须包在 IIFE 内：多次 Runtime.evaluate 共享同一全局作用域，
   * 直接写 const 会在第二次调用时抛 "Identifier 'h' has already been declared"。
   */
  async function runStateHandler(pageId, stateId) {
    await cdp.eval(`(async () => {
      const handlers = window.DELIVERY_STATE_HANDLERS && window.DELIVERY_STATE_HANDLERS[${JSON.stringify(pageId)}];
      if (handlers && handlers[${JSON.stringify(stateId)}]) await handlers[${JSON.stringify(stateId)}]();
    })()`);
  }
  let thumbsCount = 0;

  try {
    cdp = new CDP(await waitForChrome(debugPort));
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: args.width, height: args.height, deviceScaleFactor: args.scale, mobile: false
    });

    for (const page of data.pages || []) {
      const rel = (args.pagesPrefix || '') + (page.url || '');
      const url = `http://127.0.0.1:${port}/${rel.replace(/^\/+/, '')}${args.query}`;
      console.log(`Capturing ${page.id} (${url})`);
      await cdp.send('Page.navigate', { url });
      await sleep(args.wait);

      const audit = await cdp.eval(`window.DesignDeliveryKit?.getInstance()?.audit('default') || null`);
      if (audit) {
        if (audit.anchorsMissing?.length) missingAnchors.push(...audit.anchorsMissing.map(m => ({ pageId: page.id, ...m })));
        if (audit.invalidTargets?.length) invalidTargets.push(...audit.invalidTargets.map(m => ({ pageId: page.id, ...m })));
      }

      const seen = new Set();
      const targets = [
        { id: 'default', thumb: page.thumb },
        ...(page.states || []).filter(s => s.id !== 'default' && s.thumb && s.thumb !== page.thumb)
      ];

      for (const st of targets) {
        if (!st.thumb) continue;
        const outPath = resolveThumbOutPath(args, rel, st.thumb);
        if (!outPath) continue; /* 外部绝对地址，无需落盘 */
        if (seen.has(outPath)) continue;
        seen.add(outPath);

        /* 每个状态截图前先回到 default 态复位，避免上一个状态的 DOM 残留串味 */
        if (st.id !== 'default') {
          await runStateHandler(page.id, 'default');
          await sleep(180);
          await runStateHandler(page.id, st.id);
          await sleep(550);
        }

        /* 按状态审计：该状态下的锚点此时才可见，才能真正校验到 */
        if (st.id !== 'default') {
          const stAudit = await cdp.eval(`window.DesignDeliveryKit?.getInstance()?.audit(${JSON.stringify(st.id)}) || null`);
          if (stAudit) {
            const miss = stAudit.anchorsMissing || [];
            if (miss.length) missingAnchors.push(...miss.map(m => ({ pageId: page.id, ...m })));
          }
        }

        await cdp.eval(`(()=>{const h=document.getElementById('ddk-host'); if(h) h.style.display='none';})()`);
        await sleep(60);
        const shot = await cdp.send('Page.captureScreenshot', { format: 'jpeg', quality: 86 });
        fs.mkdirSync(path.dirname(outPath), { recursive: true });
        fs.writeFileSync(outPath, Buffer.from(shot.data, 'base64'));
        await cdp.eval(`(()=>{const h=document.getElementById('ddk-host'); if(h) h.style.display='';})()`);
        thumbsCount++;
        console.log('  saved', path.relative(args.project, outPath) || outPath);
      }
    }
    console.log('\nDone:', JSON.stringify({ thumbsCount, missingAnchors: missingAnchors.length, invalidTargets: invalidTargets.length }));
    if (missingAnchors.length) console.log('Missing anchors:', JSON.stringify(missingAnchors, null, 2));
    if (invalidTargets.length) console.log('Invalid targets:', JSON.stringify(invalidTargets, null, 2));
  } finally {
    if (cdp) cdp.close();
    chrome.kill('SIGKILL');
    server.close();
    try { fs.rmSync(userDataDir, { recursive: true, force: true }); } catch {}
  }
}

main();
