<script>
	import MobileNavBar from '#lib/components/mobileNavBar.svelte';
	import DesktopNavBar from '#lib/components/DesktopNavBar.svelte';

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

<!-- <MobileNavBar></MobileNavBar> -->
<DesktopNavBar></DesktopNavBar>

{@render children()}
