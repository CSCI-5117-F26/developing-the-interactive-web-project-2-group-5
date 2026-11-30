<!--
@component
The equal spaced grid of content populating unfiled content, recents, and starred.
-->

<script>
	import ContentCard from '#lib/components/ContentCard.svelte';
	let { contents = [] } = $props();
</script>

<div class="fixed-grid has-2-cols-mobile has-4-cols-desktop">
	<div class="grid">
		{#each contents as item (item._id.$oid)}
			<ContentCard {item} />
		{:else}
			<p>Nothing found.</p>
		{/each}
	</div>
</div>
