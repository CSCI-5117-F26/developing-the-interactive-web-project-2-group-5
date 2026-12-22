<!--
@component
For the title and description in a folder view, text with edit button that brings up the input and save/cancel buttons
-->
<script>
	import { error } from '@sveltejs/kit';
	let { folderId, type, text } = $props(); //type differentiates whether we are editing a filename or description

	let isEditing = $state(false);
	let textBeforeEditing = $state('');

	function startEditing() {
		textBeforeEditing = text;
		isEditing = true;
	}

	function cancelEditing() {
		text = textBeforeEditing;
		isEditing = false;
	}

	async function update_text() {
		const response = await fetch(`/api/update_folder`, {
			method: 'PATCH',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ id: folderId, data: { [type]: text } })
		});

		if (!response.ok) {
			error(500, 'Failed to update text');
		}

		isEditing = false;
	}
</script>

{#if isEditing}
	<div
		class="full-container is-flex is-justify-content-center is-flex-direction-column has-text-centered"
	>
		<div class="">
			{#if type === 'filename'}
	<div
		class="full-container is-flex is-justify-content-center is-flex-direction-column has-text-centered"
	>
		<div class="">
			{#if type === 'filename'}
				<input
					class="editable-title has-text-centered p-1 mb-3"
					type="text"
					maxlength="40"
					bind:value={text}
				/>
			{:else}
				<textarea class="editable-description p-1" rows="3" maxlength="200" bind:value={text}
				></textarea>
			{/if}
		</div>
		<div class="buttons is-flex is-justify-content-center m-0 p-0 is-flex" style="align-items: stretch;">
			<button onclick={cancelEditing} class="button"> Cancel </button>
			<button onclick={update_text} class="button is-primary">Save</button>
		</div>
	</div>
{:else}
	<span>{text}</span><button
		onclick={startEditing}
		class="button is-ghost is-small"
		aria-label="edit"
	>
		<span class="icon is-small"><i class="fas fa-solid fa-pencil"></i></span>
	</button>
{/if}

<style>
	.full-container {
		overflow: hidden;
		width: 100%;
	}
	.editable-title {
		outline: 0;
		width: 100%;
		border-bottom: 0.01em solid var(--text-color3) !important;
		background-color: transparent;
		font: inherit;
		text-align: center;
		border: none;
	}

	.editable-description {
		outline: 0;
		width: 100%;
		border: 0.01em solid var(--secondary-color);
		background-color: transparent;
		border-radius: 0.2em;
		font: inherit;
		text-align: center;
	}
</style>
