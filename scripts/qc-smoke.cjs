#!/usr/bin/env node
'use strict';

// Node 22+ and installed Chrome; uses the existing dist/ build, never runs npm.
//   node scripts/qc-smoke.cjs
//   node scripts/qc-smoke.cjs --viewport 390x844 --headed
// Set CHROME_PATH to override Chrome discovery. See --help for options.

const assert = require('node:assert/strict');
const { spawn } = require('node:child_process');
const fs = require('node:fs/promises');
const { createReadStream } = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { setTimeout: delay } = require('node:timers/promises');

const DIST = path.resolve(__dirname, '../dist');
const VIEWPORTS = ['1920x1080', '1366x768', '390x844'];
const ROUTES = [
  ['/cover', 'h1', 'Phong trào giải phóng dân tộc 1939–1945'],
  ['/hook', 'h2', 'Đuổi hình bắt chữ'],
  ['/timeline', 'h2', '1939 → 1945: Từ chuyển hướng đến Độc lập'],
  ['/c1', 'h2', 'Bối cảnh thế giới (1939–1940)'],
  ['/c1?slide=2', 'h2', 'Việt Nam: “Một cổ hai tròng” Pháp – Nhật'],
  ['/c1?slide=3', 'h2', 'Tại sao phải chuyển hướng chiến lược?'],
  ['/c1?slide=4', 'h2', 'Hội nghị Trung ương VI (11/1939)'],
  ['/c1?slide=5', 'h2', 'Hội nghị Trung ương VII (11/1940)'],
  ['/c2', '#chapter-2-cue-heading', 'Từ chuyển hướng đến Hội nghị Trung ương VIII', 'Bối cảnh'],
  ['/c2?slide=2', '#chapter-2-cue-heading', 'Sáu quyết định của Hội nghị Trung ương VIII', 'Quyết định'],
  ['/c2?slide=3', '#chapter-2-cue-heading', 'Sự ra đời của Mặt trận Việt Minh', 'Việt Minh'],
  ['/c2?slide=4', '#chapter-2-cue-heading', 'Ý nghĩa và chuyển tiếp', 'Ý nghĩa'],
  ['/c3', 'h2', 'Các cuộc khởi nghĩa tiêu biểu (1940–1941)'],
  ['/c3?slide=2', 'h2', 'Chuẩn bị ba loại lực lượng và điều kiện'],
  ['/c3?slide=3', 'h2', 'Thành lập Đội Việt Nam Tuyên truyền Giải phóng quân'],
  ['/c4', 'h2', 'Cao trào kháng Nhật cứu nước'],
  ['/c4?slide=2', 'h2', 'Vì sao chưa tổng khởi nghĩa?'],
  ['/c4?slide=3', 'h2', 'Lực lượng và căn cứ địa'],
  ['/c5', 'h2', 'Tổng khởi nghĩa Tháng Tám'],
  ['/c5?slide=1', 'h2', 'Thời cơ ngàn năm có một'],
  ['/c5?slide=2', 'h2', 'Quyết định tại Tân Trào'],
  ['/c5?slide=3', 'h2', 'Nhân dân giành chính quyền'],
  ['/c5?slide=3&event=independence', 'h2', 'Tuyên ngôn Độc lập'],
  ['/c6', 'h2', 'Nguyên nhân và ý nghĩa'],
  ['/c6?slide=2', 'h2', 'Bài học kinh nghiệm'],
  ['/c6?slide=3', 'h2', 'Liên hệ thực tiễn'],
  ['/game', 'h2', 'Giải Ô Chữ Lịch Sử (1939–1945)'],
  ['/ai', 'h2', 'AI Usage, Kiểm chứng & Nguồn tư liệu'],
  ['/end', 'h2', 'Cảm ơn Thầy/Cô và các bạn đã lắng nghe'],
];
const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.avif': 'image/avif',
  '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff': 'font/woff', '.woff2': 'font/woff2',
};

