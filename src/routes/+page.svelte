<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	let { data } = $props();
</script>

<ContentGrid contents={data.unfiled} />
