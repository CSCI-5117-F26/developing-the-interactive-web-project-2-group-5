<!--
@component
desktop nav bar-->

<script>
	import { page } from '$app/state';
	let { contents } = $props();
	let world = $derived(contents.world);
	let currentPath = $derived(page.url.pathname);
	import NavOnlyContCardFolder from '#lib/components/NavOnlyContCardFolder.svelte';
</script>

<div class="content">
	<a class="is-hidden-mobile main-logo px-4 pt-4 pb-0" href="/home"><h1>Curio</h1></a>
	<aside class="menu">
		<div class="p-4 inner-menu">
			<a href="/home" class="menu-label p-2 m-0" class:isActive={currentPath === '/home'}>
				<div class="icon"><i class="fa-solid fa-house"></i></div>
				<div class="nav-label">Home</div>
			</a>
			<a class="menu-label p-2 m-0" href="/recent" class:isActive={currentPath === '/recent'}>
				<div class="icon"><i class="fa-solid fa-clock-rotate-left"></i></div>
				<div class="nav-label">Recent</div>
			</a>
			<a class="menu-label p-2 m-0" href="/starred" class:isActive={currentPath === '/starred'}>
				<div class="icon"><i class="fa-solid fa-star"></i></div>
				<div class="nav-label">Starred</div>
			</a>
			<a
				class="menu-label p-2 m-0 is-hidden-tablet is-hidden-desktop"
				href="/settings"
				class:isActive={currentPath === '/settings'}
			>
				<div class="icon"><i class="fa-solid fa-gear"></i></div>
				<div class="nav-label">Settings</div>
			</a>
			<hr class="is-hidden-mobile" />
		</div>
		<div class="worlds ml-2 p-2">
			<p class="menu-label" style="pointer-events: none">Worlds</p>

			<ul class="menu-list m-0 p-0 is-flex-direction-row">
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
	.main-logo {
		position: sticky;
		width: 100%;
		top: 0;
		background-color: var(--background-color);
	}

	@media screen and (min-width: 768px) {
		aside {
			min-width: 0;
		}

		.menu-label {
			display: flex;
			text-align: left;
			align-items: center;
			border-radius: 0.5em;
			color: var(--text-color2);
		}

		.menu-label:active,
		.isActive {
			background-color: var(--text-color);
			color: var(--background-color);
		}

		.menu-label:not(.isActive):hover {
			background-color: var(--hover-color);
			color: var(--text-color);
		}

		li {
			list-style: none;
		}
		aside {
			min-width: 100%;
			width: fit-content;
		}

		.content {
			max-width: 20%;
			min-width: 20%;
			width: fit-content;
			display: flex;
			flex-direction: column;
			max-height: 100dvh;
			overflow: auto;
			margin: 0;
			background-color: var(--background-color);
			border-right: 0.01em solid var(--secondary-color);
		}

		.nav-label {
			padding-left: 0.5em;
		}

		hr {
			border-top: 0.01em solid var(--secondary-color);
			height: 0.01em;
		}
	}

	@media screen and (max-width: 768px) {
		aside {
			padding: 0em !important;
		}

		.inner-menu {
			padding: 0em !important;
			width: 100%;
			display: flex;
		}

		.inner-menu a {
			padding: 2em !important;
			height: 100%;
		}
		
		.menu {
			position: sticky;
			bottom: 0;
			left: 0;
			width: 100%;
			padding: 1em 0;
			margin: 0em !important;
			display: flex;
			flex-direction: row;
			justify-content: space-evenly;
			align-items: center;
			z-index: 100;
			background-color: var(--background-color);
			border: 0.1em solid var(--secondary-color);
		}
		.menu-label {
			flex: 1 1 10px;
			margin: 0 !important;
			text-align: center;
			font-size: 0.5rem;
			padding: 1.5em 0em !important;
			height: 100%;
		}

		.menu-label:active,
		.isActive {
			color: var(--text-color);
			box-shadow: 0em -0.2em var(--text-color);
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
			margin: 0 !important;
			padding: 0 !important;
		}
	}
</style>
