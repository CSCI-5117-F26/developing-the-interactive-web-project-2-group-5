<script>
	import heroImg from '#lib/assets/HeroImg.webp';
	import { enhance } from '$app/forms';
	let { children } = $props();
</script>

<div class="columns">
	<div class="column is-flex is-justify-content-center is-align-items-center container p-4">
		<div>
			<form method="POST" use:enhance class="px-6">{@render children()}</form>
		</div>
	</div>

	<div
		class="column is-hidden-mobile"
		style="background-image: url({heroImg}); background-size:cover; background-repeat: no-repeat; background-position: top left"
	></div>
</div>

<style>
	.container {
		height: 100%;
		background-color: var(--background-color);
	}
	.columns {
		height: 100%;
		margin: 0;
	}
	.columns {
		margin: 0%;
	}
</style>
