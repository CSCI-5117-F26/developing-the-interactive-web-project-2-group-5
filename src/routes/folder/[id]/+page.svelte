<script>
	// @ts-nocheck
	import ContentCardFolder from '#lib/components/ContentCardFolder.svelte';
	import placeholderImg from '#lib/assets/placeholder.png';
	import EditableFolderText from '#lib/components/EditableFolderText.svelte';
	import ContentText from '#lib/components/ContentText.svelte';
	import ContentCarousel from '#lib/components/ContentCarousel.svelte';
	import { uploadPreview } from '#lib/upload.js';
	import { typeColor } from '#lib/typeColors.js';

	import { page } from '$app/state';
	import { error } from '@sveltejs/kit';
	import { refreshAll, goto, afterNavigate } from '$app/navigation';
	import { onMount, tick } from 'svelte';
	import { R2_PUBLIC_URL } from '$app/env/public';
	import CreateTextContentModal from '#lib/components/create/CreateTextContentModal.svelte';
	import DeleteButton from '#lib/components/DeleteButton.svelte';
	import Reorder from '#lib/components/Reorder.svelte';
	import UpdateAccessedTime from '#lib/components/UpdateAccessedTime.svelte';
	import EllipsisMenu from '#lib/components/EllipsisMenu.svelte';

	let { data } = $props();

	const folder = $derived(data.folder);
	let subfolders = $derived(
		data.subfolders
			.sort((a, b) => a.order - b.order)
			.map((folder) => ({
				...folder,
				id: folder._id.$oid
			}))
	);
	let deleteModalActive = $state('');
	let reorderModalActive = $state('');

	let showCreateTextModal = $derived(page.url.searchParams.get('modal') === 'create-textContent');

	let fileTypeColor = $derived(
		typeColor[folder.filetype.split('/')[1]] ?? {
			fill: 'var(--purple-light)',
			outline: 'var(--purple-outline)'
		}
	);

	// It seems that the components on the page don't load fast enough for when you click on the link to the
	// category/content #s. Current measure is to wait and manually send user to the url. Other idea: maybe
	// use bind on the components to check for their existence as a trigger to goto
	let milliseconds = $state(300);
	$effect(() => {
		window.scrollTo(0, 0);
		setTimeout(() => {
			goto(page.url.href);
		}, milliseconds);
	});

	function onDelete(item) {
		subfolders = subfolders.filter((folder) => folder._id != item._id);
	}

	async function toggleStarred() {
		const response = await fetch(`/api/update_folder`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ id: folder._id.$oid, data: { starred: !folder.starred } })
		});

		if (!response.ok) {
			error(500, 'Failed to star/unstar item');
		} else {
			await refreshAll();
		}
	}

	async function changePosition(e) {
		const position = e.currentTarget.value;
		const response = await fetch(`/api/update_folder`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ id: folder._id.$oid, data: { preview_position: position } })
		});

		if (!response.ok) {
			error(500, 'Could not save position');
		} else {
			await refreshAll();
		}
	}

	let previewError = $state('');

	async function changePreview(e) {
		const file = e.currentTarget.files[0];
		if (!file) return;
		previewError = '';
		try {
			await uploadPreview(file, folder._id.$oid);
			await refreshAll(); // reloading folder so image shows
		} catch (err) {
			previewError = err.message;
		}
	}
</script>

