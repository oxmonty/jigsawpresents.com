// Run after bun run build with node tests/seo.mjs.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const output = '.vercel/output/static';
const read = (file) => readFileSync(`${output}/${file}`, 'utf8');
const origin = 'https://jigsawpresents.com';
const sitemap = read('sitemap.xml');
const titles = new Set();
const descriptions = new Set();

for (const file of readdirSync(output).filter((file) => file.endsWith('.html'))) {
	const head = read(file).split('</head>')[0];
	const url = origin + '/' + (file === 'index.html' ? '' : file.slice(0, -5));
	assert.ok(sitemap.includes(`<loc>${url}</loc>`), url);
	assert.ok(head.includes(`rel="canonical" href="${url}"`), url);
	assert.ok(head.includes(`property="og:url" content="${url}"`), url);
	assert.ok(head.includes(`property="og:image" content="${origin}/jigsaw-presents.png"`), url);
	const title = head.match(/<title>(.+?)<\/title>/)?.[1];
	const description = head.match(/name="description" content="([^"]+)"/)?.[1];
	assert.ok(title && !titles.has(title), url);
	assert.ok(description && !descriptions.has(description), url);
	titles.add(title);
	descriptions.add(description);
}
const schema = JSON.parse(read('index.html').match(/application\/ld\+json">(.+?)<\/script>/)[1]);
assert.equal(schema.url, origin);
assert.equal(schema.sameAs, 'https://www.youtube.com/channel/UCx8iHEGQMyeInLgPQ81-EJA');
