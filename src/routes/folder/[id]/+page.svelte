<script>
	// @ts-nocheck
	import ContentCardFolder from '#lib/components/ContentCardFolder.svelte';
	import BackButton from '#lib/components/BackButton.svelte';
	import placeholderImg from '#lib/assets/placeholder.png';
	import EditableFolderText from '#lib/components/EditableFolderText.svelte';
	import ContentText from '#lib/components/ContentText.svelte';
	import ContentCarousel from '#lib/components/ContentCarousel.svelte';
	import { uploadPreview } from '#lib/upload.js';

	import { page } from '$app/state';
	import { error } from '@sveltejs/kit';
	import { refreshAll, goto, afterNavigate } from '$app/navigation';
	import { onMount, tick } from 'svelte';
	import { R2_PUBLIC_URL } from '$app/env/public';
	import CreateTextContentModal from '#lib/components/create/CreateTextContentModal.svelte';
	import DeleteButton from '#lib/components/DeleteButton.svelte';
	import UpdateAccessedTime from '#lib/components/UpdateAccessedTime.svelte';
	import EllipsisMenu from '#lib/components/EllipsisMenu.svelte';

	let { data } = $props();

	const folder = $derived(data.folder);
	let subfolders = $derived(data.subfolders);
	let deleteModalActive = $state('');
	import { page } from '$app/state';
	import { error } from '@sveltejs/kit';
	import { goto } from '$app/navigation';
	import { onMount, tick } from 'svelte';
	import { R2_PUBLIC_URL } from '$app/env/public';
	import CreateTextContentModal from '#lib/components/create/CreateTextContentModal.svelte';
	import DeleteButton from '#lib/components/DeleteButton.svelte';
	import UpdateAccessedTime from '#lib/components/UpdateAccessedTime.svelte';
	import EllipsisMenu from '#lib/components/EllipsisMenu.svelte';
	import { dndzone } from 'svelte-dnd-action';
	import { flip } from 'svelte/animate';
	import { dragHandleZone, dragHandle } from 'svelte-dnd-action';

	const flipDurationMs = 200;

	let { data } = $props();
	// https://dev.to/isaachagoel/drag-and-drop-with-svelte-using-svelte-dnd-action-4554
	// https://github.com/isaacHagoel/svelte-dnd-action
	// holy just realized the libraby maker is the dev poster
	const folder = $derived(data.folder);

	let subfolders = $derived(
		data.subfolders
			.sort((a, b) => a.order - b.order)
			.map((folder) => ({
				...folder,
				id: folder._id.$oid
			}))
	);
	function handleSort(e) {
		subfolders = e.detail.items;
	}

	async function handleFinalize(e) {
		subfolders = e.detail.items.map((item, order) => ({
			...item,
			order
		}));
		const req = subfolders.map(({ id, filename, order }) => ({ id, filename, order }));

		const response = await fetch(`/api/update_order`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({
				req
			})
		});

		if (!response.ok) {
			error(500, 'Failed to update order');
		}
	}

	let deleteModalActive = $state('');

	let showCreateTextModal = $derived(page.url.searchParams.get('modal') === 'create-textContent');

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
	<div class="column is-full">
		<div class="level is-mobile">
			<div class="level-left"></div>
			<div class="level-right">
				<div class="level-item">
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
							{ label: 'Delete', action: () => (deleteModalActive = 'is-active') }
						]}
					/>
				</div>
			</div>
		</div>
	</div>
	<DeleteButton {folder} bind:active={deleteModalActive} showTrigger={false}></DeleteButton>

	<div class="container" style:width="25%">
		<figure class="image is-square">
			<img
				src={folder.preview_img ? `${R2_PUBLIC_URL}/${folder.preview_img}` : placeholderImg}
				alt={folder.filename}
				style="object-fit: cover; object-position: {folder.preview_position ?? 'center'};"
			/>
		</figure>
		<label class="button is-small mt-2">
			Change image
			<input type="file" accept="image/*" onchange={changePreview} hidden />
		</label>
		<!-- the "image crop" (centered image is default) -->
		<!-- https://bulma.io/documentation/form/select/ -->
		{#if folder.preview_img}
			<div class="select is-small mt-2">
				<select value={folder.preview_position ?? 'center'} onchange={changePosition}>
					<option value="top">Show top</option>
					<option value="center">Show center</option>
					<option value="bottom">Show bottom</option>
				</select>
			</div>
		{/if}
		{#if previewError}<p class="help is-danger">{previewError}</p>{/if}
	</div>

	<div id="foldername" class="container has-text-centered">
		<h1 class="title">
			<EditableFolderText folderId={folder._id.$oid} type="filename" text={folder.filename}
			></EditableFolderText>
		</h1>
	</div>

	<div id="description" class="container has-text-centered">
		<p>
			<EditableFolderText folderId={folder._id.$oid} type="description" text={folder.description}
			></EditableFolderText>
		</p>
	</div>
	<section
		use:dragHandleZone={{ items: subfolders, flipDurationMs }}
		onconsider={handleSort}
		onfinalize={handleFinalize}
	>
		{#each subfolders as subfolder, order (subfolder.id)}
			<!-- allow navigation to each elemnt on page with unique id -->
			{#if subfolder.filetype == 'text/richtext'}
				<div id="content-{subfolder._id.$oid}">
					<ContentText content={subfolder} move={true} {onDelete}></ContentText>
				</div>
			{:else if ['items', 'characters', 'locations', 'relationships', 'media'].includes(subfolder.filename)}
				{#key subfolders}
					<div id="category-{subfolder._id.$oid}">
						<ContentCarousel content={subfolder} move={true}></ContentCarousel>
					</div>
				{/key}
			{:else}
				<div id="category-{subfolder._id.$oid}">
					<ContentCardFolder
						content={subfolder}
						isTopLevel={true}
						move={true}
						parentId={folder._id.$oid}
					></ContentCardFolder>
				</div>
			{/if}
		{/each}
	</section>
	{#if folder.filetype === 'folder' || folder.filetype.startsWith('folder/')}
		<a
			class="box has-text-weight-bold is-flex is-align-items-center"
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

<!-- <style>
	.section {
		border-radius: 1em 0 0 0;
		overflow-y: auto;
		height: 90%;
	}
</style> -->