async function until(description, probe, timeout = 5_000) {
  const deadline = Date.now() + timeout;
  do {
    const result = await probe();
    if (result) return result;
    await delay(50);
  } while (Date.now() < deadline);
  throw new Error(`Timed out waiting for ${description}`);
}

async function serveDist() {
  await fs.access(path.join(DIST, 'index.html')).catch(() => {
    throw new Error(`Build missing: ${path.join(DIST, 'index.html')}. Build the app first.`);
  });
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = path.resolve(DIST, `.${pathname === '/' ? '/index.html' : pathname}`);
      if (!file.startsWith(`${DIST}${path.sep}`) || !['GET', 'HEAD'].includes(req.method)) {
        res.writeHead(400).end();
        return;
      }
      const stat = await fs.stat(file);
      if (!stat.isFile()) throw new Error('Not a file');
      res.writeHead(200, {
        'Content-Type': MIME[path.extname(file).toLowerCase()] ?? 'application/octet-stream',
        'Content-Length': stat.size,
      });
      if (req.method === 'HEAD') res.end();
      else createReadStream(file).on('error', () => res.destroy()).pipe(res);
    } catch {
      if (!res.headersSent) res.writeHead(404);
      res.end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { server, url: `http://127.0.0.1:${server.address().port}/` };
}

async function chromeExecutable() {
  const env = process.env;
  const candidates = env.CHROME_PATH ? [env.CHROME_PATH] : [
    ...[env.ProgramFiles, env['ProgramFiles(x86)'], env.LOCALAPPDATA].filter(Boolean)
      .map((root) => path.join(root, 'Google', 'Chrome', 'Application', 'chrome.exe')),
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    ...((env.PATH ?? '').split(path.delimiter).filter(Boolean).flatMap((dir) =>
      (process.platform === 'win32' ? ['chrome.exe'] : ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'])
        .map((name) => path.join(dir, name)))),
  ];
  for (const candidate of candidates) {
    try { await fs.access(candidate); return candidate; } catch { /* try next */ }
  }
  throw new Error('Chrome not found. Set CHROME_PATH to the Chrome executable.');
}

async function connectCDP(url) {
  const ws = new WebSocket(url);
  const pending = new Map();
  const events = new Map();
  let sequence = 0;
  const closePending = () => {
    for (const entry of pending.values()) entry.reject(new Error('Chrome CDP disconnected'));
    pending.clear();
  };
  ws.addEventListener('close', closePending);
  ws.addEventListener('error', closePending);
  ws.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.method) events.get(message.method)?.(message.params);
    const entry = pending.get(message.id);
    if (!entry) return;
    pending.delete(message.id);
    if (message.error) entry.reject(new Error(`${entry.method}: ${message.error.message}`));
    else entry.resolve(message.result);
  });
  try {
    await until('Chrome CDP connection', () => {
      if (ws.readyState === WebSocket.CLOSED) throw new Error('Chrome refused the CDP connection');
      return ws.readyState === WebSocket.OPEN;
    });
  } catch (error) {
    ws.close();
    throw error;
  }

  function send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = ++sequence;
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`${method}: Chrome did not respond`));
      }, 8_000);
      const settle = (callback) => (value) => { clearTimeout(timer); callback(value); };
      pending.set(id, { method, resolve: settle(resolve), reject: settle(reject) });
      try { ws.send(JSON.stringify({ id, method, params })); }
      catch (error) { pending.delete(id); settle(reject)(error); }
    });
  }

  return {
    send, on: (event, listener) => events.set(event, listener), close: () => ws.close(),
    async evaluate(fn, ...args) {
      const { result, exceptionDetails } = await send('Runtime.evaluate', {
        expression: `(${fn})(${args.map((arg) => JSON.stringify(arg)).join(',')})`,
        returnByValue: true, awaitPromise: true,
        // Fullscreen must get activation from CDP mouse input, not Runtime.evaluate.
        userGesture: false,
      });
      if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
      return result.value;
    },
  };
}

