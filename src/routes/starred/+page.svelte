<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import Section from '#lib/components/Section.svelte';
	let { data } = $props();

	let starred = $derived(data.starred);
</script>

<div class="section section pt-2 py-6 px-6">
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
