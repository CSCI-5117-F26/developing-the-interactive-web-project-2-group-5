<!--
@component
For the title and description in a folder view, text with edit button that brings up the input and save/cancel buttons
-->
<script>
	import { error } from '@sveltejs/kit';
	let { folder, type } = $props(); //type differentiates whether we are editing a filename or description

	const folderId = folder._id.$oid;

	// let text = $state();
	let text = $derived(folder.filename);

	if (type == 'filename') {
		text = folder.filename;
	} else if (type == 'description') {
		text = folder.description;
	} else {
		console.log("type passed to EditableFolderText is not 'filename' or 'description'");
	}


	let isEditing = $state(false);

    async function update_text() {
        const response = await fetch(`/api/update_folder`, {
            method: "PATCH",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({id: folderId, data: {[type]: text}})
        })

        if (!response.ok){
            error(500, "Failed to update text")
        }

      //merge weird commented this out will look later
// 	async function update_text() {
// 		const response = await fetch(`/api/update_folder`, {
// 			method: 'PATCH',
// 			headers: { 'Content-Type': 'application/json' },
// 			body: JSON.stringify({ id: folderId, type: type, text: text })
// 		});
// 		if (response.ok) {
// 			const { updated_content } = await response.json();
// 			text = updated_content;
// 		} else {
// 			error(500, 'Failed to update text');
// 		}

		isEditing = false;
	}
</script>

{#if isEditing}
	<!-- TODO: make it a textarea when editing description -->
	<input style:font="inherit" bind:value={text} />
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
	<!-- TODO: replace edit button with an icon -->
	<span>{text}</span><button
		onclick={() => {
			isEditing = true;
		}}
		class="button is-ghost"
	>
		edit
	</button>
{/if}
