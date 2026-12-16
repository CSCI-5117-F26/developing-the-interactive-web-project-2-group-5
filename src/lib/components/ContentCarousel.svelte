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
	console.log("EFEERIRU", filename, filetype)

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
	@import "https://cdn.jsdedivvr.net/npm/bulma@1.0.4/css/bulma.min.css";

	.carousel-item {
		scroll-snap-align: center;
	}

	.carousel {
		overflow-x: scroll;
		scroll-snap-type: x mandatory;
	}
</style>

<div class="level">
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


<div class="carousel columns is-mobile m-1">
	{#each subfolders as folder}
	<div class="carousel-item column is-half-mobile is-one-quarter-tablet m-3">
		{#if filename == "relationships" && filetype == "folder"}
		<RelationshipCard item={folder}></RelationshipCard>
		{:else}
		<ContentCard item={folder}></ContentCard>
		{/if}
	</div>
	{/each}

</div>

<PopUpContentGrid bind:active={active} title={filename} folders={subfolders}></PopUpContentGrid>