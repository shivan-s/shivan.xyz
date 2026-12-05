<script lang="ts">
	import { Markdown } from '#lib/components/ui/index.ts';
	import { H1 } from '#lib/components/ui/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const About = $derived(data.content);
</script>

<article>
	<header>
		<H1>Colophon</H1>
	</header>
	<section>
		<Markdown>
			<About />
		</Markdown>
	</section>
</article>

<style>
	article {
		margin-inline: auto;
		max-width: var(--max-width);
		& > section {
			margin-block: var(--margin-large);
		}
	}
</style>
