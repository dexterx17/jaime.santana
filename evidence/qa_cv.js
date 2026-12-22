/* QA probe: CDP-driven checks + screenshots against local server. */
const fs = require("fs");
const BASE = "http://127.0.0.1:8137/";
const OUT = "evidence";
fs.mkdirSync(OUT, { recursive: true });
const results = { checks: [], consoleErrors: [], failedRequests: [] };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  const targets = await (await fetch("http://127.0.0.1:9222/json")).json();
  const page = targets.find((t) => t.type === "page");
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const pending = new Map();
  const send = (method, params = {}) => new Promise((res) => {
    const mid = ++id; pending.set(mid, res);
    ws.send(JSON.stringify({ id: mid, method, params }));
  });
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) { pending.get(m.id)(m.result); pending.delete(m.id); return; }
    if (m.method === "Runtime.exceptionThrown") results.consoleErrors.push("exception: " + m.params.exceptionDetails?.text);
    if (m.method === "Runtime.consoleAPICalled" && m.params.type === "error")
      results.consoleErrors.push("console: " + m.params.args.map((a) => a.value || a.description).join(" "));
    if (m.method === "Network.loadingFailed") results.failedRequests.push(m.params.errorText);
    if (m.method === "Network.responseReceived" && m.params.response.status >= 400)
      results.failedRequests.push(m.params.response.status + " " + m.params.response.url);
  };
  await send("Page.enable"); await send("Runtime.enable"); await send("Network.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: BASE });
  await sleep(2500);

  const ev = async (expr) => {
    const r = await send("Runtime.evaluate", { expression: expr, returnByValue: true });
    return r?.result?.value;
  };
  const check = (name, pass, detail) => { results.checks.push({ name, pass: !!pass, detail: detail ?? null }); console.log(`${pass ? "PASS" : "FAIL"} ${name} ${detail ?? ""}`); };

  check("title", await ev("document.title.includes('Jaime Santana')"), await ev("document.title"));
  const cardCount = await ev("document.querySelectorAll('.project-card').length");
  check("21 project cards rendered", cardCount === 21, cardCount);
  await ev("(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){window.scrollTo(0,y);await new Promise(r=>setTimeout(r,250))}window.scrollTo(0,0)})()");
  await sleep(3000);
  const imgsOk = await ev("[...document.querySelectorAll('.project-card img')].every(i=>i.complete&&i.naturalWidth>0)");
  check("all card images loaded", imgsOk);
  const heroOk = await ev("(()=>{const i=document.querySelector('.hero-photo img');return i&&i.complete&&i.naturalWidth>0})()");
  check("hero photo loaded", heroOk);
  check("no horizontal overflow @1440", await ev("document.documentElement.scrollWidth<=window.innerWidth+1"), await ev("document.documentElement.scrollWidth+'/'+window.innerWidth"));

  // Interaction: search
  await ev("(()=>{const i=document.getElementById('buscar-proyectos');i.value='fireman';i.dispatchEvent(new Event('input',{bubbles:true}))})()");
  await sleep(300);
  let vis = await ev("[...document.querySelectorAll('.project-card')].filter(c=>!c.hidden).length");
  check("search 'fireman' -> 2", vis === 2, vis);
  // Search accent-insensitive
  await ev("(()=>{const i=document.getElementById('buscar-proyectos');i.value='pillaro';i.dispatchEvent(new Event('input',{bubbles:true}))})()");
  await sleep(200);
  vis = await ev("[...document.querySelectorAll('.project-card')].filter(c=>!c.hidden).length");
  check("search 'pillaro' (sin acento) -> 1", vis === 1, vis);
  // Theme chip
  await ev("(()=>{const i=document.getElementById('buscar-proyectos');i.value='';i.dispatchEvent(new Event('input',{bubbles:true}));document.querySelector('[data-theme=\"Turismo\"]').click()})()");
  await sleep(300);
  vis = await ev("[...document.querySelectorAll('.project-card')].filter(c=>!c.hidden).length");
  check("theme Turismo -> 4", vis === 4, vis);
  // Year filter combined
  await ev("(()=>{const s=document.getElementById('filtro-anio');s.value='2022';s.dispatchEvent(new Event('change',{bubbles:true}))})()");
  await sleep(300);
  vis = await ev("[...document.querySelectorAll('.project-card')].filter(c=>!c.hidden).length");
  check("theme Turismo + year 2022 -> 0 + empty state", vis === 0 && await ev("!document.getElementById('empty-state').hidden"), vis);
  await ev("document.getElementById('limpiar-filtros').click()");
  await sleep(300);
  vis = await ev("[...document.querySelectorAll('.project-card')].filter(c=>!c.hidden).length");
  check("clear filters -> 21", vis === 21, vis);

  // Dialog
  await ev("document.querySelector('.project-card .mini-btn-detail').click()");
  await sleep(500);
  check("dialog opens", await ev("document.getElementById('project-dialog').open"), await ev("document.getElementById('dialog-title').textContent"));
  check("dialog shows first featured (Fireman V2)", (await ev("document.getElementById('dialog-title').textContent")) === "Fireman V2");
  const shot = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(`${OUT}/dialog-project.png`, Buffer.from(shot.data, "base64"));
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
  await sleep(300);
  check("dialog closes with Escape", !(await ev("document.getElementById('project-dialog').open")));

  // Copy email
  await ev("document.getElementById('copiar-correo').click()");
  await sleep(2600);
  check("copy email feedback", (await ev("document.getElementById('copy-status').textContent")).length > 0, await ev("document.getElementById('copy-status').textContent"));

  // Keyboard: tab reaches search from top
  await ev("window.scrollTo(0,0);document.activeElement&&document.activeElement.blur()");
  let reached = false;
  for (let i = 0; i < 40; i++) {
    await send("Input.dispatchKeyEvent", { type: "keyDown", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await send("Input.dispatchKeyEvent", { type: "keyUp", key: "Tab", code: "Tab", windowsVirtualKeyCode: 9 });
    await sleep(60);
    if (await ev("document.activeElement?.id")) { /* continue */ }
    const idA = await ev("document.activeElement?.id");
    if (idA === "buscar-proyectos") { reached = true; break; }
  }
  check("keyboard Tab reaches search", reached);

  // Screenshots desktop
  await send("Emulation.setDeviceMetricsOverride", { width: 1440, height: 900, deviceScaleFactor: 1, mobile: false });
  await ev("window.scrollTo(0,0)");
  await sleep(700);
  let s = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(`${OUT}/desktop-1440x900.png`, Buffer.from(s.data, "base64"));
  await ev("document.getElementById('portafolio').scrollIntoView()");
  await sleep(700);
  s = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(`${OUT}/desktop-1440x900-portafolio.png`, Buffer.from(s.data, "base64"));
  // Full page
  const lm = await send("Page.getLayoutMetrics");
  const fullH = Math.ceil(lm.cssContentSize.height);
  s = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: true, clip: { x: 0, y: 0, width: 1440, height: fullH, scale: 1 } });
  fs.writeFileSync(`${OUT}/desktop-full.png`, Buffer.from(s.data, "base64"));
  results.pageHeight1440 = fullH;

  // Mobile 390
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await ev("window.scrollTo(0,0)");
  await sleep(700);
  check("no horizontal overflow @390", await ev("document.documentElement.scrollWidth<=window.innerWidth+1"), await ev("document.documentElement.scrollWidth+'/'+window.innerWidth"));
  s = await send("Page.captureScreenshot", { format: "png" });
  fs.writeFileSync(`${OUT}/mobile-390x844.png`, Buffer.from(s.data, "base64"));

  // 320
  await send("Emulation.setDeviceMetricsOverride", { width: 320, height: 700, deviceScaleFactor: 2, mobile: true });
  await sleep(500);
  check("no horizontal overflow @320", await ev("document.documentElement.scrollWidth<=window.innerWidth+1"), await ev("document.documentElement.scrollWidth+'/'+window.innerWidth"));

  // Print PDF
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setEmulatedMedia", { media: "print" });
  await sleep(400);
  const hiddenCardsPrint = await ev("[...document.querySelectorAll('.project-card')].filter(c=>getComputedStyle(c).display==='none').length");
  check("print: no project cards hidden by display", hiddenCardsPrint === 0, hiddenCardsPrint);
  const pdf = await send("Page.printToPDF", { printBackground: false, paperWidth: 8.27, paperHeight: 11.69 });
  fs.writeFileSync(`${OUT}/cv-print.pdf`, Buffer.from(pdf.data, "base64"));
  await send("Emulation.setEmulatedMedia", { media: "" });

  results.consoleErrors = [...new Set(results.consoleErrors)];
  results.failedRequests = [...new Set(results.failedRequests)];
  check("no console errors", results.consoleErrors.length === 0, results.consoleErrors.join(" | ") || undefined);
  check("no failed requests", results.failedRequests.length === 0, results.failedRequests.join(" | ") || undefined);
  fs.writeFileSync(`${OUT}/qa-results.json`, JSON.stringify(results, null, 2));
  console.log("DONE", JSON.stringify(results.checks.map((c) => c.pass)));
  ws.close();
  process.exit(results.checks.every((c) => c.pass) ? 0 : 1);
}
main().catch((e) => { console.error(e); process.exit(2); });
