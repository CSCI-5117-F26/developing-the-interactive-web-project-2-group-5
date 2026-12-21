<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import heroImg from '#lib/assets/HeroExtended.webp';
	import heroImg2 from '#lib/assets/AnupHero.webp';

	let { data } = $props();
</script>

<nav class="navbar is-flex p-6" aria-label="main navigation">
	<div class="is-flex is-flex-grow-1 is-align-items-center">
		<a href="/"><h1 class="title">Curio</h1></a>
	</div>

	<div class="navbar-end">
		<div class="navbar-item p-0">
			<div class="buttons">
				<a href="/account/login" class="button is-hidden-mobile"> Log in </a>
				<a href="/account/signup" class="button is-primary"> Sign up </a>
			</div>
		</div>
	</div>
</nav>

<div
	class="full-hero-container columns py-4 m-0"
	style="background-image: url({heroImg}); background-size:cover; background-repeat: no-repeat; background-position: top 20% left"
>
	<div class="column is-flex is-justify-content-left container pt-6 px-6 m-0">
		<div class="hero is-fullheight pt-6">
			<div class="hero-body is-flex is-align-items-center m-0 p-0">
				<div class="container">
					<h1 class="header pb-4 is-size-1 has-text-weight-bold">
						Make it exist first,<br /> make it good later.
					</h1>
					<p class="pb-6">For writers, artists, developers, creators, roleplayers, etc.</p>
					<div class="m-auto buttons" style="display:block;">
						<a class="is-medium button is-primary" href="/account/signup">Start your first idea</a>
					</div>
				</div>
			</div>
		</div>
	</div>

	<div class="is-hidden-mobile"></div>
</div>

<style>
	nav {
		position: fixed;
		top: 0;
		width: 100%;
		background-image: linear-gradient(to bottom, rgba(255,255,255,1), rgba(255, 255, 255, 0));
		background-color: transparent;
	}

	.header {
		line-height: 1em;
	}

	@media screen and (max-width: 600px) {
		h1 {
			font-size: 2.5rem !important;
		}

		.full-hero-container {
			background-position: top left 30% !important;
		}

		nav, .column {
			padding: 1.5em !important;
		}
	}
</style>
