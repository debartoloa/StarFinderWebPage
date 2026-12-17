import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(rootDir, 'style.css'), 'utf8');
const appSource = fs.readFileSync(path.join(rootDir, 'app.js'), 'utf8');
const readme = fs.readFileSync(path.join(rootDir, 'README.md'), 'utf8');
const changelog = fs.readFileSync(path.join(rootDir, 'CHANGELOG.md'), 'utf8');

const sandbox = { globalThis: {}, console };
sandbox.globalThis = sandbox;
vm.runInNewContext(appSource, sandbox, { filename: 'app.js' });
const { DICTIONARY, SUPPORTED_LANGS, createOrderFSM, ORDER_STATES, APP_VERSION } = sandbox.StarFinder;

// 1. 3-file root structure & file:// compatibility check
assert.ok(fs.existsSync(path.join(rootDir, 'index.html')), 'Missing index.html');
assert.ok(fs.existsSync(path.join(rootDir, 'style.css')), 'Missing style.css');
assert.ok(fs.existsSync(path.join(rootDir, 'app.js')), 'Missing app.js');
assert.ok(html.includes('href="style.css"'), 'index.html must reference style.css');
assert.ok(html.includes('<script src="app.js" defer></script>'), 'index.html must load app.js as classic defer script for file:// compatibility');
assert.equal(/type="module"/i.test(html), false, 'index.html must not use type="module" so file:// works without CORS errors');
console.log('✓ 3-file root structure and file:// compatibility verified');

// 2. Integrated media assets check
const requiredWebAssets = [
  'assets/exploded.jpg',
  'assets/spot-9-16.mp4',
  'assets/app-night-vision.jpg',
  'assets/dobson-mounted.jpg',
  'assets/orion-nebula.jpg'
];
for (const asset of requiredWebAssets) {
  assert.ok(fs.existsSync(path.join(rootDir, asset)), `Missing media file: ${asset}`);
  assert.ok(html.includes(asset), `index.html must reference ${asset}`);
}
const extraRepoAssets = [
  'assets/spot-16-9.mp4',
  'assets/spot-social-it.mp4',
  'assets/spot-social-en.mp4'
];
for (const asset of extraRepoAssets) {
  assert.ok(fs.existsSync(path.join(rootDir, asset)), `Missing repo media file: ${asset}`);
}
console.log('✓ All 8 media assets verified in assets/ and web assets referenced in index.html');

// 3. Scroll-Driven Experience & progressive enhancement checks
assert.ok(css.includes('overflow-x: clip'), 'body must use overflow-x: clip so position: sticky works');
assert.ok(css.includes('html.js-ready .reveal-clip:not(.is-revealed)'), 'Reveal animations must be gated under html.js-ready');
assert.ok(html.includes('id="reading-progress-fill"'), 'Missing top reading progress bar');
assert.ok(html.includes('class="hscroll-sticky"'), 'Missing sticky horizontal scroll wrapper');
const slideMatches = html.match(/class="glass-card hscroll-slide/g) || [];
assert.equal(slideMatches.length, 4, 'Horizontal scroll track should have 4 slides');
assert.ok(html.includes('data-count="14000"'), 'Missing 14.000+ telemetry stat');
assert.ok(html.includes('data-reveal="mask"'), 'Missing masked text reveals');
assert.ok(html.includes('data-reveal="clip"'), 'Missing clip-path scroll reveals');
assert.ok(html.includes('data-stagger'), 'Missing stagger container attribute');
console.log('✓ Scroll-Driven Experience structures & html.js-ready gating verified');

// 4. 7-language i18n parity check
assert.deepEqual([...SUPPORTED_LANGS], ['it', 'en', 'de', 'fr', 'es', 'pl', 'pt']);
const baseKeys = Object.keys(DICTIONARY.it).sort();
for (const lang of SUPPORTED_LANGS) {
  const keys = Object.keys(DICTIONARY[lang]).sort();
  assert.deepEqual(keys, baseKeys, `i18n key mismatch for "${lang}"`);
}
console.log(`✓ i18n parity verified (${baseKeys.length} keys across ${SUPPORTED_LANGS.length} languages)`);

// 5. Every data-i18n* attribute in index.html must exist in all 7 languages
const attrRegex = /data-i18n(?:-(?:placeholder|aria))?="([^"]+)"/g;
const htmlKeys = new Set();
let match;
while ((match = attrRegex.exec(html)) !== null) {
  htmlKeys.add(match[1]);
}
for (const key of htmlKeys) {
  for (const lang of SUPPORTED_LANGS) {
    assert.ok(
      Object.prototype.hasOwnProperty.call(DICTIONARY[lang], key),
      `Missing i18n key "${key}" in "${lang}"`
    );
  }
}
console.log(`✓ All ${htmlKeys.size} HTML i18n keys exist in all 7 languages`);

// 6. Zero inline styles or inline event handlers
assert.equal(/<style[\s>]/i.test(html), false, 'No inline <style> allowed');
assert.equal(/\son\w+=/i.test(html), false, 'No inline on* handlers allowed');
assert.equal(/\sstyle="/i.test(html), false, 'No inline style="" allowed');
console.log('✓ Zero inline styles or inline event handlers in index.html');

// 7. Order FSM transitions & retry flow
const fsm = createOrderFSM();
assert.equal(fsm.getState(), ORDER_STATES.IDLE);
assert.throws(() => fsm.transitionTo(ORDER_STATES.SUCCESS), /Invalid FSM transition/);
fsm.transitionTo(ORDER_STATES.VALIDATING);
fsm.transitionTo(ORDER_STATES.SUBMITTING);
fsm.transitionTo(ORDER_STATES.ERROR, { errorKey: 'modal.order.errServer' });
assert.equal(fsm.getState(), ORDER_STATES.ERROR);
fsm.transitionTo(ORDER_STATES.VALIDATING);
fsm.transitionTo(ORDER_STATES.SUBMITTING);
fsm.transitionTo(ORDER_STATES.SUCCESS, { referenceId: 'SF-2026-9999' });
assert.equal(fsm.getState(), ORDER_STATES.SUCCESS);
fsm.reset();
assert.equal(fsm.getState(), ORDER_STATES.IDLE);
console.log('✓ Order FSM transitions and retry flow verified');

// 8. Version consistency (v0.4.2)
assert.equal(APP_VERSION, 'v0.4.2');
assert.ok(html.includes('v0.4.2'), 'index.html should display v0.4.2');
assert.ok(readme.includes('v0.4.2'), 'README.md should reference v0.4.2');
assert.ok(changelog.includes('[0.4.2]'), 'CHANGELOG.md should document [0.4.2]');
console.log('✓ Version consistency (v0.4.2) verified');
