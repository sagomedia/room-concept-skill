import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, readdirSync, realpathSync, copyFileSync } from 'node:fs';
import { readFile, realpath } from 'node:fs/promises';
import { createServer } from 'node:http';
import { homedir } from 'node:os';
import { createRequire } from 'node:module';
import { delimiter, extname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const skill = fileURLToPath(new URL('../', import.meta.url));
const demo = join(skill, 'assets', 'demo');
const dependencies = join(skill, 'assets', 'dependencies');
const lock = readFileSync(join(dependencies, 'package-lock.json'));
const versions = JSON.parse(lock).packages[''].dependencies;
const fingerprint = createHash('sha256').update(lock).digest('hex').slice(0, 12);
const cache = resolve(process.env.ROOM_CONCEPT_RUNTIME || '.room-concept-runtime');
const runtime = join(cache, 'toolchain-' + fingerprint);
const modules = join(runtime, 'node_modules');
const vendor = join(modules, 'three');
const browsers = join(cache, 'browsers');

function installed(name) {
  const path = join(modules, name, 'package.json');
  return existsSync(path) && JSON.parse(readFileSync(path)).version === versions[name];
}

function execute(command, args, options) {
  const result = spawnSync(command, args, { stdio:'inherit', ...options });
  if (result.error || result.status !== 0) {
    throw new Error(`${command} failed${result.error ? '. ' + result.error.message : ' with exit ' + result.status}.`);
  }
}

function prepare(install) {
  assert(Number(process.versions.node.split('.')[0]) >= 20, 'Use Node.js 20 or later, with npm for first-time setup.');
  assert(existsSync(join(demo, 'index.html')), 'The fictional planner template is missing. Restore the skill assets.');
  if (Object.keys(versions).every(installed)) return;
  assert(install, 'Planner dependencies are missing. Run this command with --install.');
  mkdirSync(runtime, { recursive:true });
  for (const name of ['package.json','package-lock.json']) {
    copyFileSync(join(dependencies,name), join(runtime,name));
  }
  execute('npm',['ci','--ignore-scripts','--no-audit','--no-fund','--cache',join(cache,'npm')],{cwd:runtime});
}

function startServer(project) {
  const root = realpathSync(project);
  assert(existsSync(join(root,'index.html')), 'Choose a model directory containing index.html.');
  const three = realpathSync(vendor);
  const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8',
    '.mjs':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json',
    '.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml',
    '.pdf':'application/pdf'};
  const server = createServer(async (request,response) => {
    try {
      const url = new URL(request.url,'http://localhost');
      const path = decodeURIComponent(url.pathname);
      const prefix = '/vendor/three/';
      const base = path.startsWith(prefix) ? three : root;
      const name = path.startsWith(prefix) ? path.slice(prefix.length) : (path.slice(1) || 'index.html');
      const file = await realpath(resolve(base,name));
      const child = relative(base,file);
      if (child === '..' || child.startsWith('..' + sep) || isAbsolute(child)) {
        response.writeHead(404).end();
        return;
      }
      const buffer = await readFile(file);
      response.writeHead(200,{'Content-Type':types[extname(file)] || 'application/octet-stream','Cache-Control':'no-store'});
      response.end(buffer);
    } catch {
      response.writeHead(404).end();
    }
  });
  return new Promise((yes,no) => {
    server.on('error',no);
    server.listen(0,'127.0.0.1',() => yes({server,url:`http://127.0.0.1:${server.address().port}/`}));
  });
}

