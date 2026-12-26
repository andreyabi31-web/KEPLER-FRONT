// Smoke test: checks that index.html is well formed and that the game script parses.
// Run with: npm test   (or: node tests/smoke.test.js)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const file = path.join(__dirname, '..', 'index.html');
const html = fs.readFileSync(file, 'utf8');
let failed = 0;
const check = (name, ok) => { console.log((ok ? 'PASS' : 'FAIL') + '  ' + name); if (!ok) failed++; };

const scripts = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)].map(m => m[1]);
check('has one inline game script', scripts.length === 1);
check('inline script parses without syntax errors', (() => { try { new vm.Script(scripts[0]); return true; } catch (e) { console.log('  ' + e.message); return false; } })());
check('page language is English', /<html lang="en">/.test(html));
check('loads three.js', /three(\.min)?\.js/.test(html));
for (const id of ['go', 'mp', 'nm', 'rc', 'df', 'rl', 'tn', 'ex', 'ms', 'bs']) {
  check('lobby element #' + id + ' exists', scripts[0].includes('id="' + id + '"') || scripts[0].includes("id=\\\"" + id + "\\\""));
}
check('11 sectors defined', (scripts[0].match(/Sector \d+: /g) || []).length >= 11);
const indo = /\b(tidak|kamu|musuh|sektor|serangan|peluru|senjata|tekan)\b/i.exec(scripts[0].replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, ''));
check('no leftover Indonesian UI words' + (indo ? ' (found: ' + indo[0] + ')' : ''), !indo);

if (failed) { console.log('\n' + failed + ' check(s) failed'); process.exit(1); }
console.log('\nAll checks passed');