// Functions passed to evaluate run in the page and must be self-contained.
function routeState(selector, expected, topic) {
  const normalize = (text) => text.replace(/\s+/g, ' ').trim().toLowerCase();
  const main = document.querySelector('main');
  const headings = [...(main?.querySelectorAll(selector) ?? [])];
  // innerText preserves separators around block children (such as the cover date).
  const heading = headings.find((node) => normalize(node.innerText) === normalize(expected));
  const pressed = main?.querySelector('[aria-label="Mạch trình bày phần 02"] [aria-pressed="true"]');
  let visible = Boolean(heading?.getClientRects().length);
  for (let node = heading; node && visible; node = node.parentElement) {
    const style = getComputedStyle(node);
    visible = style.visibility === 'visible' && Number(style.opacity) >= 0.99;
  }
  return {
    hash: location.hash, headings: headings.map((node) => node.innerText.replace(/\s+/g, ' ').trim()),
    pressed: pressed?.textContent.trim(), ready: visible && (!topic || pressed?.textContent.trim() === topic),
  };
}

async function expectRoute(cdp, [hash, selector, text, topic = null]) {
  let state;
  try {
    await until(`#${hash} "${text}"`, async () => {
      try {
        state = await cdp.evaluate(routeState, selector, text, topic);
      } catch (error) {
        if (/context (was destroyed|with specified id)|cannot find (?:default|execution) context|target navigated/i.test(error.message)) return false;
        throw error;
      }
      return state.hash === `#${hash}` && state.ready;
    });
  } catch (error) {
    throw new Error(`${error.message}; observed ${JSON.stringify(state)}`);
  }
}

async function click(cdp, selector, text = null) {
  const point = await until(`clickable ${text ?? selector}`, () => cdp.evaluate((query, label) => {
    const button = [...document.querySelectorAll(query)].find((node) =>
      !node.disabled && node.getClientRects().length &&
      (!label || node.textContent.replace(/\s+/g, ' ').trim() === label));
    if (!button) return null;
    // scrollIntoView also scrolls overflow:hidden programmatically. Don't let that
    // make an unreachable control look usable to the smoke test.
    const locked = [];
    for (let node = button.parentElement; node && node !== document.scrollingElement; node = node.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(node);
      locked.push([node, /hidden|clip/.test(overflowX) && node.scrollLeft,
        /hidden|clip/.test(overflowY) && node.scrollTop]);
    }
    button.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    let inaccessible = false;
    for (const [node, x, y] of locked) {
      if (x !== false && x !== node.scrollLeft) { node.scrollLeft = x; inaccessible = true; }
      if (y !== false && y !== node.scrollTop) { node.scrollTop = y; inaccessible = true; }
    }
    if (inaccessible) return null;
    const rect = button.getBoundingClientRect();
    const x = (rect.left + rect.right) / 2;
    const y = (rect.top + rect.bottom) / 2;
    return button.contains(document.elementFromPoint(x, y)) ? { x, y } : null;
  }, selector, text));
  await cdp.send('Input.dispatchMouseEvent', { type: 'mousePressed', ...point, button: 'left', clickCount: 1 });
  await cdp.send('Input.dispatchMouseEvent', { type: 'mouseReleased', ...point, button: 'left', clickCount: 1 });
}

async function pressKey(cdp, name = 'ArrowRight', code = 39) {
  const key = { key: name, code: name, windowsVirtualKeyCode: code };
  await cdp.send('Input.dispatchKeyEvent', { ...key, type: 'rawKeyDown' });
  await cdp.send('Input.dispatchKeyEvent', { ...key, type: 'keyUp' });
}

