import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// Public, site-specific Cloudflare Web Analytics identifier, not an API key.
const TOKEN = '88ac82be6a584e0b8ac850a793b33b43';
const MARKER = '<!-- ProjectTitle Cloudflare Web Analytics -->';
export const snippet = `${MARKER}
<script>
(function () {
    // Avoid counting local development and non-production preview hosts.
    if (!['projecttitle.co.uk','www.projecttitle.co.uk'].includes(location.hostname)) return;
    const preference = new URLSearchParams(location.search).get('pt_analytics');
    const key = 'pt_analytics_opt_out';
    let optedOut = preference === 'off';
    try {
        if (preference === 'off') localStorage.setItem(key, '1');
        if (preference === 'on') localStorage.removeItem(key);
        optedOut = optedOut || localStorage.getItem(key) === '1';
    } catch (_) { /* Explicit opt-out still works on this page without storage. */ }
    if (optedOut) return;
    if (document.querySelector('script[data-pt-cloudflare-beacon]')) return;
    const beacon = document.createElement('script');
    beacon.type = 'module';
    // Cloudflare documents the query-token form for dynamically loaded tags.
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js?token=${TOKEN}';
    beacon.setAttribute('data-cf-beacon', JSON.stringify({ token: '${TOKEN}' }));
    beacon.setAttribute('data-pt-cloudflare-beacon', '');
    document.body.appendChild(beacon);
})();
</script>
<!-- End ProjectTitle Cloudflare Web Analytics -->`;

export function injectAnalytics(html) {
    if (html.includes(MARKER)) return html;
    const end = html.search(/<\/body\s*>/i);
    if (end < 0) throw new Error('No closing body tag');
    return html.slice(0, end) + snippet + '\n' + html.slice(end);
}

export async function injectDirectory(directory) {
    let count = 0;
    for (const entry of await readdir(directory, { withFileTypes: true })) {
        const filename = join(directory, entry.name);
        if (entry.isDirectory()) count += await injectDirectory(filename);
        else if (entry.isFile() && /\.html$/i.test(entry.name)) {
            const html = await readFile(filename, 'utf8');
            let output;
            try { output = injectAnalytics(html); }
            catch (error) { throw new Error(`${filename}: ${error.message}`); }
            if (output !== html) await writeFile(filename, output, 'utf8');
            count++;
        }
    }
    return count;
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
    const count = await injectDirectory(resolve('dist'));
    if (!count) throw new Error('No built HTML pages to instrument');
    console.log(`Cloudflare Web Analytics: ${count} built HTML pages checked.`);
}
