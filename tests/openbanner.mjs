import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const site = new URL('../public/openbanner/', import.meta.url);
const html = await readFile(new URL('index.html', site), 'utf8');
assert.match(html, /<title>OpenBanner: Free 3D Spinning Chrome Logo Studio<\/title>/);

const assetPaths = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((match) => match[1]);
assert.ok(assetPaths.some((path) => path.startsWith('/openbanner/assets/') && path.endsWith('.js')));
assert.ok(assetPaths.some((path) => path.startsWith('/openbanner/assets/') && path.endsWith('.css')));

const jsPath = assetPaths.find((path) => path.endsWith('.js'));
const js = await readFile(new URL(jsPath.slice('/openbanner/'.length), site), 'utf8');
const wasmPath = js.match(/\/openbanner\/assets\/openbanner_wasm_bg-[\w-]+\.wasm/)?.[0];
assert.ok(wasmPath, 'OpenBanner WASM asset is referenced under /openbanner/');
await WebAssembly.compile(await readFile(new URL(wasmPath.slice('/openbanner/'.length), site)));

const revision = await readFile(new URL('version.txt', site), 'utf8');
assert.match(revision.trim(), /^[0-9a-f]{40}$/);
console.log('OpenBanner subdirectory checks passed.');