async function smoke(install) {
  const require = createRequire(join(runtime,'package.json'));
  if (process.env.ROOM_CONCEPT_CHROMIUM) {
    assert(existsSync(process.env.ROOM_CONCEPT_CHROMIUM), 'ROOM_CONCEPT_CHROMIUM does not point to a browser executable.');
  }
  const {chromium} = require('playwright-core');
  const cachedBrowser = () => {
    if (!existsSync(browsers)) return undefined;
    const lookup = spawnSync(process.execPath, ['-e',
      "process.stdout.write(require('playwright-core').chromium.executablePath())"], {
      cwd:runtime,encoding:'utf8',env:{...process.env,PLAYWRIGHT_BROWSERS_PATH:browsers},
    });
    return [lookup.stdout?.trim()].find(path => path && existsSync(path));
  };
  const systemBrowser = (process.env.PATH || '').split(delimiter).filter(Boolean)
    .flatMap(directory => ['chromium','chromium-browser','google-chrome'].map(name => join(directory,name)))
    .find(existsSync);
  const linuxPlaywrightCache = join(process.env.XDG_CACHE_HOME || join(homedir(),'.cache'),'ms-playwright');
  const existingLinuxBrowser = process.platform === 'linux' && existsSync(linuxPlaywrightCache)
    ? readdirSync(linuxPlaywrightCache).filter(name => /^chromium-\d+$/.test(name)).sort().reverse()
      .map(name => join(linuxPlaywrightCache,name,'chrome-linux64','chrome')).find(existsSync)
    : undefined;
  let executablePath = process.env.ROOM_CONCEPT_CHROMIUM ||
    [chromium.executablePath(),cachedBrowser(),systemBrowser,existingLinuxBrowser].find(path => path && existsSync(path));
  if (!executablePath) {
    assert(install, 'Chromium is missing. Run with --install or set ROOM_CONCEPT_CHROMIUM.');
    execute(process.execPath,[join(modules,'playwright-core','cli.js'),'install','chromium'],{
      env:{...process.env,PLAYWRIGHT_BROWSERS_PATH:browsers},
    });
    executablePath = cachedBrowser();
    assert(executablePath && existsSync(executablePath), 'The installed Chromium executable could not be found.');
  }
  const {server,url} = await startServer(demo);
  let browser;
  try {
    const args = process.env.ROOM_CONCEPT_SOFTWARE_WEBGL === '1'
      ? ['--enable-unsafe-swiftshader','--use-gl=angle','--use-angle=swiftshader']
      : ['--enable-unsafe-swiftshader'];
    browser = await chromium.launch({executablePath,args,timeout:30000});
    const page = await browser.newPage({viewport:{width:800,height:650}});
    const errors = [];
    page.on('pageerror',error => errors.push(error.message));
    await page.goto(url,{timeout:15000});
    await page.waitForFunction(() => Boolean(window.View3D),null,{timeout:15000});
    assert.deepEqual(await page.locator('#gDims text').allTextContents(),['3048','152.4','2438.4','6096','4057.2']);
    assert.equal(await page.locator('#gRooms .room').count(),2);
    const sofa = page.locator('#gFurn .furn').filter({hasText:/^Sofa$/});
    const original = await sofa.getAttribute('transform');
    await sofa.click();
    await page.keyboard.press('Shift+ArrowRight');
    assert.notEqual(await sofa.getAttribute('transform'),original,'Furniture must move in the plan.');
    await page.keyboard.press('Control+z');
    assert.equal(await sofa.getAttribute('transform'),original,'Undo must restore the plan.');
    const pdf = await page.pdf({format:'A4'});
    assert(pdf.length > 1000 && pdf.subarray(0,5).toString() === '%PDF-','Chromium must return a PDF.');
    await page.locator('[data-view="3d"]').click();
    await page.waitForFunction(() =>
      document.querySelector('main.is3d canvas') && !document.body.classList.contains('busy'),
      null,{timeout:60000});
    const drawn = await page.locator('#view3d canvas').evaluate(canvas => canvas.toDataURL().length);
    assert(drawn > 10000,'The 3D canvas must render the plan.');
    assert.deepEqual(errors,[]);
    console.log('Ready. The fictional plan, furniture edit and undo, PDF output, and 3D view passed.');
  } finally {
    try { await browser?.close(); } finally { server.close(); }
  }
}

async function main() {
  const [command,target,...rest] = process.argv.slice(2);
  assert(rest.length === 0 && (!command || command === '--install' || command === '--serve')
    && (command === '--serve' || target === undefined), 'Usage: node setup.mjs [--install | --serve [model-directory]]');
  prepare(command === '--install');
  if (command === '--serve') {
    const {url} = await startServer(target ? resolve(target) : demo);
    console.log(url);
    return;
  }
  await smoke(command === '--install');
}

main().catch(error => {
  console.error('Room concept setup incomplete. ' + error.message);
  process.exitCode = 1;
});
