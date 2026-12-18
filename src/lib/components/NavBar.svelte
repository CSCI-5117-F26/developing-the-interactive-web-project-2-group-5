<!--
@component
desktop nav bar-->

<script>
	let { contents } = $props();
	let world = $derived(contents.world);
	import NavOnlyContCardFolder from '#lib/components/NavOnlyContCardFolder.svelte';
</script>

<div class="content p-4">
	<a class="is-hidden-mobile" href="/home"><h1>Curio</h1></a>
	<aside class="menu">
		<a href="/home" class="menu-label"><div class="icon"><i class="fa-solid fa-house"></i></div><div class="nav-label">Home</div></a>
		<a class="menu-label" href="/recent"><div class="icon"><i class="fa-solid fa-clock-rotate-left"></i></div><div class="nav-label">Recent</div></a>
		<a class="menu-label" href="/starred"><div class="icon"><i class="fa-solid fa-star"></i></div><div class="nav-label">Starred</div></a>
		<a class="menu-label is-hidden-tablet is-hidden-desktop" href="/settings"><div class="icon"><i class="fa-solid fa-gear"></i></div><div class="nav-label">Settings</div></a>
		<hr class="is-hidden-mobile" />
		<div class="worlds">
			<p class="menu-label">Worlds</p>

			<ul class="menu-list">
				{#await contents then worlds}
					{#each worlds as world (world._id['$oid'])}
						<li><NavOnlyContCardFolder content={world} /></li>
					{/each}
				{/await}
			</ul>
		</div>
	</aside>
</div>

<style>
	@media screen and (min-width: 768px) {
		.menu-label {
			display: flex;
			text-align: left;
			align-items: center;
		}
		li {
			list-style: none;
		}

		.content {
			width: 15%;
			display: flex;
			flex-direction: column;
			min-height: 100dvh;
			margin: 0;
			background-color: var(--primary-color);
		}

		.nav-label {
			padding-left: 0.5em;
		}
		
	}
	@media screen and (max-width: 768px) {
		.menu {
			position: fixed;
			bottom: 0;
			left: 0;
			width: 100%;
			padding: 1em 0;
			display: flex;
			flex-direction: row;
			justify-content: space-evenly;
			align-items: center;
			z-index: 100;
			background-color: rgb(208, 208, 208);
		}
		.menu-label {
			flex: 1 1 10px;
			margin: 0 !important;
			text-align: center;
		}

		.worlds {
			display: none;
		}

		.nav-label {
			padding-left: 0em;
		}

		.icon {
			font-size: 1.25rem !important;
		}
		.content {
			margin: 0; 
			padding: 0 !important;
		}
	}
</style>
