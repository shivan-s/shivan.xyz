<script lang="ts">
	import ShivanSivakumaran from '#lib/assets/img/shivan-sivakumaran.png?enhanced';
</script>

<enhanced:img
	class="img"
	src={ShivanSivakumaran}
	alt="Man smiling in Black and White who is Shivan Sivakumaran"
	title="Shivan Sivakumaran"
/>

<style>
	:root {
		--x: 1rem;
		--y: 1rem;
	}
	:global(picture > img.img) {
		mask:
			linear-gradient(to bottom, black 90%, transparent),
			linear-gradient(to top, black 90%, transparent),
			linear-gradient(to left, black 90%, transparent),
			linear-gradient(to right, black 90%, transparent);
		mask-composite: intersect;
		inline-size: fit-content;
		transition:
			transform 0.6s 0.1s ease-in-out,
			opacity 0.4s 0.2s ease-in-out,
			filter 0.4s 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55);
		filter: drop-shadow(var(--x) var(--y) 0 var(--primary-color))
			drop-shadow(var(--x) var(--y) 1px var(--medium-grey))
			drop-shadow(var(--x) var(--y) 2px var(--alternative-color));
		opacity: 1;
		transform: scale(1) translateY(0);
		animation: move 1s infinite;
		overflow: hidden;
		@starting-style {
			filter: drop-shadow(0 0 0 var(--primary-color));
			opacity: 0.01;
			transform: scale(0.95) translateY(10%);
		}
		&:hover {
			transition: filter 0.4s 0.2s cubic-bezier(0.68, -0.55, 0.27, 1.55);
			--x: -1rem;
			--y: -1rem;
		}
	}
</style>
