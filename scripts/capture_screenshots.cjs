const cp = require('child_process');
const http = require('http');
const fs = require('fs');
const path = require('path');

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const outDir = path.resolve('screenshots');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getJson(url) {
  return new Promise((resolve, reject) => {
    http.get(url, (res) => {
      let data = '';
      res.on('data', (d) => (data += d));
      res.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (e) {
          reject(new Error(`Failed to parse JSON from ${url}: ${data.substring(0, 100)}`));
        }
      });
    }).on('error', reject);
  });
}

async function run() {
  console.log('Launching headless Chrome with CDP...');
  const proc = cp.spawn(chromePath, [
    '--headless=new',
    '--remote-debugging-port=9222',
    '--disable-gpu',
    '--disable-extensions',
    '--no-first-run',
    '--no-default-browser-check',
    'about:blank',
  ]);

  let pages = null;
  for (let i = 0; i < 20; i++) {
    await wait(500);
    try {
      const list = await getJson('http://127.0.0.1:9222/json/list');
      const page = list.find((p) => p.type === 'page');
      if (page) {
        pages = page;
        break;
      }
    } catch {
      // retry
    }
  }

  if (!pages) {
    console.error('Failed to find open page in Chrome CDP');
    proc.kill();
    process.exit(1);
  }

  const wsUrl = pages.webSocketDebuggerUrl;
  console.log('Connecting to page WebSocket:', wsUrl);

  const ws = new WebSocket(wsUrl);

  let idCounter = 1;
  const pending = new Map();

  function sendCommand(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = idCounter++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  }

  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) {
        reject(new Error(msg.error.message));
      } else {
        resolve(msg.result);
      }
    }
  };

  await new Promise((resolve) => (ws.onopen = resolve));
  console.log('WebSocket connected. Initializing Page & Emulation domains...');

  await sendCommand('Page.enable');

  const targets = [
    {
      name: '01_chapter2_before_c3.png',
      url: 'http://localhost:4173/#/c2',
      width: 1920,
      height: 1080,
    },
    {
      name: '02_chapter3_slide1.png',
      url: 'http://localhost:4173/#/c3',
      width: 1920,
      height: 1080,
    },
    {
      name: '03_chapter3_slide2.png',
      url: 'http://localhost:4173/#/c3?slide=2',
      width: 1920,
      height: 1080,
    },
    {
      name: '04_chapter3_slide3.png',
      url: 'http://localhost:4173/#/c3?slide=3',
      width: 1920,
      height: 1080,
    },
    {
      name: '05_chapter4_after_c3.png',
      url: 'http://localhost:4173/#/c4',
      width: 1920,
      height: 1080,
    },
    {
      name: '06_chapter3_slide1_1366x768.png',
      url: 'http://localhost:4173/#/c3',
      width: 1366,
      height: 768,
    },
    {
      name: '07_chapter3_slide2_1366x768.png',
      url: 'http://localhost:4173/#/c3?slide=2',
      width: 1366,
      height: 768,
    },
    {
      name: '08_chapter3_slide3_1366x768.png',
      url: 'http://localhost:4173/#/c3?slide=3',
      width: 1366,
      height: 768,
    },
    {
      name: '09_chapter3_slide1_mobile_390x844.png',
      url: 'http://localhost:4173/#/c3',
      width: 390,
      height: 844,
    },
    {
      name: '10_chapter3_slide3_mobile_390x844.png',
      url: 'http://localhost:4173/#/c3?slide=3',
      width: 390,
      height: 844,
    },
  ];

  for (const t of targets) {
    console.log(`Setting viewport ${t.width}x${t.height} for ${t.name}...`);
    await sendCommand('Emulation.setDeviceMetricsOverride', {
      width: t.width,
      height: t.height,
      deviceScaleFactor: 1,
      mobile: t.width < 500,
    });

    console.log(`Navigating to ${t.url}...`);
    await sendCommand('Page.navigate', { url: t.url });
    // Wait for animations and fonts to settle
    await wait(2200);

    console.log(`Capturing screenshot for ${t.name}...`);
    const result = await sendCommand('Page.captureScreenshot', {
      format: 'png',
      fromSurface: true,
    });

    const filePath = path.join(outDir, t.name);
    fs.writeFileSync(filePath, Buffer.from(result.data, 'base64'));
    console.log(`Saved screenshot: ${filePath} (${fs.statSync(filePath).size} bytes)`);
  }

  ws.close();
  proc.kill();
  console.log('All screenshots captured successfully!');
}

run().catch((err) => {
  console.error('Screenshot capture failed:', err);
  process.exit(1);
});