{#key subfolders}
	<UpdateAccessedTime {folder}></UpdateAccessedTime>
{/key}

<!-- <BackButton></BackButton> -->
<div class="section pt-0 pb-6 px-6">
<!-- <div class="column is-full px-0 pb-4">
		<div class="level is-mobile">
			<div class="level-left"></div>
			<div class="level-right">
				<div class="level-item">

				</div>
			</div>
		</div>
	</div> -->
	<DeleteButton {folder} bind:active={deleteModalActive} showTrigger={false}></DeleteButton>
	<Reorder items={subfolders} bind:active={reorderModalActive}></Reorder>

	<div class="img-container p-4 m-0 columns">
	<div class="column is-one-third">
		<div class="pb-4 is-flex is-justify-content-center">
			<figure class="image is-square">
				{#if folder.preview_img}
					<img
						src={`${R2_PUBLIC_URL}/${folder.preview_img}`}
						alt={folder.filename}
						style="object-fit: cover; object-position: {folder.preview_position ?? 'center'};"
					/>
				{:else}
					<div
						class="is-flex is-flex-direction-column is-align-items-center is-justify-content-center has-background-light p-4"
						style="position: absolute; inset: 0; border-radius: 0.5em; border: 0.01em solid var(--secondary-color); color: var(--text-color3)"
					>
						<input
							style="width: 100%; height: 100%;"
							type="file"
							accept="image/*"
							onchange={changePreview}
							hidden
						/>
						<i class="fas fa-plus fa-4x has-text-grey p-4 is-size-3"></i> Add Image
					</div>
				{/if}
			</figure>
		</div>
		<!-- the "image crop" (centered image is default) -->
		<!-- https://bulma.io/documentation/form/select/ -->

		<div class="pb-5 is-flex is-justify-content-center">
			<label class="button mt-2 is-small" style="color: var(--text-color2)">
				Change image
				<input type="file" accept="image/*" onchange={changePreview} hidden />
			</label>
			{#if folder.preview_img}
				<div class="select mt-2  is-small">
					<select
						style="border-radius:0.325em; border: 0.01em solid var(--secondary-color); color: var(--text-color2)"
						value={folder.preview_position ?? 'center'}
						onchange={changePosition}
						class="has-text-weight-medium"
					>
						<option value="top">Show top</option>
						<option value="center">Show center</option>
						<option value="bottom">Show bottom</option>
					</select>
				</div>
			{/if}
		</div>
		</div>
		<!-- end col -->

		<div class="columns column auto">
		<div class="column is-four-fifths">

			{#if previewError}<p class="help is-danger">{previewError}</p>{/if}
			<div id="foldername" class="container">
				<h1 class="title">
					<EditableFolderText folderId={folder._id.$oid} type="filename" text={folder.filename}
					></EditableFolderText>
				</h1>
			</div>

			<div class="is-flex py-2 my-1">
				{#if folder.filetype.split('/')[1]}
					<div
						class="filetype-note"
						style="background-color: {fileTypeColor.fill}; border: 0.01em solid {fileTypeColor.outline};"
					>
						<p class="truncate subtitle is-6 m-0" style="color: {fileTypeColor.outline}">
							{folder.filetype.split('/')[1]}
						</p>
					</div>
				{/if}
			</div>
			<div id="description" class="container">
				<p>
					<EditableFolderText folderId={folder._id.$oid} type="description" text={folder.description}
					></EditableFolderText>
				</p>
			</div>
		</div>
	<!-- end col inner inner -->
		<div class="column auto">
			<EllipsisMenu
				options={[
					{
						label: folder.starred === true ? 'Remove from starred' : 'Add to starred',
						action: () => {
							toggleStarred();
						}
					},
					{
						label: 'Move',
						href: '?modal=move-folder',
						disabled: ['folder', 'folder/world'].includes(folder.filetype)
					},
					{ label: 'Reorder', action:  () => (reorderModalActive = 'is-active') },
					{ label: 'Delete', action: () => (deleteModalActive = 'is-active') }
				]}
			/>
		</div>
	</div>
	
	</div>
<!-- end BIG header col -->
<!-- <div> -->
	{#each subfolders as subfolder}
		<!-- allow navigation to each elemnt on page with unique id -->
		{#if subfolder.filetype == 'text/richtext'}
			<div id="content-{subfolder._id.$oid}" class="pt-4">
				<ContentText content={subfolder} {onDelete}></ContentText>
			</div>
		{:else if ['items', 'characters', 'locations', 'relationships', 'media', 'stories'].includes(subfolder.filename)}
			{#key subfolders}
				<div id="category-{subfolder._id.$oid}" class="pt-4">
					<ContentCarousel content={subfolder}></ContentCarousel>
				</div>
			{/key}
		{:else}
			<div id="category-{subfolder._id.$oid}" class="pt-4">
				<ContentCardFolder content={subfolder} isTopLevel={true} parentId={folder._id.$oid}
				></ContentCardFolder>
			</div>
		{/if}
	{/each}

	{#if folder.filetype === 'folder' || folder.filetype.startsWith('folder/')}
		<a
			class="box has-text-weight-bold is-flex is-align-items-center mt-5"
			href="?modal=create-textContent"
		>
			<span class="icon mr-1"><i class="fas fa-solid fa-plus"></i></span>
			Create text content
		</a>
	{/if}

	{#if showCreateTextModal}
		<CreateTextContentModal parentId={folder._id.$oid}></CreateTextContentModal>
	{/if}
</div>

<style>
	figure {
		width: 80%;
	}

	#description,
	#foldername {
		text-wrap: wrap;
		overflow-wrap: anywhere;
		white-space: wrap;
		width: 100%;
	}

	.img-container {
		overflow: hidden;
		width: 100%;
	}

	@media screen and (max-width: 768px) {
		figure {
			width: 100% !important;
		}

		.img-container {
			padding: 0em 0em 2em 0em !important;
		}

		#description,
		#foldername {
			width: 100%;
		}
	}
</style>
