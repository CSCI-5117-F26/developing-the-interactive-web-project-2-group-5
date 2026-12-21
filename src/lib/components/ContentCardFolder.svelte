<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	// @ts-nocheck

	import ContentCardFolder from '#lib/components/ContentCardFolder.svelte';
	import EllipsisMenu from '#lib/components/EllipsisMenu.svelte';
	import placeholderImg from '#lib/assets/placeholder.png';
	import { error } from '@sveltejs/kit';
	import { R2_PUBLIC_URL } from '$app/env/public';
	import { categoryIcons } from '#lib/categoryIcons.js';
	import { dragHandle } from 'svelte-dnd-action';

	let { content, isTopLevel = false, parentId = null, children, move = false } = $props();
	let isOpen = $state(false);
	let contents = $state([]);
	let isFolder = $derived(content.filetype.startsWith('folder'));
	let isRichText = $derived(content.filetype === 'text/richtext');
	let isStory = $derived(content.filetype === 'folder/story');
	let isCategoryFolder = $derived(content.filetype === 'folder');
	let href = $derived(
		content.storage_key ? `/file/${content._id.$oid}` : `/folder/${content._id.$oid}`
	);
	let categoryIcon = $derived(
		content.filetype === 'folder' ? (categoryIcons[content.filename] ?? 'fa-folder') : null
	);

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
				const customContents = await getDisplayContents(await getFolderContents(item), parentId);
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
	<div class="card p-3">
		<div class="card-content p-3 is-flex is-justify-content-space-between">
			<div class="text-content is-flex-grow-1">
				<a class="is-flex is-align-items-center folder-top-row" {href}>
					<div class="is-hidden-mobile">
						<!-- removing the folder pic from mobile view -->
						{#if thumbSrc}
							<figure class="image is-48x48 mr-1">
								<img
									src={thumbSrc}
									alt=""
									style="object-fit: cover; object-position: {content.preview_position ??
										'center'}; height: 100%;"
								/>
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

					<div class="truncate px-4">
						<span>
							{#if content.starred}<i class="fa-solid fa-star has-text-grey-light"></i>{:else}{/if}
						</span>
						{#if isCategoryFolder}
							{#if parentId}
								<a
									data-sveltekit-preload-data
									href="/folder/{parentId}#category-{content._id.$oid}"
									class="title is-5"
								>
									{#if content.filename == 'customs'}folders{:else}{content.filename}{/if}
								</a>
							{:else}
								<span class="title is-5">
									{#if content.filename == 'customs'}folders{:else}{content.filename}{/if}
								</span>
							{/if}
						{:else}
							<div class="title is-5">
								{#if content.filename == 'customs'}folders{:else}{content.filename}{/if}
							</div>
						{/if}
						{#if content.description}
							<p class="truncate subtitle is-6">{content.description}</p>
						{/if}
					</div>
				</a>
			</div>
			<div><EllipsisMenu></EllipsisMenu></div>

			<div>
				<button
					class="button is-white"
					type="button"
					onclick={toggleFolder}
					aria-expanded={isOpen}
					aria-label={isOpen}
				>
					<span class="icon">
						<i class="fas fa-chevron-down"></i>
					</span>
				</button>
			</div>
			{#if move}
				<div>
					<button class="button handle" type="button" use:dragHandle aria-label="drag-handle">
						<span class="icon">
							<i class=" fa-solid fa-arrows-up-down"></i>
						</span>
					</button>
				</div>
			{/if}
		</div>

		{#if isOpen}
			<div class="folder-children pb-3">
				{#if contents.length === 0}
					<div class="folder-header py-2 pl-5 is-flex is-align-items-center is-gray">
						<span class="icon">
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
{:else}
	<!-- each folder layer goes right slightly more (idk what happens if it gets super nested)-->
	<div class="ml-4">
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
						<i class="fas fa-chevron-down"></i>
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
					<a
						data-sveltekit-preload-data
						href="/folder/{parentId}#category-{content._id.$oid}"
						class="has-text-weight-bold has-text-black"
					>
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
					<a
						data-sveltekit-preload-data
						href="/folder/{parentId}#content-{content._id.$oid}"
						class="has-text-black"
					>
						{content.filename}
					</a>
				{:else if content.storage_key}
					<a {href} class="has-text-link">{content.filename}</a>
				{:else}
					<span>{content.filename}</span>
				{/if}
			</div>
		{/if}

		{#if isFolder && isOpen}
			<div class="folder-children ml-4 tree-line">
				{#each contents as item (item.content._id.$oid)}
					<ContentCardFolder content={item.content} parentId={item.parentId} />
				{/each}
				{#if contents.length === 0}
					<div class="folder-header ml-5 py-2 is-flex is-align-items-center is-gray">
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
		margin-left: 0;
		border-left: 1px solid #b8b8b8;
	}

	@media (max-width: 400px) {
		.folder-children {
			margin-left: 0;
		}
		.text-content {
			width: 60%;
		}
	}

	.card {
		border: 0.01em solid var(--secondary-color);
		background-color: var(--background-color);
		box-shadow: none;
		min-width: 0;
		overflow: hidden;
	}

	.card-content {
		max-width: 100%;
		overflow: hidden;
	}

	.text-content {
		max-width: 100%;
		overflow: hidden;
	}

	.truncate {
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
	}
</style>
