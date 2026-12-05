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
	

    let {content} = $props()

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

<p class="title is-5">{content.filename}</p>

<div class="carousel columns is-mobile m-1">
	{#each subfolders as folder}
	<div class="carousel-item column is-half-mobile is-one-quarter-tablet m-3">
		<ContentCard item={folder}></ContentCard>
	</div>
	{/each}

</div>