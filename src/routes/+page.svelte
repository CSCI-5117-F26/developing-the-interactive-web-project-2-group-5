<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import AddButton from '#lib/components/AddButton.svelte';
	let { data } = $props();
</script>

<ContentGrid contents={data.unfiled} />

<AddButton></AddButton>
