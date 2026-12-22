<!-- The home page consisting of worlds and unfiled content  -->
<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import ContentCardFolder from '#lib/components/ContentCardFolder.svelte';
	import Section from '#lib/components/Section.svelte';
	import Button from '#lib/components/Button.svelte';
	import { error } from '@sveltejs/kit';
	import EllipsisMenu from '#lib/components/EllipsisMenu.svelte';
	import ContentCard from '#lib/components/ContentCard.svelte';
	let { data } = $props();

	let worlds = $derived(data.worlds);
	let unfiled = $derived(data.unfiled);

</script>

<!-- I am not including navbar, desktop directory, search bar, and create new item btn; 
 I assume these are in layout.svelte and will exist across all pages -->

<div class="section pt-2 py-6 px-6">
	<Section></Section>
	<h1 class="title">Your Worlds</h1>
	{#each worlds as world (world._id['$oid'])}
		<ContentCardFolder content={world} isTopLevel={true}>
			<EllipsisMenu></EllipsisMenu>
		</ContentCardFolder>
	{/each}

	<h1 class="title">Unfiled</h1>
	<ContentGrid contents={unfiled} isHomePg={true} />
</div>
<style>
</style>
