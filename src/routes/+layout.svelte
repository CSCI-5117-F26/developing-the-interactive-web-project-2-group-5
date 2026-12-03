<script>
	import MobileNavBar from '#lib/components/mobileNavBar.svelte';
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import FileUpload from '#lib/components/FileUpload.svelte';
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

<MobileNavBar></MobileNavBar>
<h1>YE FILE UPLOAD:</h1>
<FileUpload onuploaded={(f) => console.log('saved:', f)} />

{@render children()}
