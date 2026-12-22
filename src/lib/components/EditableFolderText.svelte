<!--
@component
For the title and description in a folder view, text with edit button that brings up the input and save/cancel buttons
-->
<script>
	import { error } from '@sveltejs/kit';
	let { folderId, type, text } = $props(); //type differentiates whether we are editing a filename or description

	let isEditing = $state(false);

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
	{#if type === 'filename'}
		<input style:font="inherit" maxlength="40" bind:value={text} />
	{:else}
		<textarea style:font="inherit" maxlength="200" bind:value={text} class="textarea"></textarea>
	{/if}
	<button onclick={update_text} class="button">Save</button>
	<button
		onclick={() => {
			isEditing = false;
		}}
		class="button"
	>
		Cancel
	</button>
{:else}
	<div class="is-flex is-align-items-center is-justify-content-center"> 
		<span>{text}</span><button
			onclick={() => {
				isEditing = true;
			}}
			class="button is-ghost px-2 py-0"
			aria-label="edit"
		>
			<span class="icon"><i class="fas fa-solid fa-pencil"></i></span>
		</button>
	</div>
{/if}

<style>
	.is-ghost {
		color: var(--text-color3);
	}
</style>