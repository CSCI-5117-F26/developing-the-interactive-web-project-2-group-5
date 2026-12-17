<!--
@component
Modal that moves the given object (folder, img, whatever) 
-->
<script>
	import { goto, refreshAll } from "$app/navigation";
    import { page } from '$app/state';
    import AutoComplete from 'simple-svelte-autocomplete';

    let { folders, sourcePathItems = [] } = $props()
    const objectId = page.params.id;
    let submitError = $state('');

    // destination
    let selectedFolder = $state(null);
    let folderLocationText = $state('');

    // source
    let selectedSourcePath = $state(null);
    let sourcePathText = $state('');

    $effect(() => {
      if (!selectedSourcePath && sourcePathItems.length) {
        selectedSourcePath = sourcePathItems[0];
        sourcePathText = sourcePathItems[0].label;
      }
    });

    $effect(() => {
      if (folderLocationText.trim() === '') {
        selectedFolder = null;
      }
    });
    async function submitForm(event) {
      event.preventDefault();
      submitError = '';

      const response = await fetch('/api/move_folder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: objectId,
          oldPath: selectedSourcePath?.id,
          parentId: selectedFolder?.id ?? null
        })
      });

      if (!response.ok) {
        const result = await response.json();
        submitError = result.message ?? 'Something failed while moving folder';
        return;
      }

      await refreshAll();
      closeModal();
    }

    function closeModal(){
      const url = new URL(page.url);
      url.searchParams.delete('modal');
      goto(`${url.pathname}${url.search}${url.hash}`);
    }
</script>

<div class="modal is-active not-modal-on-mobile">
  <div class="modal-background"></div>
  <div class="modal-card">
    <header class="modal-card-head">
      <p class="modal-card-title">Move Folder
      </p>
    </header>
    <section class="modal-card-body">
    <form
          id="move-folder-form"
          onsubmit={submitForm}>
          <div class="field">
            <label for="sourcePath" class="label">Current Location</label>
            <div class="control">
              <AutoComplete
                items={sourcePathItems}
                labelFieldName="label"
                valueFieldName="id"
                bind:selectedItem={selectedSourcePath}
                bind:text={sourcePathText}
                inputId="sourcePath"
                inputClassName="input"
                selectName="id"
                placeholder="Select current location"
                selectFirstIfEmpty={true}
                maxItemsToShowInList={0}
              />
            </div>
          </div>
          <div class="field">
            <label for="folderLocation" class="label">Folder Location</label>
            <div class="control">
              <!-- https://github.com/pstanoev/simple-svelte-autocomplete -->
              <AutoComplete
                items={ folders }
                labelFieldName="label" // filepath displayed as text for easy user search 
                valueFieldName="id" // actual value is the selected folder's id
                bind:selectedItem={selectedFolder}
                bind:text={folderLocationText}
                inputId="folderLocation"
                inputClassName="input"
                selectName="id"
                placeholder="Search a folder name"
                maxItemsToShowInList=3
              />
              <p class="help">Leaving the above empty will move this out of the parent folder.</p>
            </div>
          </div>
        </form>
    </section>
    <footer class="modal-card-foot">
      <div class="buttons">
        <button class="button is-primary " type="submit" form="move-folder-form">Confirm Move</button>
        <button class="button" type="button" onclick={closeModal}>Cancel</button>
          {#if submitError}
          <span class="help is-danger">{submitError}</span>
          {/if}
      </div>
    </footer>
  </div>
</div>

<style>
  .modal{
    z-index: 101;
  }

  :global(.autocomplete .autocomplete-list) {
    max-height: 12rem;
    overflow-y: auto;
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