function imageState() {
  const displayed = (el) => el.checkVisibility({ visibilityProperty: true, opacityProperty: true });
  const images = [...document.querySelectorAll('main img')].filter(displayed);
  const label = (img) => `${img.alt || '(no alt)'} [${img.currentSrc || img.getAttribute('src') || 'no src'}]`;
  const pending = images.filter((img) => !img.complete).map(label);
  const broken = images.filter((img) => img.complete && !img.naturalWidth).map(label);
  // PhotoViewer replaces a failed <img> with a visible fallback, so a DOM image count alone misses it.
  for (const text of document.querySelectorAll('main p')) {
    if (text.textContent.trim() === 'Không tải được tệp ảnh cục bộ.' && displayed(text)) {
      broken.push(`PhotoViewer fallback (${text.closest('figure')?.querySelector('figcaption')?.textContent.trim()
        ?? text.parentElement.querySelector('a')?.href ?? 'image unavailable'})`);
    }
  }
  return { count: images.length, pending, broken };
}

function auditLayout(mobile) {
  const viewport = document.documentElement;
  const scrolling = document.scrollingElement;
  const stage = document.querySelector('main');
  const tolerance = 4;
  const findings = new Map();
  const scrollports = new Set();
  const styles = new Map();
  const geometry = new Map();
  const css = (el) => {
    if (!styles.has(el)) styles.set(el, getComputedStyle(el));
    return styles.get(el);
  };
  const containerGeometry = (el) => {
    if (!geometry.has(el)) {
      const rect = el.getBoundingClientRect();
      const sx = el.offsetWidth ? rect.width / el.offsetWidth : 1;
      const sy = el.offsetHeight ? rect.height / el.offsetHeight : 1;
      geometry.set(el, [
        [rect.left + el.clientLeft * sx, el.clientWidth * sx, el.scrollLeft * sx, (el.scrollWidth - el.clientWidth) * sx],
        [rect.top + el.clientTop * sy, el.clientHeight * sy, el.scrollTop * sy, (el.scrollHeight - el.clientHeight) * sy],
      ]);
    }
    return geometry.get(el);
  };
  const name = (el) => `${el.localName}${el.id ? `#${el.id}` : ''}${el.getAttribute('aria-label')
    ? `[${el.getAttribute('aria-label')}]` : ''}${el.classList[0] ? `.${el.classList[0]}` : ''}`;
  const bounds = [[0, viewport.clientWidth], [0, mobile ? scrolling.scrollHeight : viewport.clientHeight]];
  const record = (axis, container, item, overshoot) => {
    const id = `${axis}:${container}:${item}`;
    if (!findings.has(id) || findings.get(id).px < overshoot) {
      findings.set(id, { axis: axis ? 'y' : 'x', container, item, px: Math.round(overshoot * 10) / 10 });
    }
  };

  function measure(element, rect, label, content = false) {
    if (rect.width <= 1 || rect.height <= 1) return;
    for (const [axis, edges] of [[0, [rect.left, rect.right]], [1, [rect.top, rect.bottom]]]) {
      let [first, last] = edges;
      let clipped = false;
      for (let node = content ? element : element.parentElement; node && node !== scrolling; node = node.parentElement) {
        const style = css(node);
        const mode = axis ? style.overflowY : style.overflowX;
        if (mode === 'visible') continue;
        // Intentional line-clamp/single-line ellipsis aren't layout breakage.
        if (content && ((style.webkitLineClamp && style.webkitLineClamp !== 'none') ||
          (!axis && style.textOverflow === 'ellipsis'))) {
          clipped = true;
          break;
        }
        const [start, size, offset, range] = containerGeometry(node)[axis];
        const end = start + size;
        const scrollable = (mode === 'auto' || mode === 'scroll') && range > 1;
        const overshoot = Math.max(start - (scrollable ? offset : 0) - first,
          last - end - (scrollable ? range - offset : 0));
        if (overshoot > tolerance) {
          record(axis, `${name(node)} (overflow:${mode})`, label, overshoot);
          clipped = true;
          break;
        }
        if (scrollable) {
          // Check reachability over the whole user-scrollable range. Project the
          // target into that scrollport before testing the outer clip chain.
          scrollports.add(`${axis}:${name(node)}`);
          const shift = first < start ? start - first : last > end ? end - last : 0;
          first = Math.max(start, first + shift);
          last = Math.min(end, last + shift);
        }
      }
      if (!clipped) {
        const [min, max] = bounds[axis];
        const overshoot = Math.max(min - first, last - max);
        if (overshoot > tolerance) record(axis, mobile && axis ? 'document extent' : 'viewport', label, overshoot);
      }
    }
  }

  let items = 0;
  for (const root of [document.querySelector('#root > div > header'), stage, document.querySelector('footer')].filter(Boolean)) {
    for (const el of root.querySelectorAll('img, button, [role="button"], a, input, select, textarea')) {
      if (!el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      const rect = el.getBoundingClientRect();
      const label = el.getAttribute('aria-label') || el.alt || el.textContent.trim() || name(el);
      if ((rect.width <= 1 || rect.height <= 1) && el.localName === 'img' && label) {
        record(rect.height <= 1 ? 1 : 0, 'collapsed image box', label.slice(0, 100), 0);
      }
      measure(el, rect, `${el.localName}: ${label.replace(/\s+/g, ' ').slice(0, 100)}`);
      items += 1;
    }
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    for (let text = walker.nextNode(); text; text = walker.nextNode()) {
      const label = text.textContent.trim().replace(/\s+/g, ' ').slice(0, 100);
      const el = text.parentElement;
      if (!label || el.closest('svg, script, style, [aria-hidden="true"], .sr-only') ||
        !el.checkVisibility({ visibilityProperty: true, opacityProperty: true })) continue;
      // Avoid trailing/leading markup whitespace in Range bounds.
      range.setStart(text, text.textContent.search(/\S/));
      range.setEnd(text, text.textContent.trimEnd().length);
      for (const rect of range.getClientRects()) measure(el, rect, label, true);
      items += 1;
    }
  }
  const stageRect = stage.getBoundingClientRect();
  const canvas = stage.firstElementChild;
  const scale = canvas?.offsetWidth ? canvas.getBoundingClientRect().width / canvas.offsetWidth : 1;
  return {
    w: innerWidth, h: innerHeight, docW: scrolling.scrollWidth, docH: scrolling.scrollHeight,
    stage: `${Math.round(stageRect.width)}x${Math.round(stageRect.height)}`,
    scale: Number(scale.toFixed(3)), items, scrollports: scrollports.size,
    count: findings.size, examples: [...findings.values()].sort((a, b) => b.px - a.px).slice(0, 5),
  };
}

async function inspect(cdp, hash, width, height, mobile, fail) {
  await cdp.evaluate(async () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    await document.fonts.ready;
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  let images;
  try {
    await until('displayed image loads', async () => {
      images = await cdp.evaluate(imageState);
      return !images.pending.length;
    });
  } catch (error) {
    fail(`${hash}: ${error.message}`);
  }
  for (const image of [...(images?.broken ?? []), ...(images?.pending ?? [])]) fail(`${hash}: broken/pending image ${image}`);
  const layout = await cdp.evaluate(auditLayout, mobile);
  if (layout.w !== width || layout.h !== height) fail(`${hash}: actual viewport ${layout.w}x${layout.h}, expected ${width}x${height}`);
  if (layout.count) {
    fail(`${hash}: ${layout.count} clipping finding(s): ${layout.examples.map(({ axis, container, item, px }) =>
      `${axis} ${px}px at ${container}: "${item}"`).join(' | ')}`);
  }
  console.log(`  ${hash.padEnd(30)} stage=${layout.stage} scale=${layout.scale} doc=${layout.docW}x${layout.docH}` +
    ` items=${layout.items} scrollports=${layout.scrollports} images=${images?.count ?? '?'} clip=${layout.count}`);
}

async function runViewport(cdp, url, viewport) {
  const [width, height] = viewport.split('x').map(Number);
  const mobile = width === 390;
  const failures = [];
  const fail = (message) => { failures.push(message); console.error(`  FAIL ${viewport}: ${message}`); };
  const check = async (label, run) => {
    try { await run(); console.log(`  OK ${label}`); } catch (error) { fail(`${label}: ${error.message}`); }
  };
  async function navigate(target) {
    const nav = await cdp.send('Page.navigate', { url: target });
    if (nav.errorText) throw new Error(`${target}: ${nav.errorText}`);
  }
  async function direct(route) {
    const nav = await cdp.send('Page.navigate', { url: `${url}?qc=${Date.now()}#${route[0]}` });
    if (nav.errorText) throw new Error(nav.errorText);
    await expectRoute(cdp, route);
  }
  async function history(offset, route) {
    const { entries, currentIndex } = await cdp.send('Page.getNavigationHistory');
    const entry = entries[currentIndex + offset];
    assert.equal(entry && new URL(entry.url).hash, `#${route[0]}`, 'actual browser history entry hash');
    await cdp.send('Page.navigateToHistoryEntry', { entryId: entry.id });
    await expectRoute(cdp, route);
  }

  console.log(`\n${viewport}${mobile ? ' (mobile emulation)' : ''}`);
  await cdp.send('Emulation.setDeviceMetricsOverride', {
    width, height, screenWidth: width, screenHeight: height, deviceScaleFactor: 1, mobile,
  });
  await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: mobile });
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  // A fresh document for each viewport.
  await navigate('about:blank');
  await navigate(`${url}#/cover`);
  let reached = 0;
  let advanced = 0;
  for (const [index, route] of ROUTES.entries()) {
    const [hash] = route;
    try {
      if (hash === '/hook') await click(cdp, 'main button', 'Bắt đầu thuyết trình');
      else if (hash === '/timeline') await click(cdp, 'main button', 'Vào bài thuyết trình (Timeline)');
      else if (hash === '/c5?slide=3&event=independence') {
        await click(cdp, 'main nav[aria-label="Chọn slide trong Chapter 5"] > button');
      }
      else if (index > 0 && index % 2 === 0) await click(cdp, 'footer button[aria-label="Màn hình tiếp theo"]');
      else if (index > 0) await pressKey(cdp);
      await expectRoute(cdp, route);
      if (index > 0) advanced += 1;
    } catch (error) {
      fail(`presentation → #${hash}: ${error.message}`);
      try { await direct(route); } catch (recovery) {
        fail(`direct-load recovery #${hash}: ${recovery.message}`);
        continue;
      }
    }
    reached += 1;
    try { await inspect(cdp, `#${hash}`, width, height, mobile, fail); }
    catch (error) { fail(`#${hash}: metrics unavailable: ${error.message}`); }

    if (index === 0) await check('fullscreen enters/exits by real click', async () => {
      assert(await cdp.evaluate(() => document.fullscreenEnabled), 'Chrome reports fullscreen disabled');
      await click(cdp, 'header button[aria-label="Toàn màn hình"]');
      await until('actual document fullscreen', () => cdp.evaluate(() => document.fullscreenElement === document.documentElement));
      await click(cdp, 'header button[aria-label="Thoát toàn màn hình"]');
      await until('fullscreen exit', () => cdp.evaluate(() => !document.fullscreenElement));
      await expectRoute(cdp, route);
    });
    if (hash === '/c1') await check('research mode and script tab', async () => {
      const modes = '[aria-label="Chế độ hiển thị"] button';
      try {
        await click(cdp, modes, 'Nghiên cứu');
        await until('C1 research view', () => cdp.evaluate((query) =>
          document.querySelector(`${query}:nth-of-type(2)`)?.getAttribute('aria-pressed') === 'true' &&
          document.querySelector('main')?.textContent.includes('Nghiên cứu chuyên sâu · Chapter 1'), modes));
        await click(cdp, 'main button', 'Phần B: Kịch bản 5 slide');
        await until('C1 research script tab', () => cdp.evaluate(() =>
          document.querySelector('main')?.textContent.includes('00:00–00:50 · Slide 1')));
        assert.equal(await cdp.evaluate(() => location.hash), '#/c1', 'research stays on the current route');
      } finally {
        await click(cdp, modes, 'Chiếu');
        await expectRoute(cdp, route);
      }
    });
    if (hash === '/c1') await check('photo zoom isolates shortcuts and restores focus', async () => {
      const zoom = 'main button[aria-label^="Phóng to ảnh"]';
      await click(cdp, zoom);
      await until('photo modal in Chrome top layer', () => cdp.evaluate(() =>
        Boolean(document.querySelector('dialog:modal')?.contains(document.activeElement))));
      await pressKey(cdp);
      assert.equal(await cdp.evaluate(() => location.hash), '#/c1');
      await pressKey(cdp, 'Escape', 27);
      await until('closed photo modal and restored focus', () => cdp.evaluate((selector) =>
        !document.querySelector('dialog[open]') && Boolean(document.activeElement?.matches(selector)), zoom));
    });
    if (hash === '/c5?slide=3&event=independence' || hash === '/c6?slide=3' || hash === '/end') {
      await check(`browser Back/Forward at #${hash}`, async () => {
        await history(-1, ROUTES[index - 1]);
        await history(1, route);
      });
      // Repair position if a failed history check left us on the previous slide.
      if (await cdp.evaluate(() => location.hash) !== `#${hash}`) {
        try { await direct(route); } catch (error) { fail(`after history: ${error.message}`); }
      }
    }
    if (hash === '/game') await check('game reset dialog opens and cancels', async () => {
      const dialog = ':is(dialog,[role="dialog"])[aria-modal="true"][aria-label="Xác nhận đặt lại trò chơi"]';
      const isVisible = (query) => Boolean(document.querySelector(query)
        ?.checkVisibility({ visibilityProperty: true, opacityProperty: true }));
      await click(cdp, 'main button', 'Reset');
      await until('visible reset dialog', () => cdp.evaluate(isVisible, dialog));
      assert(await cdp.evaluate((query) => document.querySelector(query)?.contains(document.activeElement), dialog),
        'focus moves into the reset dialog');
      await click(cdp, `${dialog} button`, 'Hủy');
      await until('reset dialog dismissal', async () => !await cdp.evaluate(isVisible, dialog));
      assert.equal(await cdp.evaluate(() => document.activeElement?.textContent.trim()), 'Reset',
        'focus returns to the reset trigger');
      await expectRoute(cdp, route);
    });
    if (hash === '/end') await check('End disables the Next button', async () => {
      assert(await cdp.evaluate(() =>
        document.querySelector('footer button[aria-label="Màn hình tiếp theo"]')?.disabled));
    });
  }
  await check('event-only and legacy links open directly on a fresh document', async () => {
    const world = ROUTES.find(([route]) => route === '/c1');
    await direct(['/c1?event=japan', ...world.slice(1)]);
    assert(await cdp.evaluate(() => document.querySelector('main')?.textContent.includes('3/3')),
      'Japan is active on the world timeline');
    const army = ROUTES.find(([route]) => route === '/c3?slide=3');
    await direct(['/c3?event=army', ...army.slice(1)]);
    await direct(ROUTES.find(([route]) => route === '/c5?slide=3&event=independence'));
    await direct(ROUTES.find(([route]) => route === '/c6?slide=3'));
  });
  console.log(`  ${reached}/${ROUTES.length} routes, ${advanced}/${ROUTES.length - 1} normal advances, ${failures.length} failure(s)`);
  return failures.length;
}

