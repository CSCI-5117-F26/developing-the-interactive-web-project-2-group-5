<script>
	// @ts-nocheck

	import MobileNavBar from '#lib/components/mobileNavBar.svelte';
	import Search from '../lib/components/Search.svelte';
	import DesktopNavBar from '#lib/components/DesktopNavBar.svelte';
	import AddButton from '#lib/components/AddButton.svelte';

	import FileUpload from '#lib/components/FileUpload.svelte';
	import { authClient } from '#lib/auth.client.js';
	const session = $derived(authClient.useSession());

	/** @type {{children: import('svelte').Snippet}} */
	let { children } = $props();
</script>

<svelte:head>
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css" />
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
	/>
</svelte:head>

<!-- <div class="columns"></div>

<!-- <MobileNavBar></MobileNavBar> -->

<div class="layout">
	<DesktopNavBar></DesktopNavBar>

	<main class="main">
		{@render children()}
		<AddButton></AddButton>
	</main>
</div>

<style>
	.layout {
		display: flex;
	}
	:global(html, body) {
		margin: 0;
		padding: 0;
	}
	.main {
		flex: 1;
		min-width: 0;
		padding: 20px;
	}
</style> -->
{#if $session.data}
	<Search></Search>
	<MobileNavBar></MobileNavBar>
{/if}

{@render children()}
