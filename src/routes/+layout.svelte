<script>
	// @ts-nocheck
	import '#lib/style.css';
	import favicon from '#lib/assets/real_chungus.png'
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
	import { signInEmail, signUpEmail } from 'better-auth/api';
	import { goto } from '$app/navigation';
	import { error, invalid } from '@sveltejs/kit';

	const session = $derived(authClient.useSession());

	/** @type {{children: import('svelte').Snippet}} */

	let { children, data } = $props();
	let showCreateFolderModal = $derived(page.url.searchParams.get('modal') === 'create-folder');
	let showFileUploadModal = $derived(page.url.searchParams.get('modal') === 'file-upload');
	let showMoveFolderModal = $derived(page.url.searchParams.get('modal') === 'move-folder');
	let showCamera = $derived(page.url.searchParams.get('modal') === 'camera');
	let worlds = $derived(data.worlds);

	let open = $state(false);
	function toggleMenu() {
		open = !open;
	}

	async function logout() {
		const res = await authClient.signOut({
			fetchOptions: {
				onSuccess: () => {
					goto('/account/login');
				},
				onError: () => {
					console.log('ERROR: Failed to log out.');
				}
			}
		});
	}
</script>

<svelte:head>
	<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bulma@1.0.4/css/bulma.min.css" />
	<link
		rel="stylesheet"
		href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css"
	/>
	<link rel="icon" href={favicon} />
</svelte:head>

{#if showCreateFolderModal}
	{#await data.folder_locations then folders}
		<CreateFolderModal {folders}></CreateFolderModal>
	{/await}
{:else if showFileUploadModal}
	{#await data.folder_locations then folders}
		<FileUploadModal {folders}></FileUploadModal>
	{/await}
{:else if showMoveFolderModal}
	{#await data.folder_locations then folders}
		<MoveFolderModal {folders} sourcePathItems={data.source_path_items}></MoveFolderModal>
	{/await}
{:else if showCamera}
	{#await data.folder_locations then folders}
		<Camera {folders}></Camera>
	{/await}
{/if}

<div class="layout">
	{#if $session.data}
		<!-- <h1>YE FILE UPLOAD:</h1>  -->
		<!-- <FileUpload onuploaded={(f) => console.log('saved:', f)}  -->
		<NavBar style="height: 100dvh;" contents={worlds} />
	{/if}

	{#if !$session.isPending}
		<main class="main">
			<!-- <h1>YE FILE UPLOAD:</h1>
    <FileUpload onuploaded={(f) => console.log('saved:', f)} /> -->
			{#if $session.data}
				<div class="search-head is-flex is-justify-context-center is-align-items-center">
					<Search></Search>
					<div class="dropdown is-right mr-3" style="z-index: 105" class:is-active={open}>
						<div class="dropdown-menu" role="menu">
							<div class="dropdown-content">
								<button
									class="dropdown-item has-text-danger has-text-weight-medium"
									type="button"
									onclick={logout}
								>
									<i class="fa-solid fa-arrow-right-from-bracket mr-2"></i>Logout
								</button>
							</div>
						</div>
						<div class="dropdown-trigger">
							<button
								aria-label="dropdown"
								class=" account-img is-hidden-mobile"
								onclick={toggleMenu}
							>
								<i
									class="fa-solid fa-circle-user"
									style="width: 100%; height: 100%; color: var(--background-color3);"
								></i>
							</button>
						</div>
					</div>
				</div>
			{/if}

			{@render children()}

			{#if $session.data}
				<div class="add">
					<AddButton />
				</div>
			{/if}
		</main>
	{/if}
</div>

<style>
	.add {
		position: fixed;
		bottom: 2em;
		right: 2em;
		z-index: 100;
	}
	.layout {
		display: flex;
		width: 100%;
		height: 100vh;
		min-width: 0;
		min-height: 0;
	}

	:global(html, body) {
		margin: 0;
		padding: 0;
		overflow-x: hidden;
	}
	.main {
		flex: 1;
		width: 100%;
		max-height: 100%;
		overflow: hidden;
		background-color: var(--background-color2);
	}

	.account-img {
		border-radius: 50%;
		width: 32px;
		height: 32px;
		background-color: var(--background-color);
	}

	.search-head {
		position: sticky;
		top: 0;
		z-index: 100;
		background-color: var(--background-color2);
	}

	@media screen and (max-width: 768px) {
		.add {
			bottom: 6em;
			right: 1em;
		}
		.layout {
			display: flex;
			flex-direction: column-reverse;
		}
	}
</style>
