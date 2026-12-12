<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		label?: Snippet;
	}

	let { children, label }: Props = $props();
</script>

<div>
	<blockquote>
		{@render children()}
	</blockquote>
	{#if label !== undefined}
		<cite>&mdash;{@render label()}</cite>
	{/if}
</div>

<style>
	blockquote {
		all: unset;
	}

	div {
		backdrop-filter: invert(var(--invert));
		border-end-end-radius: var(--border-radius);
		border-inline-start: 2px solid var(--primary-color);
		border-start-end-radius: var(--border-radius);
		margin-block: var(--margin);
		margin-inline: var(--offset-width);
		padding-block: var(--padding);
		padding-inline-end: var(--padding-small);
		padding-inline-start: var(--padding);
	}
</style>
