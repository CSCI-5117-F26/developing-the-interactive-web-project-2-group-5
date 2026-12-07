<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	// @ts-nocheck

	import NavOnlyContCardFolder from '#lib/components/NavOnlyContCardFolder.svelte';
	import realChungus from '#lib/assets/real_chungus.png';
	import { error } from '@sveltejs/kit';

	let { content } = $props();
	let isOpen = $state(false);
	let contents = $state([]);
	let isFolder = $derived(content.filetype.startsWith('folder'));
	let isWorld = $derived(content.filetype === 'folder/world');

	function getContentsPath() {
		if (isWorld) return `/worlds/${content._id['$oid']}/`;

		const parentPath = content.filepath ?? '/';
		if (content.filetype == 'folder') return `${parentPath}${content.filename}/`;
		return `${parentPath}${content._id.$oid}/`;
	}

	async function toggleFolder() {
		isOpen = !isOpen;
		if (isOpen == false) return;

		const response = await fetch(
			`/api/folder_structure?filepath=${encodeURIComponent(getContentsPath())}`
		);
		if (!response.ok) error(500, "Couldn't load folder");

		contents = await response.json();
	}
</script>

<!-- Top level world folder (has img) -->
{#if isWorld}
	<!-- https://bulma.io/documentation/components/card/ -->

	<button class="folder-header" type="button" onclick={toggleFolder}>
		<div>
			<!-- TODO: Link to world page -->
			<a href="/folder/{content._id.$oid}" class="">{content.filename}</a>
		</div>

		<div class="level-right">
			<span class="icon level-item">
				<i class={isOpen ? 'fas fa-angle-up' : 'fas fa-angle-down'}></i>
			</span>
		</div>
	</button>

	{#if isOpen}
		{#each contents as item (item._id.$oid)}
			<NavOnlyContCardFolder content={item} />
		{/each}
	{/if}
	<!-- nested directory cards (no img) -->
{:else}
	<button class="folder-header" type="button" onclick={toggleFolder} disabled={!isFolder}>
		<div>
			<!-- TODO: Link to obj page -->
			<p class="">{content.filename}</p>
		</div>

		{#if isFolder}
			<div class="level-right">
				<span class="icon level-item">
					<i class={isOpen ? 'fas fa-angle-up' : 'fas fa-angle-down'}></i>
				</span>
			</div>
		{/if}
	</button>
	{#if isFolder && isOpen}
		{#each contents as item (item._id.$oid)}
			<NavOnlyContCardFolder content={item} />
		{/each}
	{/if}
{/if}

<style>
	.folder-header {
		width: 100%;
		display: flex;
		align-items: center;
		text-align: left;
	}
</style>
