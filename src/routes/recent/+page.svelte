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

		const params = new URLSearchParams({
			itemsPerPage: itemsPerPage.toString(),
			date: last.accessed_at,
			id: last._id.$oid,
			isNext: 'true'
		});

		const response = await fetch(`/api/recent_pagination?${params}`, {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' }
		});

		if (!response.ok) {
			error(500, 'Failed to get next page');
		} else {
			let result = await response.json();
			recent = result.items;
			nextEnabled = result.hasNext;
			prevEnabled = true;
		}
	}

	async function getPrevious() {
		const last = recent.at(0);

		const params = new URLSearchParams({
			itemsPerPage: itemsPerPage.toString(),
			date: last.accessed_at,
			id: last._id.$oid,
			isNext: 'false'
		});

		const response = await fetch(`/api/recent_pagination?${params}`, {
			method: 'GET',
			headers: { 'Content-Type': 'application/json' }
		});

		if (!response.ok) {
			error(500, 'Failed to get previous page');
		} else {
			let result = await response.json();
			recent = result.items;
			prevEnabled = result.hasPrev;
			nextEnabled = true;
		}
	}
</script>

<div class="section pt-2 py-6 px-6">
	<h1 class="title">Recent</h1>
	<ContentGrid contents={recent} />
	<div class="page-buttons is-flex is-justify-content-center">
		{#if prevEnabled}
			<div><button class="button" onclick={getPrevious}><i class="fa-solid fa-chevron-left"></i>Previous</button></div>
		{:else}
			<div><button class="button" onclick={getPrevious} disabled><i class="fa-solid fa-chevron-left"></i>Previous</button></div>
		{/if}

		{#if nextEnabled}
			<div><button class="button" onclick={getNext}>Next<i class="fa-solid fa-chevron-right"></i></button></div>
		{:else}
			<div><button class="button" onclick={getNext} disabled>Next<i class="fa-solid fa-chevron-right"></i></button></div>
		{/if}
	</div>
</div>

<style>
	.page-buttons>div {
		margin: 0em 0.2em;
	}
	
</style>
