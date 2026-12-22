<!--
@component
Possibly also the grid that shows up when you click view all on a carousel section??
used this as reference: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Overflow/Carousels
-->

<!-- TODO? Must we address loading many things problem? -->

<script>
    import { onMount } from "svelte";
	import { error } from "@sveltejs/kit";
	import ContentCard from "./ContentCard.svelte";
	import PopUpContentGrid from "./PopUpContentGrid.svelte";
	import RelationshipCard from "./RelationshipCard.svelte";
	

    let {content} = $props()
	let filename = $derived(content.filename)
	let filetype = $derived(content.filetype)

	let active = $state("")

    let subfolders = $state([])

    onMount(async () => { 
        const response = await fetch(
			`/api/folder_structure?filepath=${`${content.filepath}${content.filename}/`}`
		);
		if (!response.ok) error(500, "Couldn't load folder");

		subfolders = await response.json()
	});
</script>

<style>
	.carousel-item {
		scroll-snap-align: start;
	}

	.carousel {
		overflow-x: auto;
		scroll-snap-type: x mandatory;
	}

</style>

<div class="level my-4 is-mobile">
	<div class="level-left">
		<p class="title is-5">{filename}</p>
	</div>

	<!-- TODO/NOTE the trigger to show the grid view of carousel items might be moved elsewhere later on -->
	<div class="level-right">
		<button class="button" onclick={() => {
			active = "is-active"
		}}>Show all</button>		
	</div>
</div>

{#if subfolders.length > 0}
<div class="carousel columns is-mobile m-0">
	{#each subfolders as folder}
	<div class="carousel-item column is-full-mobile is-one-quarter-tablet mr-3 p-0">
		{#if filename == "relationships" && filetype == "folder"}
		<RelationshipCard item={folder}></RelationshipCard>
		{:else}
		<ContentCard item={folder}></ContentCard>
		{/if}
	</div>
	{/each}

</div>
{:else}
<div class="m-2"><p>No entries in this folder!</p></div>
{/if}

<PopUpContentGrid bind:active={active} title={filename} folders={subfolders}></PopUpContentGrid>