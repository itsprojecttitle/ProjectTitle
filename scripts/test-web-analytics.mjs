import assert from 'node:assert/strict';
import vm from 'node:vm';
import { injectAnalytics, snippet } from './inject-web-analytics.mjs';

const script = snippet.match(/<script>([\s\S]*?)<\/script>/)[1];
const data = new Map();
function run(search = '', hostname = 'projecttitle.co.uk', storage = data) {
    const scripts = [];
    const document = {
        querySelector: () => scripts[0] || null,
        createElement: () => ({ setAttribute(key, value) { this[key] = value; } }),
        body: { appendChild: s => scripts.push(s) }
    };
    const localStorage = {
      getItem: key => storage.get(key) ?? null,
      setItem: (key,value) => storage.set(key,value),
      removeItem: key => storage.delete(key)
    };
    vm.runInNewContext(script, { document, localStorage, location: {search, hostname}, URLSearchParams });
    return scripts;
}
const base = '<html><body>test</body></html>';
const output = injectAnalytics(base);
assert.ok(output.indexOf(snippet) < output.indexOf('</body>'));
assert.equal(injectAnalytics(output), output);
assert.equal(output.replace(snippet + '\n', ''), base);
const enabled = run();
assert.equal(enabled.length, 1);
assert.equal(enabled[0].type,'module');
assert.ok(enabled[0].src.startsWith('https://static.cloudflareinsights.com/beacon.min.js?token='));
assert.equal(data.size, 0);
assert.equal(run('?pt_analytics=off').length,0);
assert.equal(data.get('pt_analytics_opt_out'),'1');
assert.equal(run('').length,0);
assert.equal(run('?pt_analytics=on').length,1);
assert.equal(data.size,0);
assert.equal(run('', 'localhost').length,0);
assert.equal(run('?pt_analytics=off', 'projecttitle.co.uk', null).length,0);
assert.equal(run('', 'www.projecttitle.co.uk').length,1);
console.log('Analytics tests passed: one valid beacon, persistence, opt-out, re-enable, local host guard, idempotent injection, original HTML intact.');
