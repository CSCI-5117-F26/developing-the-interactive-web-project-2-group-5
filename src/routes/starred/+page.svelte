<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import Section from '#lib/components/Section.svelte';
	let { data } = $props();

	let starred = $derived(data.starred);
</script>

<div class="section">
    <h1 class="title">Starred</h1>
	<ContentGrid contents={starred} />
</div>

<style>
	.section {
		border-radius: 1em 0 0 0;
		overflow-y: auto;
		height: 90%;
	}
	@media screen and (max-width: 768px) {
		.section {
			padding: 1.5em !important;
		}
	}
</style>
