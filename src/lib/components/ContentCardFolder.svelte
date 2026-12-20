<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	// @ts-nocheck

	import ContentCardFolder from '#lib/components/ContentCardFolder.svelte';
	import placeholderImg from '#lib/assets/placeholder.png';
	import { error } from '@sveltejs/kit';
	import { R2_PUBLIC_URL } from '$app/env/public';
	import {categoryIcons} from '#lib/categoryIcons.js';

	let { content, isTopLevel = false, parentId = null } = $props();
	let isOpen = $state(false);
	let contents = $state([]);
	let isFolder = $derived(content.filetype.startsWith('folder'));
	let isRichText = $derived(content.filetype === 'text/richtext');
	let isCategoryFolder = $derived(content.filetype === 'folder');
	let href = $derived(content.storage_key ? `/file/${content._id.$oid}` : `/folder/${content._id.$oid}`);
	let categoryIcon = $derived(content.filetype === 'folder' ? (categoryIcons[content.filename] ?? 'fa-folder') : null);

	// https://svelte.dev/docs/svelte/$derived needed to review this for a hot sec hehe
	let thumbSrc = $derived.by(() => {
		// folders/worlds: use their chosen preview image
		if (content.preview_img) {
			return `${R2_PUBLIC_URL}/${content.preview_img}`;
		}

		// uploaded images: show the image itself
		if (content.filetype?.startsWith('image/') && content.storage_key) {
			return `${R2_PUBLIC_URL}/${content.storage_key}`;
		}

		// everything else: no thumbnail (placeholder gets put instead)
		return null;
	});
	// the fallback
	let previewSrc = $derived(thumbSrc ?? placeholderImg);

	function getContentsPath(folder = content) {
		if (folder.filetype === 'folder/world') return `/worlds/${folder._id['$oid']}/`;

		const parentPath = folder.filepath[0] ?? '/';
		if (folder.filetype === 'folder') return `${parentPath}${folder.filename}/`;
		return `${parentPath}${folder._id.$oid}/`;
	}

	async function getFolderContents(folder) {
		const response = await fetch(
			`/api/folder_structure?filepath=${encodeURIComponent(getContentsPath(folder))}`
		);
		if (!response.ok) error(500, "Couldn't load folder");
		return response.json();
	}

	async function getDisplayContents(items, parentId) {
		// This funct gets rid of the "customs" category folder in the children display so that custom folders look
		// like direct children of the original folder (so it's the same level as characters, stories, etc)
		// NOTE: customs folders are displayed as "folders" in wiki view
		// Returns the array of contents to be displayed
		const displayContents = [];
		for (const item of items) {
			if (item.filetype == 'folder' && item.filename == 'customs') {
				const customContents = await getDisplayContents( await getFolderContents(item), parentId);
				for (const customContent of customContents) {
					displayContents.push(customContent);
				}
			} else {
				displayContents.push({ content: item, parentId });
			}
		}
		return displayContents;
	}

	async function toggleFolder() {
		if (isOpen == true) {
			isOpen = !isOpen;
			return;
		}

		contents = await getDisplayContents(await getFolderContents(content), content._id.$oid);
		isOpen = !isOpen;
	}
	
</script>

