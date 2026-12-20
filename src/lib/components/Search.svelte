<script>
	let searchString = $state('');
	let results = $state([]);
	let showResults = $state(false);

	async function search() {
		if (!searchString.trim()) {
			showResults = false;
			results = [];
			return;
		}
		results = [];
		const response = await fetch(`/api/search?query=${encodeURIComponent(searchString)}`);
		results = await response.json();
		showResults = true;
	}

	async function handleSubmit(event) {
		event.preventDefault();
		await search();
	}
	let dropdown;

	async function handleClose(event) {
		if (dropdown && !dropdown.contains(event.target)) {
			showResults = false;
		}
	}
</script>

<svelte:window onclick={handleClose} />
<div class="dropdown" class:is-active={showResults} bind:this={dropdown}>
	<div class="dropdown-trigger">
		<search class="px-4 py-3">
			<form onsubmit={handleSubmit}>
				<div class="field">
					<p class="control has-icons-left">
						<input
							bind:value={searchString}
							class="input"
							name="query"
							type="text"
							placeholder="Search"
							aria-controls="dropdown-menu"
						/>
						<span class="icon is-small is-left">
							<i class="fa-solid fa-magnifying-glass"></i>
						</span>
					</p>
				</div>
			</form>
		</search>
	</div>

	<div class="dropdown-menu" id="dropdown-menu">
		<div class="dropdown-content">
			{#if results.length === 0}
				<div class="dropdown-item">No results found</div>
			{:else}
				{#each results as result}
					<a class="dropdown-item" href="/folder/{result._id}">
						<strong>{result.filename}</strong>
						<p>{result.description}</p>
					</a>
				{/each}
			{/if}
		</div>
	</div>
</div>

<style>
	search {
		position: sticky;
		align-items: flex-start;
		width: 100%;
		top: 0;
		z-index: 100;
		background-color: var(--background-color2);
	}
	input {
		background-color: transparent;
		border: none;
		box-shadow: none;
	}
	
	input:active,
	input:focus {
		border: none !important;
		box-shadow: none !important;
		outline: none;
	}

	.control:focus-within .icon {
		color: var(--text-color2) !important;
	}
	.dropdown {
		position: sticky;
		top: 0;
		width: 100%;
		z-index: 100;
		background-color: var(--background-color2);
	}

	.dropdown-trigger {
		width: 100%;
	}

	.dropdown-menu {
		width: 100%;
		padding: 0 1rem;
	}

	.dropdown-content {
		max-height: 400px;
		overflow-y: auto;
	}

	.dropdown-item {
		white-space: normal;
		overflow-wrap: anywhere;
		border: none;
		box-shadow: none;
	}
	
</style>
