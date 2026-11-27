// bake-sheshnag-maps.mjs — Deterministic 1080x1920 MapLibre GL + Esri World Imagery map baker for HyperFrames.
// Uses local Chrome headless via CDP + Node 24 WebSocket + ffmpeg (modeled on HyperFrames scripts/bake-basemap.mjs).
import { execSync, spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const VIDEO_DIR = path.join(ROOT, "assets", "video");
const TEMP_BASE = "/tmp/sheshnag_map_bake";
const CDP_PORT = 9243;

fs.mkdirSync(VIDEO_DIR, { recursive: true });
fs.mkdirSync(TEMP_BASE, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const JOBS = [
  {
    name: "map-sheshnag-zoom",
    projection: "mercator",
    from: [75.15, 34.03],
    center: [75.502, 34.072],
    zStart: 8.6,
    zEnd: 13.0,
    pitchStart: 0,
    pitchEnd: 24,
    bearingStart: 0,
    bearingEnd: -10,
    pan: 0.34,
    hold: 0.46,
    dur: 13.0,
    fps: 30,
    points: {
      sheshnag: [75.4967, 34.0936],
      outlet: [75.4795, 34.0885],
      track: [75.491, 34.0865],
      cirque: [75.505, 34.111],
    },
    polyline: [],
  },
  {
    name: "map-lidder-watershed",
    projection: "mercator",
    from: [75.4967, 34.0936],
    center: [75.335, 33.758],
    zStart: 12.2,
    zEnd: 10.0,
    pitchStart: 24,
    pitchEnd: 10,
    bearingStart: -10,
    bearingEnd: -4,
    pan: 0.36,
    hold: 0.42,
    dur: 15.5,
    fps: 30,
    points: {
      sheshnag: [75.4967, 34.0936],
      chandanwari: [75.4508, 34.0697],
      pahalgam: [75.315, 34.0161],
      overaAru: [75.235, 34.065],
      ashmuqam: [75.274, 33.864],
      anantnag: [75.1489, 33.7311],
      bijbehara: [75.1028, 33.7942],
    },
    polyline: [
      [75.4967, 34.0936],
      [75.475, 34.085],
      [75.4508, 34.0697],
      [75.395, 34.048],
      [75.355, 34.028],
      [75.315, 34.0161],
      [75.298, 33.965],
      [75.285, 33.915],
      [75.274, 33.864],
      [75.235, 33.82],
      [75.185, 33.775],
      [75.1489, 33.7311],
      [75.1028, 33.7942],
    ],
  },
];

function buildHtml(job) {
  const tiles =
    "https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless-2024_3857/default/g/{z}/{y}/{x}.jpg";
  return `<!doctype html><html><head>
<link href="https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.0/dist/maplibre-gl.css" rel="stylesheet">
<script src="https://cdn.jsdelivr.net/npm/maplibre-gl@5.24.0/dist/maplibre-gl.js"></script>
<style>*{margin:0}html,body{width:1080px;height:1920px;overflow:hidden;background:#0a1419}#map{position:absolute;inset:0;width:1080px;height:1920px}.maplibregl-control-container{display:none!important}</style>
</head><body><div id="map"></div><script>
const JOB = ${JSON.stringify(job)};
const map = new maplibregl.Map({
  container: "map",
  style: {
    version: 8,
    projection: { type: "mercator" },
    sources: { s: { type: "raster", tiles: [${JSON.stringify(tiles)}], tileSize: 256, maxzoom: 16 } },
    layers: [{ id: "bg", type: "background", paint: { "background-color": "#0a1419" } }, { id: "s", type: "raster", source: "s" }],
  },
  center: JOB.from,
  zoom: JOB.zStart,
  pitch: JOB.pitchStart,
  bearing: JOB.bearingStart,
  interactive: false,
  attributionControl: false,
  fadeDuration: 0,
  preserveDrawingBuffer: true,
  maxTileCacheSize: 6000,
  canvasContextAttributes: { alpha: false, preserveDrawingBuffer: true },
});
function ease(x){ return x < 0.5 ? 4*x*x*x : 1 - Math.pow(-2*x+2,3)/2; }
function sine(x){ return -(Math.cos(Math.PI*x)-1)/2; }
function seg(p,a,b){ return b <= a ? 1 : Math.min(1, Math.max(0, (p-a)/(b-a))); }
function camAt(p) {
  const s = sine(seg(p, 0, JOB.pan));
  const t = ease(seg(p, JOB.pan / 2, JOB.hold));
  return {
    center: [
      JOB.from[0] + (JOB.center[0] - JOB.from[0]) * s,
      JOB.from[1] + (JOB.center[1] - JOB.from[1]) * s,
    ],
    zoom: JOB.zStart + (JOB.zEnd - JOB.zStart) * t,
    pitch: JOB.pitchStart + (JOB.pitchEnd - JOB.pitchStart) * t,
    bearing: JOB.bearingStart + (JOB.bearingEnd - JOB.bearingStart) * t,
  };
}
window.__ready = new Promise((res) => map.on("load", () => res(true)));
window.__setCam = (p) => {
  map.jumpTo(camAt(p));
  return true;
};
window.__waitIdle = (ms) => new Promise((res) => {
  const t0 = performance.now();
  (function poll() {
    if (map.loaded() && map.areTilesLoaded()) {
      map.triggerRepaint();
      requestAnimationFrame(() => requestAnimationFrame(() => res(false)));
      return;
    }
    if (performance.now() - t0 > (ms || 12000)) {
      res(!map.areTilesLoaded());
      return;
    }
    setTimeout(poll, 40);
  })();
});
window.__project = () => {
  const points = {};
  for (const [k, lnglat] of Object.entries(JOB.points)) {
    const pt = map.project(lnglat);
    points[k] = { x: +pt.x.toFixed(1), y: +pt.y.toFixed(1), lng: lnglat[0], lat: lnglat[1] };
  }
  const polyline = JOB.polyline.map((lnglat) => {
    const pt = map.project(lnglat);
    return { x: +pt.x.toFixed(1), y: +pt.y.toFixed(1) };
  });
  return { points, polyline };
};
</script></body></html>`;
}

// Ensure port 9243 free
try {
  const busy = execSync(`ss -ltn | grep -q ':${CDP_PORT}\\s' && echo 1 || echo 0`, { encoding: "utf8" }).trim();
  if (busy === "1") throw new Error(`Port ${CDP_PORT} is already in use`);
} catch (err) {
  if (err.message.includes("already in use")) throw err;
}

const chromeDir = path.join(TEMP_BASE, `chrome-${process.pid}`);
fs.mkdirSync(chromeDir, { recursive: true });

const chrome = spawn(
  "/bin/google-chrome",
  [
    "--headless=new",
    "--no-sandbox",
    "--hide-scrollbars",
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
    "--enable-webgl",
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${chromeDir}`,
    "about:blank",
  ],
  { detached: true, stdio: "ignore" },
);

function cleanupChrome() {
  try {
    process.kill(-chrome.pid, "SIGTERM");
  } catch {
    try {
      chrome.kill("SIGTERM");
    } catch {
      /* ignore */
    }
  }
  fs.rmSync(chromeDir, { recursive: true, force: true });
}
process.on("exit", cleanupChrome);
process.on("SIGINT", () => {
  cleanupChrome();
  process.exit(1);
});

for (let i = 0; i < 40; i++) {
  try {
    const res = await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`);
    if (res.ok) break;
  } catch {
    /* retry */
  }
  await sleep(250);
}

const targets = await (await fetch(`http://127.0.0.1:${CDP_PORT}/json/list`)).json();
const pageTarget = targets.find((t) => t.type === "page") ?? targets[0];
const ws = new WebSocket(pageTarget.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.onopen = res;
  ws.onerror = rej;
});