<!-- Top-level folders use a card, everything nested stays in the card and don't make new one -->
{#if isTopLevel}
	<div class="card">
		<div class="card-content p-3">
			<div class="is-flex is-align-items-center folder-top-row">
				<div class="is-hidden-mobile mr-3"> 
					<!-- removing the folder pic from mobile view -->
					{#if thumbSrc}
						<figure class="image is-48x48 mr-1">
							<img src={thumbSrc} alt="" style="object-fit: cover; height: 100%;" />
						</figure>
					{:else if categoryIcon}
						<span class="icon is-large">
							<i class="fas {categoryIcon} fa-2x"></i>
						</span>
					{:else}
						<span class="icon">
							<i class="fas fa-folder fa-2x"></i>
						</span>
					{/if}
				</div>

				<div class="is-flex-grow-1">
					<span>{#if content.starred}<i class="fa-solid fa-star has-text-grey-light"></i>{:else}{/if}</span>
					{#if isCategoryFolder}
						{#if parentId}
							<a data-sveltekit-preload-data href="/folder/{parentId}#category-{content._id.$oid}" class="title is-5">
								{#if content.filename == 'customs'}folders{:else}{content.filename}{/if}
							</a>
						{:else}
							<span class="title is-5">{#if content.filename == 'customs'}folders{:else}{content.filename}{/if}</span>
						{/if}
					{:else}
						<a href={href} class="title is-5">{#if content.filename == 'customs'}folders{:else}{content.filename}{/if}</a>
					{/if}
					{#if content.description}
						<p class="subtitle is-6">{content.description}</p>
					{/if}
				</div>

				<button
					class="button is-white"
					type="button"
					onclick={toggleFolder}
					aria-expanded={isOpen}
					aria-label={isOpen}
				>
					<span class="icon">
						<i class='fas fa-chevron-down'></i>
					</span>
				</button>
			</div>

			{#if isOpen}
				<div class="folder-children">
					{#if contents.length === 0}
						<div class="folder-header p-2 is-flex is-align-items-center is-gray">
							<span class="icon ml-5">
								<i class="fa-regular fa-file"></i>
							</span>
							<span>Empty folder</span>
						</div>
					{:else}
						{#each contents as item (item.content._id.$oid)}
							<ContentCardFolder content={item.content} parentId={item.parentId} />
						{/each}
					{/if}
				</div>
			{/if}
		</div>
	</div>
{:else}
<!-- each folder layer goes right slightly more (idk what happens if it gets super nested)-->
	<div class="ml-2"> 
		{#if isFolder}
			<div class="folder-header is-flex is-align-items-center">
				<button
					class="button is-white"
					type="button"
					onclick={toggleFolder}
					aria-expanded={isOpen}
					aria-label={isOpen}
				>
					<span class="icon">
						<i class='fas fa-chevron-down'></i>
					</span>
				</button>

				<!-- unsure if we want a teenytiny previewimg so im keeping this commented out -->
				<!-- {#if thumbSrc}
					<figure class="image is-24x24 mr-1">
						<img src={thumbSrc} alt="" style="object-fit: cover; height: 100%;" />
					</figure> -->

				{#if categoryIcon}
					<span class="icon has-text-grey">
						<i class="fas {categoryIcon}"></i>
					</span>
				{:else}
					<span class="icon">
						<i class={isOpen ? 'fas fa-folder-open' : 'fas fa-folder'}></i>
					</span>
				{/if}
				{#if isCategoryFolder && parentId}
					<a data-sveltekit-preload-data href="/folder/{parentId}#category-{content._id.$oid}" class="has-text-weight-bold has-text-black">
						{content.filename}
					</a>
				{:else}
					<a href="/folder/{content._id.$oid}" class="has-text-weight-bold has-text-black">
						{content.filename}
					</a>
				{/if}
			</div>
		{:else}
			<div class="folder-header is-flex is-align-items-center">
				<button class="button is-white is-invisible" type="button" disabled>
					<span class="icon"></span>
				</button>

				<!-- img icon -->
				{#if thumbSrc}
					<figure class="image is-48x48 mr-1">
						<img src={thumbSrc} alt="" style="object-fit: cover; height: 100%;" />
					</figure>
				{:else}
					<span class="icon has-text-grey">
						<i class="fa-regular fa-file-alt"></i>
					</span>
				{/if}

				{#if isRichText && parentId}
				<!-- go to parent folder, place where it is located (do we want this logic for anything else?) -->
					<a data-sveltekit-preload-data href="/folder/{parentId}#content-{content._id.$oid}" class="has-text-black">
						{content.filename}
					</a>
				{:else if content.storage_key}
					<a href={href} class="has-text-black">{content.filename}</a>
				{:else}
					<span>{content.filename}</span>
				{/if}
			</div>
		{/if}

		{#if isFolder && isOpen}
			<div class="folder-children ml-2 tree-line">
				{#each contents as item (item.content._id.$oid)}
					<ContentCardFolder content={item.content} parentId={item.parentId} />
				{/each}
				{#if contents.length === 0}
					<div class="folder-header p-2 is-flex is-align-items-center is-gray">
						<span class="icon ml-5">
							<i class="fa-regular fa-file"></i>
						</span>
						<span>Empty folder</span>
					</div>
				{/if}
			</div>
			{/if}
		</div>
{/if}

<style>
	.folder-header {
		width: 100%;
	}

	.folder-top-row .title {
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.tree-line {
		margin-left: 0.3rem;
		padding-left: 0.5rem;
		border-left: 1px solid #b8b8b8;
	}

	@media (max-width: 400px) {
		.folder-children {
			margin-left: 0;
		}
	}
</style>
