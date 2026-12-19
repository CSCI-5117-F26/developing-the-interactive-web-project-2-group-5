<!--
@component
desktop nav bar-->

<script>
	// @ts-nocheck
	let { contents } = $props();
	let world = $derived(contents.world);
	import NavOnlyContCardFolder from '#lib/components/NavOnlyContCardFolder.svelte';
</script>

<div class=" content">
	<aside class="menu">
		<a href="/home" class="menu-label">Home</a>
		<a class="menu-label" href="/recent">Recent</a>
		<a class="menu-label" href="/starred">Starred</a>
		<hr class="" />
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
			display: block;
			margin: 1rem;
			align-items: stretch;
		}
		.menu {
			padding: 10px;
		}
		li {
			list-style: none;
		}

		.content {
			width: 15%;
			position: fixed;
			display: flex;
			flex-direction: column;
			min-height: 100dvh;
			padding: 0;
			margin: 0;
		}
	}
	@media screen and (max-width: 768px) {
		.menu {
			position: fixed;
			bottom: 0;
			left: 0;
			width: 100%;
			padding: 15px;
			display: flex;
			flex-direction: row;
			justify-content: space-evenly;
			align-items: center;
			z-index: 100;
			background-color: rgb(208, 208, 208);
		}
		.menu-label {
			margin: 0 !important;
			text-align: center;
		}

		.worlds {
			display: none;
		}
	}
</style>