async function main() {
  const args = process.argv.slice(2);
  if (args.includes('--help') || args.includes('-h')) {
    console.log(`Usage: node scripts/qc-smoke.cjs [--headed] [--viewport ${VIEWPORTS.join('|')}]\n` +
      'Requires Node 22+, Chrome (or CHROME_PATH), and an existing dist build. Serves dist on an ephemeral loopback port.');
    return;
  }
  const selected = [];
  let headed = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--headed') headed = true;
    else if (args[i] === '--viewport' && VIEWPORTS.includes(args[i + 1])) selected.push(args[++i]);
    else throw new Error(`Invalid argument: ${args[i]} (see --help)`);
  }
  assert.equal(typeof WebSocket, 'function', 'Node 22+ with built-in WebSocket is required');
  const executable = await chromeExecutable();
  const profile = await fs.mkdtemp(path.join(os.tmpdir(), 'vnr202-smoke-'));
  let server;
  let proc;
  let exited;
  let cdp;
  let failures = 0;
  try {
    const served = await serveDist();
    server = served.server;
    console.log(`Serving ${DIST} at ${served.url}`);
    proc = spawn(executable, [
      ...(headed ? [] : ['--headless=new']), '--remote-debugging-port=0', '--remote-debugging-address=127.0.0.1',
      `--user-data-dir=${profile}`, '--window-size=1920,1080', '--no-first-run', '--no-default-browser-check',
      '--disable-extensions', '--disable-background-networking', 'about:blank',
    ], { stdio: ['ignore', 'ignore', 'pipe'] });
    let startupError;
    let stderr = '';
    proc.on('error', (error) => { startupError = error; });
    proc.stderr.on('data', (chunk) => { stderr = (stderr + chunk).slice(-2000); });
    exited = new Promise((resolve) => proc.once('close', resolve));
    const page = await until('Chrome debugger target', async () => {
      if (startupError) throw startupError;
      if (proc.exitCode !== null || proc.signalCode !== null) throw new Error(`Chrome exited: ${stderr.trim()}`);
      try {
        const port = (await fs.readFile(path.join(profile, 'DevToolsActivePort'), 'utf8')).split(/\r?\n/)[0];
        const targets = await fetch(`http://127.0.0.1:${Number(port)}/json/list`, { signal: AbortSignal.timeout(1_000) });
        return (await targets.json()).find(({ type }) => type === 'page');
      } catch { return null; }
    }, 15_000);
    cdp = await connectCDP(page.webSocketDebuggerUrl);
    let uncaught = [];
    cdp.on('Runtime.exceptionThrown', ({ exceptionDetails }) => {
      uncaught.push(exceptionDetails.exception?.description ?? exceptionDetails.text);
    });
    await cdp.send('Runtime.enable');
    await cdp.send('Page.enable');
    await cdp.send('Page.bringToFront');
    for (const viewport of selected.length ? [...new Set(selected)] : VIEWPORTS) {
      uncaught = [];
      try { failures += await runViewport(cdp, served.url, viewport); }
      catch (error) { failures += 1; console.error(`FAIL ${viewport}: ${error.message}`); }
      for (const exception of new Set(uncaught)) {
        failures += 1;
        console.error(`FAIL ${viewport}: browser exception: ${exception}`);
      }
    }
  } finally {
    if (cdp) {
      await cdp.send('Browser.close').catch(() => {});
      cdp.close();
    }
    if (proc && (await Promise.race([exited.then(() => true), delay(1_000, false, { ref: false })])) === false) {
      proc.kill();
      await exited;
    }
    if (server) {
      const closed = new Promise((resolve) => server.close(resolve));
      server.closeAllConnections();
      await closed;
    }
    await fs.rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
  }
  console.log(`\n${failures ? `FAIL: ${failures} total finding(s)` : 'PASS: Chrome smoke checks'}`);
  if (failures) process.exitCode = 1;
}

main().catch((error) => { console.error(`Smoke runner: ${error.message}`); process.exitCode = 1; });
