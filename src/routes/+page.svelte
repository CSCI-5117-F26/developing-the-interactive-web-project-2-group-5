<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	/** @type {{children: import('svelte').Snippet}} */
	let { data } = $props();
</script>

<ContentGrid contents={data.unfiled} />
