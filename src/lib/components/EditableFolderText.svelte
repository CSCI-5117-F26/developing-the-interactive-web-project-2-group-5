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
	<div class="is-flex is-justify-content-center is-flex-wrap-wrap has-text-centered">
		<div class="mr-1">
			{#if type === "filename"}
				<input
					class="editable-title p-1"
					type="text"
					maxlength="40"
					bind:value={text}
				/>
			{:else}
				<textarea
					class="editable-description p-1 m-1"
					rows="3"
					maxlength="200"
					bind:value={text}
				></textarea>
			{/if}
		</div>
		<div class="buttons mb-0">
			<button onclick={update_text} class="button is-small is-ghost">Save</button>
			<button onclick={cancelEditing} class="button is-small is-ghost">
				Cancel
			</button>
		</div>
	</div>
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
	.editable-title {
		max-width: 80vw;
		outline: 0;
		background: transparent;
		font: inherit;
		text-align: center;
		border: none;
	}

	.editable-description {
		width: 70vw;
		border: 3px dotted #adadad;
		border-radius: 12px;
		outline: 0;
		font: inherit;
		text-align: center;
	}

@media screen and (max-width: 768px) {
    .editable-description { 
        width: 80vw;
    }
}
</style>
