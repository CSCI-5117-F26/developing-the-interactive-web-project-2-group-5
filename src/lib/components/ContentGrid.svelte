<!--
@component
The equal spaced grid of content populating unfiled content, recents, and starred.
-->

<script>
	import ContentCard from '#lib/components/ContentCard.svelte';
	import RelationshipCard from './RelationshipCard.svelte';
	let { contents = [], isHomePg = false } = $props();

</script>

<div class="fixed-grid has-2-cols-mobile has-4-cols-tablet">
	<div class="grid">
		{#each contents as item (item._id.$oid)}
			<!-- Don't display category folders, relationship card, and richtext in homepage -->
			{#if item.filetype === 'relationship' && !isHomePg}
				<RelationshipCard {item}></RelationshipCard>
			{:else if (item.filetype !== 'folder' && item.filetype !== 'relationship' && item.filetype !== 'text/richtext' ) || !isHomePg}
				<ContentCard {item} />
			{/if}
		{:else}
			<p>Nothing found.</p>
		{/each}
	</div>
</div>

<style>
 
	
</style>