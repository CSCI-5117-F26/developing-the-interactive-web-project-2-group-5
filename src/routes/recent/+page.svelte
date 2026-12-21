<script>
	import ContentGrid from '#lib/components/ContentGrid.svelte';
	import Section from '#lib/components/Section.svelte';
	import { error } from '@sveltejs/kit';
	let { data } = $props();

	let recent = $derived(data.recent);
	let hasNext = $derived(data.hasNext);
	const itemsPerPage = $derived(data.itemsPerPage); 

	let prevEnabled = $state(false);
	let nextEnabled = $derived(hasNext);


	async function getNext() {
		const last = recent.at(-1);

		const params = new URLSearchParams({ itemsPerPage: itemsPerPage.toString(), date: last.accessed_at, id: last._id.$oid, isNext: "true" })

		const response = await fetch(`/api/recent_pagination?${params}`, {
                method: "GET",
                headers: {"Content-Type": "application/json"}
            })

        if (!response.ok){
            error(500, "Failed to get next page")
        }
        else{
			let result = await response.json()
			recent = result.items;
			nextEnabled = result.hasNext;
			prevEnabled = true;
        }
	}

	async function getPrevious() {
		const last = recent.at(0);

		const params = new URLSearchParams({ itemsPerPage: itemsPerPage.toString(), date: last.accessed_at, id: last._id.$oid, isNext: "false" })

		const response = await fetch(`/api/recent_pagination?${params}`, {
                method: "GET",
                headers: {"Content-Type": "application/json"}
            })

        if (!response.ok){
            error(500, "Failed to get previous page")
        }
        else{
			let result = await response.json()
			recent = result.items;
			prevEnabled = result.hasPrev;
			nextEnabled = true;
        }
	}
</script>

<div class="section">
    <h1 class="title">Recent</h1>
	<ContentGrid contents={recent} />
	{#if prevEnabled}
	<button class="button" onclick={getPrevious} >Previous</button>
	{:else}
	<button class="button" onclick={getPrevious} disabled>Previous</button>
	{/if}

	{#if nextEnabled}
	<button class="button" onclick={getNext}>Next</button>
	{:else}
	<button class="button" onclick={getNext} disabled>Next</button>
	{/if}
	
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
