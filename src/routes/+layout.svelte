<script>
	import MobileNavBar from '#lib/components/mobileNavBar.svelte';
	import Search from '../lib/components/Search.svelte';
	import ContentGrid from '#lib/components/ContentGrid.svelte';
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

{#if $session.data}
	<Search></Search>
	<MobileNavBar></MobileNavBar>
{/if}

{@render children()}
