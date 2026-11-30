<!--
@component
This is the card folder thing that's used for "worlds" in homepage, and "stories" in content pages
-->
<script>
	import ContentCardFolder from './ContentCardFolder.svelte';
	import realChungus from '#lib/assets/real_chungus.png';
    import { error } from '@sveltejs/kit';

	let { content } = $props();
	let isOpen = $state(false);
	let contents = $state([]);

	let isFolder = $derived(content.filetype.startsWith('folder'));
	let isWorld = $derived(content.filetype === 'folder/world');

	function getContentsPath() {
		if (isWorld) return `/worlds/${content._id["$oid"]}/`;

		const parentPath = (content.filepath ?? '/');
		return `${parentPath}${content.filename}/`;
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
<div class="card">
    <div class="card-content">
        <button
            class="folder-header media"
            type="button"
            onclick={toggleFolder}
        >
            <span class="media-left">
                <figure class="image is-48x48">
                    <img
                        src={realChungus}
                        alt=""
                    />
                </figure>
            </span>

            <span class="media-content">
                <div class="level">
                <div class="level-left">
                    <div class="level-item">
                        <div>
                        <!-- TODO: Link to world page -->
                        <p class="title is-4">{content.filename}</p>

                        {#if content.description}
                            <p class="subtitle is-6">{content.description}</p>
                        {/if}
                        </div>
                    </div>
                </div>

                    <div class="level-right">
                        <span class="icon level-item">
                            <i class={isOpen ? 'fas fa-angle-up' : 'fas fa-angle-down'}></i>
                        </span>
                    </div>
                </div>
            </span>
        </button>

        {#if isOpen}
            {#each contents as item (item._id.$oid)}
                <ContentCardFolder content={item} />
            {/each}
        {/if}
    </div>
</div>
<!-- nested directory cards (no img) -->
{:else}
<div class="card">
    <div class="card-content">
        <button
            class="folder-header media"
            type="button"
            onclick={toggleFolder}
            disabled={!isFolder}
        >
            <span class="media-content">
                <div class="level">
                <div class="level-left">
                    <div class="level-item">
                        <div>
                        <!-- TODO: Link to obj page -->
                        <p class="has-text-weight-bold">{content.filename}</p>
                        </div>
                    </div>
                </div>

                {#if isFolder}
                <div class="level-right">
                    <span class="icon level-item">
                        <i class={isOpen ? 'fas fa-angle-up' : 'fas fa-angle-down'}></i>
                    </span>
                </div>
                {/if}
                </div>
            </span>

        </button>
        {#if isFolder && isOpen}
            {#each contents as item (item._id.$oid)}
                <ContentCardFolder content={item} />
            {/each}
        {/if}
    </div>
</div>
{/if}

<style>
	.folder-header {
		width: 100%;
        display: flex;
        align-items: center;
		text-align: left;
	}
</style>
