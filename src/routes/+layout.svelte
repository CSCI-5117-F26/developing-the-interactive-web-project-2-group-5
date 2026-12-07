<script>
	// @ts-nocheck

	import MobileNavBar from '#lib/components/mobileNavBar.svelte';
	import DesktopNavBar from '#lib/components/DesktopNavBar.svelte';
	import AddButton from '#lib/components/AddButton.svelte';
	import CreateFolderModal from '#lib/components/create/CreateFolderModal.svelte';
	import FileUploadModal from '#lib/components/create/FileUploadModal.svelte';
	import { page } from '$app/state';

	import FileUpload from '#lib/components/FileUpload.svelte';
	/** @type {{children: import('svelte').Snippet}} */

	let { children, data } = $props();
	let showCreateFolderModal = $derived(page.url.searchParams.get('modal') === 'create-folder');
	let showFileUploadModal = $derived(page.url.searchParams.get('modal') === 'file-upload');
</script>

<svelte:head>
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css" />
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
	/>
</svelte:head>

{#if showCreateFolderModal}
	<CreateFolderModal folders={data.folder_locations}></CreateFolderModal>
{:else if showFileUploadModal}
	<FileUploadModal folders={data.folder_locations}></FileUploadModal>
{/if}

<div class="columns"></div>

<!-- <MobileNavBar></MobileNavBar> -->

<div class="layout">
	<DesktopNavBar></DesktopNavBar>
	<h1>YE FILE UPLOAD:</h1>
    <FileUpload onuploaded={(f) => console.log('saved:', f)} />

	<main class="main">
		{@render children()}
		<AddButton />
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
</style>
