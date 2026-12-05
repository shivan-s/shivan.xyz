<script lang="ts">
	import { resolve } from '$app/paths';
	import Avatar from '#lib/assets/img/avatar.png?enhanced';
	import { config, theme, DARK, LIGHT, m } from '#lib';
	import { Moon, Sun } from '@lucide/svelte';
	import { sineInOut } from 'svelte/easing';
	import { blur } from 'svelte/transition';
	import { page } from '$app/state';

	const links = [
		Object.freeze({ url: 'now', label: m.now() }),
		Object.freeze({ url: 'about', label: m.about() }),
		Object.freeze({ url: 'posts', label: m.posts() }),
		Object.freeze({ url: 'gallery', label: m.gallery() })
	] as const;
</script>

<header>
	<nav>
		<a href={resolve('')} title={config.title}>
			<enhanced:img src={Avatar} alt="Logo with 'Shivan' in it as as form of a letter chart" />
		</a>
		<ul>
			{#each links as { url, label }, idx (idx)}
				{const href = resolve(url)}
				<li>
					<a aria-current={page.url.pathname === href ? 'page' : null} {href}>
						{label.toLowerCase()}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
	{#key theme.current}
		<span in:blur={{ easing: sineInOut }}>
			{#if theme.current === DARK}
				<button
					aria-label={m.header_set_to_dark_theme()}
					title={m.header_set_to_dark_theme()}
					onclick={() => theme.setTheme(LIGHT)}
				>
					<Moon color="currentColor" />
				</button>
			{:else if theme.current === LIGHT}
				<button
					aria-label={m.header_set_to_light_theme()}
					title={m.header_set_to_light_theme()}
					onclick={() => theme.setTheme(DARK)}
				>
					<Sun color="currentColor" />
				</button>
			{/if}
		</span>
	{/key}
</header>

<style>
	header {
		display: flex;
		flex-wrap: wrap;
		padding: var(--padding);
		align-items: center;
		justify-content: center;
		gap: var(--gap);
		& nav {
			display: flex;
			flex-wrap: wrap;
			gap: var(--gap);
			align-items: center;
			justify-content: center;
			max-width: var(--max-width);
			& > a {
				font-family: 'Optician Sans', sans-serif;
				display: inline-flex;
				align-items: center;
				gap: var(--gap-small);
				&:hover > enhanced\:img {
					box-shadow: var(--box-shadow);
				}
				& > :global(picture > img) {
					border-radius: 50%;
					height: var(--font-size-large);
					width: auto;
					animation: 2s ease-in-out spin;
					transition: box-shadow 0.3s ease-in-out;
					view-transition-name: logo;
				}
			}
			& > ul {
				padding: 0;
				display: flex;
				justify-content: center;
				flex-wrap: wrap;
				list-style-type: none;
				& > li {
					&:not(:last-of-type)::after {
						content: '\00B7';
						padding-inline: var(--gap-small);
					}
				}
			}
		}
		& button {
			cursor: pointer;
			align-self: center;
			color: var(--primary-color);
			justify-self: end;
			background: none;
			padding: 0;
			border: none;
			height: fit-content;
			transition:
				color 0.3s ease-in-out,
				filter 0.4s ease-in-out;
			&:hover,
			&:active {
				color: var(--alternative-color);
				filter: drop-shadow(0 0 1rem var(--alternative-color));
			}
		}
	}

	@keyframes spin {
		to {
			transform: rotate(1turn);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		@keyframes spin {
			to {
				transform: rotate(0);
			}
		}
	}
</style>
