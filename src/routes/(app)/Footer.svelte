<script>
	import { config } from '#lib/config.ts';
	import { resolve } from '$app/paths';
</script>

<footer>
	<p class="love">
		Made with <span title="Love">💗</span> by
		<a title={config.author.name} href="mailto:{config.author.email}">{config.author.shortName}</a>
	</p>
	<p><small><a href={resolve('colophon')}>colophon</a></small></p>
</footer>

<style>
	footer {
		width: 100%;
		display: grid;
		place-content: center;
		text-align: center;
		border-block-start: 1px solid var(--color);
		& > p.love {
			font-family: 'Optician Sans', sans-serif;
		}
	}
</style>
