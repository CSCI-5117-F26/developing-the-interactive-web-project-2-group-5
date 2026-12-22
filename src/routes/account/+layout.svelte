<script>
	import heroImg from '#lib/assets/HeroImg.webp';
	import { page } from '$app/state';
	import { enhance } from '$app/forms';
	let { children } = $props();

	let splashImg = $derived(page.data.img);
</script>

<div class="columns">
	<div
		class="column main-column is-flex is-justify-content-center is-align-items-center container p-4"
	>
		<div>
			<form method="POST" use:enhance class="px-6">{@render children()}</form>
		</div>
	</div>

	<div
		class="column is-hidden-mobile m-4 img-col"
		style="background-image: url({splashImg}); background-size:cover; background-repeat: no-repeat; background-position: top left"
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
		background-color: var(--background-color);
	}
	.img-col {
		border-radius: 1em;
	}

	@media screen and (max-width: 600px) {
		form {
			background-color: transparent;
			padding: 1em !important;
		}

		.main-column {
			background-image: url(var(--splashImg));
			background-size: cover;
			background-repeat: no-repeat;
			background-position: top left;
		}
	}
</style>
