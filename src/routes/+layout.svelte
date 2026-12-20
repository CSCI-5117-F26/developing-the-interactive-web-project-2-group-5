<script>
	// @ts-nocheck
	import NavBar from '#lib/components/NavBar.svelte';
	import AddButton from '#lib/components/AddButton.svelte';
	import placeholderImg from '#lib/assets/placeholder.png';
	import CreateFolderModal from '#lib/components/create/CreateFolderModal.svelte';
	import FileUploadModal from '#lib/components/create/FileUploadModal.svelte';
	import MoveFolderModal from '#lib/components/MoveFolderModal.svelte';
	import Camera from '#lib/components/Camera.svelte';
	import { page } from '$app/state';
	import Search from '#lib/components/Search.svelte';

	import FileUpload from '#lib/components/FileUpload.svelte';
	import { authClient } from '#lib/auth.client.js';
	const session = $derived(authClient.useSession());

	/** @type {{children: import('svelte').Snippet}} */

	let { children, data } = $props();
	let showCreateFolderModal = $derived(page.url.searchParams.get('modal') === 'create-folder');
	let showFileUploadModal = $derived(page.url.searchParams.get('modal') === 'file-upload');
	let showMoveFolderModal = $derived(page.url.searchParams.get('modal') === 'move-folder');
	let showCamera = $derived(page.url.searchParams.get('modal') === 'camera');
	let worlds = $derived(data.worlds);
</script>

<svelte:head>
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css" />
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
	/>
</svelte:head>
{#if showCreateFolderModal}
	{#await data.folder_locations then folders}
		<CreateFolderModal folders={folders}></CreateFolderModal>
	{/await}
{:else if showFileUploadModal}
	{#await data.folder_locations then folders}
		<FileUploadModal folders={folders}></FileUploadModal>
	{/await}
{:else if showMoveFolderModal}
	{#await data.folder_locations then folders}
		<MoveFolderModal folders={folders} sourcePathItems={data.source_path_items}></MoveFolderModal>
	{/await}
{:else if showCamera}
	{#await data.folder_locations then folders}
		<Camera folders={folders}></Camera>
	{/await}
{/if}

<div class="layout">
	{#if $session.data}
		<!-- <h1>YE FILE UPLOAD:</h1>  -->
		<!-- <FileUpload onuploaded={(f) => console.log('saved:', f)}  -->
		<NavBar contents={worlds} />
	{/if}

	{#if !$session.isPending}
		<main class="main">
			<!-- <h1>YE FILE UPLOAD:</h1>
    <FileUpload onuploaded={(f) => console.log('saved:', f)} /> -->
			{#if $session.data}
				<div class="is-flex is-justify-context-center is-align-items-center">
					<Search></Search>
					<a class="mr-3 is-hidden-mobile" href="/settings">
						<img class="image is-32x32" src={placeholderImg} alt="pfp" />
					</a>
				</div>
			{/if}
			{@render children()}
			<div class="add">
				<AddButton />
			</div>
		</main>
	{/if}
</div>
<style>
	.add {
		position: fixed;
		bottom: 3rem;
		right: 3rem;
		z-index: 100;
	}
	.layout {
		display: flex;
		width: 100%;
		min-width: 0;
	}
	:global(html, body) {
		margin: 0;
		padding: 0;
		overflow-x: hidden;
	}
	.main {
		flex: 1;
		width: 100%;
		min-width: 0;
	}
	@media screen and (min-width: 768px) {
		.main {
			width: 85%;
			margin-left: 15%;
		}
	}
	@media screen and (max-width: 767px) {
		.main {
			margin-left: 0;
		}
	}
	img {
		border-radius: 50%;
		background-color: aliceblue;
	}
</style>
