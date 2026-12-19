<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import Section from '#lib/components/Section.svelte';
	let { data } = $props();

	let starred = $derived(data.starred);
</script>

<div class="section">
    <h1 class="title">STARRED</h1>
	<ContentGrid contents={starred} />
</div>
