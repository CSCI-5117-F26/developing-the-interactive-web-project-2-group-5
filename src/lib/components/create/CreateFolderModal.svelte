<!-- 
 @component
Modal for creating different folder types

attach to addbutton
-->
<script>
	import { goto, refreshAll } from '$app/navigation';
	import { page } from '$app/state';
	import CreateFolderForm from './CreateFolderForm.svelte';
	import CreateRelationshipForm from './CreateRelationshipForm.svelte';

	let { folders } = $props();
	const folderId = page.params.id;
	const currentFolder = folders.find((folder) => folder.id == folderId);

	//for folders
	let folderName = $state('');
	let folderType = $state('World');
	let selectedFolder = $state(currentFolder ?? null);
	let folderLocationText = $state(currentFolder?.label ?? ''); // auto grab location of current url
	let description = $state('');
	let submitError = $state('');

	//for relationships
	let selectedFolder1 = $state(currentFolder ?? null);
	let folderLocationText1 = $state(currentFolder?.label ?? '');
	let selectedFolder2 = $state(null);
	let folderLocationText2 = $state('');
	let description1 = $state('');
	let description2 = $state('');

	$effect(() => {
		if (folderLocationText.trim() === '') {
			selectedFolder = null;
		}
	});

	function closeModal() {
		const url = new URL(page.url);
		url.searchParams.delete('modal');
		goto(`${url.pathname}${url.search}${url.hash}`);
	}

	async function submitForm(event) {
		event.preventDefault();
		submitError = '';

		if (folderType != 'Relationship') {
			const data = {
				name: folderName,
				folderType,
				parentId: selectedFolder?.id ?? '',
				description
			};
			const response = await fetch('/api/create_folder', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ data })
			});

			if (!response.ok) {
				const result = await response.json();
				submitError = result.message ?? 'Could not create folder';
				return;
			}
		} else {
			const data = {
				subjectId1: selectedFolder1?.id ?? '',
				subjectId2: selectedFolder2?.id ?? '',
				description1,
				description2
			};
			const response = await fetch('/api/create_relationship', {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ data })
			});

			if (!response.ok) {
				const result = await response.json();
				submitError = result.message ?? 'Could not create relationship';
				return;
			}
		}

		await refreshAll();
		closeModal();
	}
</script>

<div class="modal is-active not-modal-on-mobile">
	<div class="modal-background"></div>
	<div class="modal-card">
		<header class="modal-card-head">
			<p class="modal-card-title">
				Create Entry
				<span class="help has-text-grey">
					New entries are automatically created as "folders" that can hold other entries!
				</span>
			</p>
			<!-- <button class="delete" type="button" aria-label="close" onclick={closeModal}></button> -->
		</header>
		<section class="modal-card-body">
			<form id="create-folder-form" onsubmit={submitForm}>
				<div class="field">
					<label for="folderType" class="label">Type</label>
					<div class="control">
						<div class="select">
							<select id="folderType" name="folderType" bind:value={folderType}>
								<option>World</option>
								<option>Story</option>
								<option>Character</option>
								<option>Item</option>
								<option>Location</option>
								<option>Relationship</option>
								<option>Custom</option>
							</select>
						</div>
					</div>
				</div>
				{#if folderType !== 'Relationship'}
					<CreateFolderForm
						bind:folderName
						bind:selectedFolder
						bind:folderLocationText
						bind:description
						{folders}
					></CreateFolderForm>
				{:else}
					<CreateRelationshipForm
						bind:selectedFolder1
						bind:folderLocationText1
						bind:selectedFolder2
						bind:folderLocationText2
						bind:description1
						bind:description2
						{folders}
					></CreateRelationshipForm>
				{/if}
			</form>
		</section>
		<footer class="modal-card-foot is-flex is-justify-content-flex-end">
			<div class="buttons">
				{#if submitError}
					<span class="help is-danger">{submitError}</span>
				{/if}
				<button class="button" type="button" onclick={closeModal}>Cancel</button>
				<button class="button is-primary" type="submit" form="create-folder-form">Create</button>
			</div>
		</footer>
	</div>
</div>

<style>
	.modal {
		z-index: 101;
	}

  .modal-card-head {
    box-shadow: none;
    border-bottom: 0.01em solid var(--secondary-color);
  }

  .modal-card-foot {
    border-top: 0.01em solid var(--secondary-color);
    background-color: var(--background-color);
  }

	@media screen and (max-width: 768px) {
		.modal.not-modal-on-mobile .modal-card {
			width: 100%;
			height: 100%;
			max-height: 100%;
			margin: 0;
			border-radius: 0;
		}

		.modal.not-modal-on-mobile .modal-card-head,
		.modal.not-modal-on-mobile .modal-card-foot {
			border-radius: 0;
			display: block;
		}
	}
</style>