let nextId = 1;
const pending = new Map();
const loadWaiters = [];
ws.onmessage = (evt) => {
  const m = JSON.parse(evt.data);
  if (m.id && pending.has(m.id)) {
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    if (m.error) rej(new Error(m.error.message));
    else res(m.result);
    return;
  }
  if (m.method === "Page.loadEventFired") {
    while (loadWaiters.length) loadWaiters.shift()();
  }
};
const send = (method, params = {}) =>
  new Promise((res, rej) => {
    const id = nextId++;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
const evalJs = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails));
  return r.result?.value;
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width: 1080,
  height: 1920,
  deviceScaleFactor: 1,
  mobile: false,
});

const argFilter = process.argv[2];

for (const job of JOBS) {
  if (argFilter && job.name !== argFilter) continue;
  const framesDir = path.join(TEMP_BASE, `frames-${job.name}`);
  fs.rmSync(framesDir, { recursive: true, force: true });
  fs.mkdirSync(framesDir, { recursive: true });

  const htmlPath = path.join(TEMP_BASE, `${job.name}.html`);
  fs.writeFileSync(htmlPath, buildHtml(job));

  const loaded = new Promise((r) => loadWaiters.push(r));
  await send("Page.navigate", { url: `file://${htmlPath}` });
  await Promise.race([loaded, sleep(8000)]);
  await evalJs("window.__ready");

  const N = Math.round(job.dur * job.fps);
  let heldBuf = null;
  let coords = null;
  let timeouts = 0;
  const t0 = Date.now();

  console.log(`[${job.name}] baking ${N} frames (hold@p=${job.hold})...`);
  for (let i = 0; i < N; i++) {
    const p = N === 1 ? 1 : i / (N - 1);
    const frameFile = path.join(framesDir, `f${String(i).padStart(4, "0")}.png`);
    if (p >= job.hold && heldBuf) {
      fs.writeFileSync(frameFile, heldBuf);
      continue;
    }
    await evalJs(`window.__setCam(${p})`);
    const timedOut = await evalJs(`window.__waitIdle(12000)`);
    if (timedOut) {
      timeouts++;
      console.warn(`[${job.name}] tile timeout at frame ${i}`);
    }
    const shot = await send("Page.captureScreenshot", {
      format: "png",
      clip: { x: 0, y: 0, width: 1080, height: 1920, scale: 1 },
    });
    const buf = Buffer.from(shot.data, "base64");
    fs.writeFileSync(frameFile, buf);
    if (p >= job.hold && !heldBuf) {
      heldBuf = buf;
      coords = await evalJs("window.__project()");
    }
    if (i % 30 === 0 || i === N - 1) {
      const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
      console.log(`  [${job.name}] frame ${i + 1}/${N} (${elapsed}s)`);
    }
  }
  if (!coords) coords = await evalJs("window.__project()");

  // Save sample stills (start + held) before encoding
  fs.copyFileSync(path.join(framesDir, "f0000.png"), `/tmp/${job.name}_start.png`);
  const holdIdx = Math.min(N - 1, Math.ceil(job.hold * (N - 1)));
  fs.copyFileSync(path.join(framesDir, `f${String(holdIdx).padStart(4, "0")}.png`), `/tmp/${job.name}_held.png`);

  const mp4Out = path.join(VIDEO_DIR, `${job.name}.mp4`);
  const enc = spawnSync(
    "ffmpeg",
    [
      "-y",
      "-framerate",
      String(job.fps),
      "-i",
      path.join(framesDir, "f%04d.png"),
      "-c:v",
      "libx264",
      "-pix_fmt",
      "yuv420p",
      "-g",
      "1",
      "-crf",
      "16",
      "-movflags",
      "+faststart",
      mp4Out,
    ],
    { stdio: "inherit" },
  );
  if (enc.status !== 0) throw new Error(`ffmpeg failed for ${job.name}`);

  fs.writeFileSync(path.join(VIDEO_DIR, `${job.name}-coords.json`), JSON.stringify(coords, null, 2));
  console.log(`[${job.name}] DONE timeouts=${timeouts} coords=${JSON.stringify(coords.points)}`);
  fs.rmSync(framesDir, { recursive: true, force: true });
}

ws.close();
cleanupChrome();
