<script lang="ts">
	import { resolve } from '$app/paths';
	import ShivanSivakumaran from './ShivanSivakumaran.svelte';
</script>

<article>
	<div>
		<header>
			<hgroup>
				<h1>Shivan Sivakumaran</h1>
				<p><abbr title="My name in Tamil">ஷிவன் சிவகுமாரன்</abbr></p>
			</hgroup>
		</header>
		<section>
			<p>
				Welcome! I am a <a
					href="https://en.wikipedia.org/wiki/New_Zealanders"
					target="_blank"
					rel="external"
				>
					Kiwi🇳🇿
				</a>-born,
				<a href="https://en.wikipedia.org/wiki/Sri_Lankan_Tamils" target="_blank" rel="external">
					Sri Lankan🇱🇰 Tamil
				</a>
				living in
				<a href="https://en.wikipedia.org/wiki/Melbourne" target="_blank" rel="external">
					Melbourne, Australia🇦🇺
				</a> with my beautiful wife.
			</p>
			<p>
				I currently work as a <a
					href="https://en.wikipedia.org/wiki/Programmer"
					target="_blank"
					rel="_external"
				>
					software developer
				</a>
				for <a href="https://eye.space" target="_blank" rel="external">EyeSpace&reg</a> (since
				2023). Prior to this, I was an
				<a href="httpsL//en.wikipedia.org/wiki/Optometrist" target="_blank" rel="external">
					optometrist
				</a> for 7 years.
			</p>
			<p>I believe in <strong>life-long learning</strong>.</p>
			<p>
				I am a blue belt in <a
					href="https://en.wikipedia.org/wiki/Brazilian_jiu-jitsu"
					rel="external"
					target="_blank"
				>
					Brazilian Jit-jitsu,
				</a>; I enjoy latin dance (Salsa, Bachata, Kizomba, Zouk); I casually do
				<a
					href="https://en.wikipedia.org/wiki/Olympic_weightlifting"
					rel="external"
					target="_blank"
				>
					Weightlifting
				</a>; and I avidly practice
				<a href="https://en.wikipedia.org/wiki/Yoga" target="_blank" rel="external">Yoga</a>. I also
				like reading books, watching films, <a href={resolve('posts')}>writing</a> and
				<a href={resolve('gallery')}>photography</a>.
			</p>
			<p>Early in 2026, I obtained my Private Pilot License.</p>
			<p>
				You can read <a href={resolve('about')}>more about me here</a>, or see what
				<a href={resolve('now')}>I am up to now</a>.
			</p>
		</section>
		<footer>
			<ul>
				<li>
					<small>
						<a href="https://bsky.app/profile/shivan.xyz" rel="external" target="_blank">Bluesky</a>
					</small>
				</li>
				<li>
					<small>
						<a href="https://github.com/shivan-s" rel="external" target="_blank">GitHub</a>
					</small>
				</li>
				<li>
					<small>
						<a href="https://youtube.com/c/shivansivakumaran" rel="external" target="_blank">
							YouTube
						</a>
					</small>
				</li>
				<li>
					<small>
						<a href="https://linkedin.com/shivan-sivakumaran" rel="external" target="_blank">
							LinkedIn
						</a>
					</small>
				</li>
				<li>
					<small>
						<a href="https://twitch.com/shivan__s" rel="external" target="_blank">Twitch</a>
					</small>
				</li>
			</ul>
		</footer>
	</div>
	<ShivanSivakumaran />
</article>

<style>
	article {
		display: flex;
		flex-wrap: wrap;
		margin-inline: auto;
		justify-content: center;
		margin-block: auto;
		block-size: 100%;
		align-items: center;
		& > div {
			display: flex;
			flex-direction: column;
			gap: var(--gap);
			inline-size: fit-content;
			max-inline-size: var(--max-inline-size);
			& > header {
				& > hgroup {
					inline-size: fit-content;
					margin-block-end: 0.5lh;
					& > h1 {
						font-size: 2lh;
						margin-block-end: 0;
						overflow-wrap: anywhere;
						hyphens: auto;
					}
					& > p {
						color: var(--medium-grey);
						font-weight: 200;
					}
				}
			}
			& > section {
				flex-shrink: 1;
			}
			& > footer {
				& > ul {
					padding-inline-start: 0;
					list-style: none;
					display: flex;
					flex-wrap: wrap;
					gap: var(--gap-small);
					align-items: center;
				}
			}
		}
		& h1,
		p,
		ul,
		li {
			opacity: 1;
			transform: scale(1) translateY(0);
			transition:
				opacity 0.2s ease-in-out,
				transform 0.2s ease-in-out;
			transition-delay: calc(0.1s * sibling-index());
			@starting-style {
				opacity: 0.01;
				transform: translateY(10%);
			}
		}
	}
</style>
