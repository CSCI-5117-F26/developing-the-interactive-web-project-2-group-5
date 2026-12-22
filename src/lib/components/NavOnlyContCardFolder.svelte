<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	// @ts-nocheck

	import NavOnlyContCardFolder from '#lib/components/NavOnlyContCardFolder.svelte';
	import { error } from '@sveltejs/kit';
	import { categoryIcons } from '#lib/categoryIcons.js';

	let { content, parentId = null } = $props();
	let isOpen = $state(false);
	let contents = $state([]);
	let isFolder = $derived(content.filetype.startsWith('folder'));
	let isRichText = $derived(content.filetype === 'text/richtext');
	let isCategoryFolder = $derived(content.filetype === 'folder');
	let isRelationship = $derived(content.filetype === 'relationship');
	let displayTitle = $derived(getTitle());
	let href = $derived((isCategoryFolder && parentId) ? `/folder/${parentId}#category-${content._id.$oid}`
			: isRelationship ? `/folder/${content.other_subject_id}`
			: content.storage_key ? `/file/${content._id.$oid}` : `/folder/${content._id.$oid}`
	);
	let categoryIcon = $derived(
		content.filetype === 'folder' ? (categoryIcons[content.filename] ?? 'fa-folder') : null
	);

	function getTitle(){
		let title = content.filename;
		if (isRelationship){
			title = content.subject_name + ' & ' + content.other_subject_name;
		}
		else if (content.filename === 'customs'){
			title = 'folders';
		}
		return title;
	}

	function getContentsPath(folder = content) {
		if (folder.filetype == 'folder/world') return `/worlds/${folder._id['$oid']}/`;

		const parentPath = folder.filepath[0] ?? '/';
		if (folder.filetype == 'folder') return `${parentPath}${folder.filename}/`;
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
		// This funct gets rid of the "customs" category folder in the display so that custom folders look
		// like direct children of the original folder (so it's the same level as characters, stories, etc)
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

{#if isFolder}
	<div class="folder-header is-flex is-align-items-center">
		<button
			class="folder-toggle is-flex is-justify-content-center is-align-items-center"
			type="button"
			onclick={toggleFolder}
			aria-expanded={isOpen}
			aria-label={isOpen}
			style="height: 100% !important;"
		>
			<span class="icon" is-flex>
				<!-- {#if categoryIcon}
					<i class="fa-solid {categoryIcon}"></i>
				{:else}
					<i class={isOpen ? 'fa-regular fa-folder-open' : 'fa-regular fa-folder'}></i>
				{/if} -->
				<i class="fa-solid fa-chevron-down" style="color: var(--text-color2)"></i>
			</span>
		</button>
		{#if isCategoryFolder}
			{#if parentId}
				<a
					data-sveltekit-preload-data
					href="/folder/{parentId}#category-{content._id.$oid}"
					class="folder-title has-text-weight-medium is-size-7" style="white-space: nowrap; text-overflow: unset; overflow:unset; width: 100%"
				>
					{displayTitle}
				</a>
			{:else}
				<span class="folder-title has-text-weight-medium is-size-7">{displayTitle}</span>
			{/if}
		{:else}
			<a href="/folder/{content._id.$oid}" class="folder-title has-text-weight-medium is-size-7">
				{displayTitle}
			</a>
		{/if}
	</div>
	{#if isFolder && isOpen}
		<div class="tree-line">
			{#each contents as item (item.content._id.$oid)}
				<NavOnlyContCardFolder content={item.content} parentId={item.parentId} />
			{/each}
		</div>
	{/if}
{:else}
	<div class="folder-header is-flex is-align-items-center my-1">
		{#if isRelationship}
			<span class="icon is-small" style="height: 24px; width: 24px;">
				<i class="fa-regular fa-note-sticky"></i>
			</span>
		{:else}
			<span class="icon is-small" style="height: 24px; width: 24px;">
				<i class="fa-regular fa-file-alt"></i>
			</span>
		{/if}

		{#if isRelationship}
			<a {href} class="folder-title is-size-7"> {displayTitle}</a>
		{:else if isRichText && parentId}
			<a
				data-sveltekit-preload-data
				href="/folder/{parentId}#content-{content._id.$oid}"
				class="folder-title is-size-7"
			>
				{displayTitle}
			</a>
		{:else if content.storage_key}
			<a {href} class="folder-title is-size-7"> {displayTitle} </a>
		{:else}
			<span class="folder-title is-size-7">{displayTitle}</span>
		{/if}
	</div>
{/if}

<style>
	.folder-header {
		width: 100%;
		height: 100%;
		display: flex;
		align-items: center;
		text-align: left;
	}

	.folder-toggle {
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
	}

	.tree-line {
		margin-left: 0.7em;
		padding-left: 1em;
		border-left: 1px solid #b8b8b8;
	}

	.folder-title {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	a {
		color: var(--text-color2);
	}
</style>
