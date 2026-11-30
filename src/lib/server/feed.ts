/**
 * @module RSS v2.0 Feed
 *  NOTE: A builder is useful for escaping XML invalid characters like &
 */
import { config, fetchAllPost } from '#lib';
import { resolve } from '$app/paths';

const xml = (s: readonly string[], ...v: unknown[]) => String.raw({ raw: s }, ...v);

const map = Object.freeze({
	'&': '&amp;',
	'<': '&lt;',
	'>': '&gt;'
});
const _ = (text: string) =>
	text.replace(/[&<>]/g, (c) => {
		if (c === '&' || c === '<' || c === '>') return map[c];
		throw Error('Invalid match');
	});

export function feed(): string {
	const posts = fetchAllPost();
	const items = posts.map(({ slug, metadata: { title, summary, date } }) => {
		const link = new URL(resolve('/(app)/posts/[slug]', { slug }), config.url).href;
		return xml`
<item>
	<title>${_(title)}</title>
	<description>${_(summary)}</description>
	<link>${link}</link>
	<pubDate>${date.toUTCString()}</pubDate>
	<author>${config.author.email} (${_(config.author.name)})</author>
	<guid>${link}</guid>
</item>
`.trim();
	});
	const link = new URL(resolve(''), config.url).href;
	const rssLink = new URL(resolve('feed.xml'), config.url).href;
	return xml`
<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
	<atom:link href='${rssLink}' rel="self" type="application/rss+xml" />
	<title>${_(config.title)}</title>
	<description>${_(config.description)}</description>
	<link>${link}</link>
	<image>
		<url>${config.url}/shivan-sivakumaran.jpg</url>
		<title>${_(config.title)}</title>
		<link>${link}</link>
	</image>
	<lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
	<webMaster>${config.author.email} (${_(config.author.name)})</webMaster>
	<language>${config.language}</language>
	${items.join('\n')}
</channel>
</rss>`.trim();
}
