<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import heroImg from '#lib/assets/HeroImg.webp';

	let { data } = $props();
</script>

<div
	class="hero is-fullheight-with-navbar"
>
	<div class="hero-body mx-6">
		<div class="container has-text-centered">
			<h1 class="pb-4 has-text-weight-bold">Make it exist first,<br> make it good later.</h1>
			<p class="pb-6">For writers, artists, developers, creators, roleplayers, etc.</p>
			<div class="m-auto buttons" style="display:block;">
				<a class="is-medium button is-primary" href="/account/signup">Start your first idea</a>
			</div>
		</div>
	</div>
</div>

<style>
	h1 {
		font-size: 3rem;
		line-height: 1em;
	}

	@media screen and (max-width: 600px) {
		h1 {
			font-size: 2.5rem;
		}
	}
</style>
