<!--
@component
The equal spaced grid of content populating unfiled content, recents, and starred.
-->

<script>
	import ContentCard from '#lib/components/ContentCard.svelte';
	import RelationshipCard from './RelationshipCard.svelte';
	let { contents = [] } = $props();

</script>

<div class="fixed-grid has-1-cols-mobile has-4-cols-tablet">
	<div class="grid">
		{#each contents as item (item._id.$oid)}
			{#if item.filetype === 'relationship'}
			<RelationshipCard {item}></RelationshipCard>
			{:else}
			<ContentCard {item} />
			{/if}
		{:else}
			<p>Nothing found.</p>
		{/each}
	</div>
</div>

<style>
 
	
</style>