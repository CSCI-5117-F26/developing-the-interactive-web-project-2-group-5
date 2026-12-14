<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	// @ts-nocheck

	import NavOnlyContCardFolder from '#lib/components/NavOnlyContCardFolder.svelte';
	import { error } from '@sveltejs/kit';

	let { content, parentId = null } = $props();
	let isOpen = $state(false);
	let contents = $state([]);
	let isFolder = $derived(content.filetype.startsWith('folder'));
	let isWorld = $derived(content.filetype === 'folder/world');
	let isRichText = $derived(content.filetype === 'text/richtext');

	function getContentsPath() {
		if (isWorld) return `/worlds/${content._id['$oid']}/`;

		const parentPath = content.filepath ?? '/';
		if (content.filetype == 'folder') return `${parentPath}${content.filename}/`;
		return `${parentPath}${content._id.$oid}/`;
	}

	async function toggleFolder() {
		if (isOpen == true) {
			isOpen = !isOpen;
			return;
		}

		const response = await fetch(
			`/api/folder_structure?filepath=${encodeURIComponent(getContentsPath())}`
		);
		if (!response.ok) error(500, "Couldn't load folder");

		contents = await response.json();
		isOpen = !isOpen;
	}
</script>

{#if isFolder}
	<div class="folder-header is-flex is-align-items-center">
		<button
			class="folder-toggle"
			type="button"
			onclick={toggleFolder}
			aria-expanded={isOpen}
			aria-label={isOpen}
		>
			<span class="icon ">
				<i class={isOpen ? 'fa-regular fa-folder-open' : 'fa-regular fa-folder'}></i>
			</span>
		</button>
		<a
			href="/folder/{content._id.$oid}"
			class="folder-title has-text-weight-bold  is-size-7"
		>
			{content.filename}
		</a>
	</div>
	{#if isFolder && isOpen}
		<div class="tree-line">
			{#each contents as item (item._id.$oid)}
				<NavOnlyContCardFolder content={item} parentId={content._id.$oid} />
			{/each}
		</div>
	{/if}
{:else}
	<div class="folder-header is-flex is-align-items-center">
		<button class="folder-toggle" type="button" disabled>
			<span class="icon">
				<i class="fa-regular fa-file-alt"></i>
			</span>
		</button>
		{#if isRichText && parentId}
			<a
				href="/folder/{parentId}#content-{content._id.$oid}"
				class="folder-title  is-size-7"
			>
				{content.filename}
			</a>
		{:else}
			<span class="folder-title is-size-7">{content.filename}</span>
		{/if}
	</div>
{/if}

<style>
	.folder-header {
		width: 100%;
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
		margin-left: 0.3rem;
		padding-left: 0.5rem;
		border-left: 1px solid #b8b8b8;
	}

	.folder-title {
		min-width: 0;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
</style>
