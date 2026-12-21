<!--
@component
Possibly also the grid that shows up when you click view all on a carousel section??
used this as reference: https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Overflow/Carousels
-->

<!-- TODO? Must we address loading many things problem? -->

<script>
	import { onMount } from 'svelte';
	import { error } from '@sveltejs/kit';
	import ContentCard from './ContentCard.svelte';
	import PopUpContentGrid from './PopUpContentGrid.svelte';
	import RelationshipCard from './RelationshipCard.svelte';
	import { dragHandle } from 'svelte-dnd-action';

	let { content, move = false } = $props();
	let filename = $derived(content.filename);
	let filetype = $derived(content.filetype);

	let active = $state('');

	let subfolders = $state([]);

	onMount(async () => {
		const response = await fetch(
			`/api/folder_structure?filepath=${`${content.filepath}${content.filename}/`}`
		);
		if (!response.ok) error(500, "Couldn't load folder");

		subfolders = await response.json();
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
		<button
			class="button"
			onclick={() => {
				active = 'is-active';
			}}
		>
			Show all
		</button>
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
</div>

<div class="carousel columns is-mobile m-0">
	{#each subfolders as folder}
		<div class="carousel-item column is-half-mobile is-one-quarter-tablet mr-3 p-0">
			{#if filename == 'relationships' && filetype == 'folder'}
				<RelationshipCard item={folder}></RelationshipCard>
			{:else}
				<ContentCard item={folder}></ContentCard>
			{/if}
		</div>
	{/each}
</div>

<PopUpContentGrid bind:active title={filename} folders={subfolders}></PopUpContentGrid>

<style>
	.carousel-item {
		scroll-snap-align: center;
	}

	.carousel {
		overflow-x: auto;
		scroll-snap-type: x mandatory;
	}
</style>
